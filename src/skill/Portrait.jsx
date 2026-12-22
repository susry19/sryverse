import { useEffect, useRef } from 'react'
import { azHareket } from './bits.jsx'

/* Veri çizgilerinden oluşan portre. WebGL kullanmaz: yükseklik haritaları (R derinlik,
   G ışık, B maske) 2D canvas'ta satır satır kalınlaşan çizgilere çevrilir.
   Kaynak tarama: "Infinite, 3D Head Scan" Lee Perry-Smith, CC BY 3.0.
   Canvas veya görsel yüklenemezse altındaki durağan görsel kalır. */
export const SAT = 104, SUT = 132, YUZ = ['/sk/face/p1.png', '/sk/face/p2.png', '/sk/face/p3.png']
const BEKLE = 5200, GECIS = 2200
const yum = x => x * x * (3 - 2 * x), sik = x => Math.min(1, Math.max(0, x))

export async function oku(src) {
  const im = new Image(); im.src = src; await im.decode()
  const c = document.createElement('canvas'); c.width = SUT; c.height = SAT
  const x = c.getContext('2d', { willReadFrequently: true })
  x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, SUT, SAT)
  const p = x.getImageData(0, 0, SUT, SAT).data, n = SAT * SUT
  const d = new Float32Array(n), w = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    const u = (i % SUT) / SUT, m = p[i * 4 + 2] / 255 * yum(sik(Math.min(u, 1 - u) / 0.14)), sat = Math.floor(i / SUT) / SAT
    d[i] = (p[i * 4] / 255) * m
    w[i] = m * (0.14 + Math.pow(sik((p[i * 4 + 1] / 255 - 0.1) / 0.8), 1.2)) * sik((1 - sat) / 0.32)
  }
  return { d, w }
}

