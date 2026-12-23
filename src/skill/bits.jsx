import { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react'
import { useL } from './lang.js'

/* Ekranlar: tanıtım filminin 1080p karelerinden kırpıldı.
   kind: real = demo ortamının gerçek ekranı · rep = filmdeki temsili gösterim */
export const SHOTS = {
  dashboard: [1660, 974, 'real'], login: [1660, 974, 'real'], kadro: [1600, 374, 'real'], talep: [1560, 380, 'real'],
  surec: [1216, 544, 'real'], eslestir: [968, 678, 'real'], plan: [1240, 710, 'real'], 'rapor-mulakat': [1260, 598, 'real'],
  disc: [1228, 700, 'real'], havuz: [1280, 500, 'rep'], oneri: [900, 585, 'rep'], karar: [1660, 540, 'rep'],
  onay: [1600, 450, 'rep'], asistan: [756, 856, 'rep'], simulasyon: [1640, 540, 'rep'], rapor: [1596, 596, 'rep'], kaynak: [1380, 570, 'rep'],
}
const KOK = '/sk/screens/'

export function Tag({ kind, on }) {
  const L = useL()
  const m = {
    real: L('Gerçek ekran, demo verisi', 'Real screen, demo data'),
    rep: L('Temsili gösterim, kurgusal veri', 'Illustration, fictional data'),
    demo: L('Etkileşimli demo, kurgusal veri', 'Interactive demo, fictional data'),
    dev: L('Geliştirme aşamasında', 'In development'),
  }
  return <span className={`sk-tag sk-tag--${kind}${on ? ' sk-tag--' + on : ''}`}>{m[kind]}</span>
}

export function Pic({ id, alt, sizes = '(max-width: 767px) 94vw, 60vw', eager }) {
  const [w, h] = SHOTS[id]
  const set = (ext) => `${KOK}${id}-760.${ext} 760w, ${KOK}${id}.${ext} ${w}w`
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <img src={`${KOK}${id}.webp`} srcSet={set('webp')} sizes={sizes} width={w} height={h} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </picture>)
}

/* Tek büyütme penceresi; yerel <dialog> odak tuzağını ve Esc'yi kendisi yönetir */
const LbCtx = createContext(() => {})
export const useLightbox = () => useContext(LbCtx)
export function Lightbox({ children }) {
  const L = useL()
  const ref = useRef(null)
  const [s, setS] = useState(null)
  const ac = useCallback((x) => setS(x), [])
  useEffect(() => { if (s && !ref.current.open) ref.current.showModal() }, [s])
  return (
    <LbCtx.Provider value={ac}>
      {children}
      <dialog ref={ref} className="sk-lb" onClose={() => setS(null)} onClick={e => { if (e.target === ref.current) ref.current.close() }} aria-label={s?.alt}>
        {s && <figure>
          <div className="sk-lb__img"><Pic id={s.id} alt={s.alt} sizes="100vw" eager /></div>
          <figcaption><span>{s.alt}</span><Tag kind={SHOTS[s.id][2]} on="dark" /><button type="button" onClick={() => ref.current.close()}>{L('Kapat', 'Close')}</button></figcaption>
        </figure>}
      </dialog>
    </LbCtx.Provider>)
}

export function Shot({ id, alt, sizes, eager, tagOn, className = '' }) {
  const L = useL()
  const ac = useLightbox()
  return (
    <figure className={`sk-shot ${className}`} style={{ '--en': SHOTS[id][0] }}>
      <button type="button" className="sk-shot__b" onClick={() => ac({ id, alt })} aria-label={`${alt}. ${L('Büyüt', 'Enlarge')}`}>
        <Pic id={id} alt="" sizes={sizes} eager={eager} />
      </button>
      <figcaption><Tag kind={SHOTS[id][2]} on={tagOn} /></figcaption>
    </figure>)
}

/* Görünür olunca bir kez açılır. İçerik görünürlüğü hiçbir zaman buna bağlı değildir. */
export function useSeen(th = 0.25, once = true) {
  const ref = useRef(null)
  const [on, setOn] = useState(typeof IntersectionObserver === 'undefined')
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); if (once) io.disconnect() } else if (!once) setOn(false) }, { threshold: th })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [th, once])
  return [ref, on]
}
export const azHareket = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Önceki sürümlerin bölüm bağlantıları yaşamaya devam eder */
const ESKI = { yaklasim: 'hikaye', felsefe: 'hikaye', platform: 'surec', tur: 'surec', intelligence: 'eslestirme', guven: 'zeka', kurumsal: 'cozumler' }
export const skHedef = (id) => document.getElementById(ESKI[id] || id)
export function skGo(id, ani) {
  const el = skHedef(id); if (!el) return
  const h = document.querySelector('.hdr')?.offsetHeight || 72, d = ani || azHareket()
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (el.dataset.full ? 0 : h - 1), behavior: d ? 'auto' : 'smooth' })
  const odak = el.querySelector('h1,h2') || el
  if (!odak.hasAttribute('tabindex')) odak.setAttribute('tabindex', '-1')
  window.setTimeout(() => odak.focus({ preventScroll: true }), d ? 30 : 700)
}
/* Sekme listesi için ok tuşları */
export const okTusu = (n, i, set) => (e) => {
  const y = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!y) return
  e.preventDefault(); const j = (i + y + n) % n; set(j)
  e.currentTarget.closest('[role=tablist]').querySelectorAll('[role=tab]')[j]?.focus()
}

/* İsteyene ayrıntı: içerik ilk açılışta yüklenir, kapalıyken yer ve iş gücü tutmaz */
export function Acilir({ ad, kind, on, children, className = '' }) {
  const [a, setA] = useState(false)
  return <details className={`sk-acl ${className}`} onToggle={e => { if (e.currentTarget.open) setA(true) }}><summary><span>{ad}</span>{kind && <Tag kind={kind} on={on} />}</summary>{a && <div className="sk-acl__i">{children}</div>}</details>
}
/* Gerçek ekranı büyük pencerede açan küçük bağlantı */
export function EkranAc({ id, alt }) {
  const L = useL(), ac = useLightbox()
  return <button type="button" className="sk-link sk-ekr" onClick={() => ac({ id, alt })} aria-label={`${alt}: ${L('ekranı aç', 'open the screen')}`}>{SHOTS[id][2] === 'real' ? L('Gerçek ekranı aç', 'Open the real screen') : L('Temsili ekranı aç', 'Open the illustration')}</button>
}
