import { useEffect, useRef, useState } from 'react'

export const kis = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
/** v'nin [a,b] aralığındaki yumuşatılmış konumu, 0..1 */
export const ara = (v, a, b) => { const t = kis((v - a) / (b - a)); return t * t * (3 - 2 * t) }

const azSorgu = '(prefers-reduced-motion: reduce)'
export const hareketAz = () => typeof matchMedia === 'function' && matchMedia(azSorgu).matches

/** <html class="mo">: hareket açık. Sabitlenen sahneler ve gizli başlangıç durumları
    yalnızca bu sınıf varken geçerlidir; betik çalışmazsa her şey düz akışta görünür. */
export function useHareket() {
  const [acik, setAcik] = useState(() => { const a = !hareketAz(); document.documentElement.classList.toggle('mo', a); return a }) // ilk boyamadan önce: yerleşim sıçramaz
  useEffect(() => {
    const m = matchMedia(azSorgu), f = () => setAcik(!m.matches)
    m.addEventListener('change', f); return () => m.removeEventListener('change', f)
  }, [])
  useEffect(() => {
    document.documentElement.classList.toggle('mo', acik)
    return () => document.documentElement.classList.remove('mo')
  }, [acik])
  return acik
}

/* Tek kaydırma döngüsü: önce bütün ölçümler, sonra bütün yazmalar. */
const kayit = new Set(); let raf = 0
function kare() {
  raf = 0
  const vh = window.innerHeight
  const o = [...kayit].map(k => { const r = k.el.getBoundingClientRect(); return [k, r.top, r.height] })
  for (const [k, ust, boy] of o) {
    if (k.son !== null && (ust > vh * 1.5 || ust + boy < -vh * .5)) continue
    const p = k.gecis ? kis((vh - ust) / (vh + boy)) : boy > vh + 4 ? kis(-ust / (boy - vh)) : kis((vh - ust) / vh)
    if (p === k.son) continue
    k.son = p
    try { k.f(p, k.el) } catch (e) { kayit.delete(k); console.warn('sahne durdu', e) }
  }
}
const iste = () => { if (!raf) raf = requestAnimationFrame(kare) }

/** Bölümün kaydırma ilerlemesini (0..1) f(p, el) ile bildirir.
    gecis: true ise bölümün ekrandan bütün geçişi, değilse sabitlenmiş kısmı ölçülür. */
export function useSahne(f, { gecis = false, acik = true } = {}) {
  const ref = useRef(null), fr = useRef(f); fr.current = f
  useEffect(() => {
    if (!acik || !ref.current) return
    const k = { el: ref.current, gecis, son: null, f: (p, el) => fr.current(p, el) }
    if (!kayit.size) { addEventListener('scroll', iste, { passive: true }); addEventListener('resize', iste) }
    kayit.add(k); iste()
    const ro = new ResizeObserver(() => { k.son = null; iste() }); ro.observe(document.body)
    return () => { ro.disconnect(); kayit.delete(k); if (!kayit.size) { removeEventListener('scroll', iste); removeEventListener('resize', iste) } }
  }, [gecis, acik])
  return ref
}

/** Görününce bir kez açılan öğe (yalnızca `.mo` altında gizli başlar). */
export function useBel() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    if (typeof IntersectionObserver !== 'function') { el.classList.add('acik'); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('acik'); io.disconnect() } }, { rootMargin: '0px 0px -12% 0px' })
    io.observe(el); return () => io.disconnect()
  }, [])
  return ref
}