/* flat: 0 portre, 1 düz çizgi. cx: portrenin yatay merkezi (0..1) */
export default function Portrait({ flat, cx = 0.72, cxM = 0.5, size = 0.92, sizeM = 0.72, ilk = 0 }) {
  const kap = useRef(null), cnv = useRef(null)
  useEffect(() => {
    const el = kap.current, c = cnv.current, x = c.getContext('2d')
    if (!x) return
    let W = 0, H = 0, dpr = 1, raf = 0, gorunur = false, yuz = [], iptal = false, t0 = 0, mx = 0, hmx = 0, sonFlat = -1, renk
    const sakin = azHareket()
    const boyut = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2); W = el.clientWidth; H = el.clientHeight
      c.width = W * dpr; c.height = H * dpr; ciz(performance.now())
    }
    const ciz = (t) => {
      if (!yuz.length || !W) return
      const mob = W < 768, dik = mob || (W < 1024 && H > W * 0.9), h = H * (dik ? sizeM : size), w = h * SUT / SAT * 0.62, X0 = W * (dik ? cxM : cx) - w / 2, Y0 = H - h + h * 0.02
      const f = flat ? sik(flat.current) : 0
      const adim = h / SAT, A = h * 0.055 * (1 - f), kal = adim * 0.94
      const gec = sakin ? 0 : (t - t0), tur = BEKLE + GECIS, i = (Math.floor(gec / tur) + ilk) % yuz.length, j = (i + 1) % yuz.length
      const m = sik((gec % tur - BEKLE) / GECIS), a = yuz[i], b = yuz[j]
      hmx += (mx - hmx) * 0.06
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H)
      renk = x.createLinearGradient(0, 0, W, 0)
      const o = (X0) / W, s = (X0 + w) / W
      renk.addColorStop(0, 'rgba(120,145,125,0)'); renk.addColorStop(sik(o - 0.12), 'rgba(120,145,125,.16)')
      renk.addColorStop(sik(o + 0.12), 'rgba(233,237,229,.92)'); renk.addColorStop(sik(s - 0.12), 'rgba(233,237,229,.92)')
      renk.addColorStop(sik(s + 0.05), 'rgba(120,145,125,.3)'); renk.addColorStop(1, 'rgba(120,145,125,.1)')
      x.fillStyle = renk
      const ust = new Float32Array(SUT), alt = new Float32Array(SUT), xs = new Float32Array(SUT)
      for (let r = 0; r < SAT; r++) {
        const k = yum(sik(m * 1.8 - (r / SAT) * 0.8)), y = Y0 + r * adim, dalga = Math.sin(t * 0.0007 + r * 0.21) * 0.5
        const ince = mob && r % 2 ? 0 : 1
        for (let q = 0; q < SUT; q++) {
          const n = r * SUT + q, d = a.d[n] + (b.d[n] - a.d[n]) * k, g = (a.w[n] + (b.w[n] - a.w[n]) * k) * (1 - f)
          const yy = y - d * A + dalga, e = (ince ? 0.24 : Math.min(0.24, g * 2)) + g * kal * 0.5
          xs[q] = X0 + (q / (SUT - 1)) * w + (d - 0.45) * hmx * 26 * (d > 0.05 ? 1 : 0); ust[q] = yy - e; alt[q] = yy + e
        }
        x.beginPath()
        if (ince) { x.moveTo(0, y + dalga - 0.24); x.lineTo(xs[0], y + dalga - 0.24) } else x.moveTo(xs[0], ust[0])
        for (let q = 0; q < SUT; q++) x.lineTo(xs[q], ust[q])
        if (ince) { x.lineTo(W, y + dalga - 0.24); x.lineTo(W, y + dalga + 0.24) }
        for (let q = SUT - 1; q >= 0; q--) x.lineTo(xs[q], alt[q])
        if (ince) { x.lineTo(xs[0], y + dalga + 0.24); x.lineTo(0, y + dalga + 0.24) }
        x.fill()
      }
      /* hatlarda ilerleyen veri işaretleri */
      if (!sakin) {
        x.fillStyle = 'rgba(185,150,106,.95)'
        for (let n = 0; n < 11; n++) {
          const r = (n * 37 + 11) % (SAT - 8), p = ((t * 0.00005 * (1 + (n % 3) * 0.4) + n * 0.173) % 1), px = p * W
          const q = Math.round((px - X0) / w * (SUT - 1)), d = q >= 0 && q < SUT ? a.d[r * SUT + q] + (b.d[r * SUT + q] - a.d[r * SUT + q]) * yum(m) : 0
          x.globalAlpha = Math.sin(p * Math.PI); x.fillRect(px - 9, Y0 + r * adim - d * A - 0.8, 18, 1.6)
        }
        x.globalAlpha = 1
      }
    }
    const kare = (t) => { raf = 0; if (!gorunur || iptal) return; const f = flat ? flat.current : 0; if (f < 0.995 || sonFlat !== f) ciz(t); sonFlat = f; if (!sakin) raf = requestAnimationFrame(kare) }
    const io = new IntersectionObserver(([e]) => { gorunur = e.isIntersecting; if (gorunur && !raf) raf = requestAnimationFrame(kare) })
    const ro = new ResizeObserver(boyut)
    const fare = (e) => { if (e.pointerType === 'mouse') mx = (e.clientX / window.innerWidth) * 2 - 1 }
    Promise.all((sakin ? [YUZ[ilk]] : YUZ).map(oku)).then(r => {
      if (iptal) return
      yuz = r
      t0 = performance.now(); el.classList.add('is-live'); ro.observe(el); io.observe(el)
    }).catch(() => { /* durağan görsel yerinde kalır */ })
    if (!sakin) window.addEventListener('pointermove', fare, { passive: true })
    return () => { iptal = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); window.removeEventListener('pointermove', fare) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div ref={kap} className="sk-face" aria-hidden="true">
      <div className="sk-face__still" />
      <canvas ref={cnv} />
    </div>)
}
