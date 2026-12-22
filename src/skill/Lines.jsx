import { useEffect, useRef } from 'react'
import { azHareket } from './bits.jsx'
import { SAT, SUT, YUZ, oku } from './Portrait.jsx'

/* İlk üç bölümün ortak tuvali. Aynı 104 çizgi sırayla dört kompozisyon kurar:
   0 portre · 1 özgeçmiş ve yaşam halkaları · 2 fırsat ağı · 3 toplanan iplikler
   Yerleşim, metin akışındaki işaret öğelerinden ([data-iz]) ölçülür; kaydırma kilitlenmez.
   WebGL yoktur. Tuval açılamazsa durağan portre ve bütün metinler yerinde kalır.
   Portre bir metafordur; hiçbir yüz verisi işlenmez. */
const M = SUT + 2, BEKLE = 5200, GECIS = 2200, OZ = 16
const yum = x => x * x * (3 - 2 * x), sik = x => Math.min(1, Math.max(0, x)), kar = (a, b, k) => a + (b - a) * k
/* özgeçmiş satırları: [uzunluk, kalınlık, önündeki boşluk] */
const SATIR = [[0.52, 2.1, 0], [0.34, 0.9, 0], [0.24, 1.3, 1], [0.86, 0.7, 0], [0.92, 0.7, 0], [0.7, 0.7, 0], [0.28, 1.3, 1], [0.9, 0.7, 0], [0.8, 0.7, 0], [0.88, 0.7, 0], [0.46, 0.7, 0], [0.22, 1.3, 1], [0.74, 0.7, 0], [0.84, 0.7, 0], [0.6, 0.7, 0], [0.38, 0.7, 0]]
const SATIR_Y = SATIR.reduce((a, s, i) => { a.push((i ? a[i - 1] + 1 : 0) + s[2] * 0.9); return a }, [])
const cv = new Int16Array(SAT).fill(-1), halka = new Int16Array(SAT)
for (let k = 0; k < OZ; k++) cv[Math.round((k + 0.5) * SAT / OZ)] = k
for (let r = 0, n = 0; r < SAT; r++) if (cv[r] < 0) halka[r] = n++

/* baglar: [beceri, fırsat, tel sayısı][] · secim: seçili fırsatın sırası */
export default function Lines({ baglar, secim }) {
  const kap = useRef(null), cnv = useRef(null)
  useEffect(() => {
    const el = kap.current, c = cnv.current, x = c.getContext('2d'), act = el.closest('.sk-act')
    if (!x) return
    const iz = k => act.querySelector(`[data-iz="${k}"]`)
    const hero = iz('hero'), ozg = iz('cv'), ag = iz('ag'), son = iz('son')
    if (!hero || !ozg || !ag || !son) return
    const sakin = azHareket(), tel = []
    const top = baglar.reduce((a, b) => a + b[2], 0)
    baglar.forEach(([b, f, n], i) => { const s = Math.round(n / top * SAT); for (let q = 0; q < s; q++) tel.push([b, f, q - (s - 1) / 2, i]) })
    while (tel.length < SAT) tel.push([...tel[tel.length % 40]])
    let W = 0, H = 0, raf = 0, gor = false, yuz = [], iptal = false, t0 = 0, mx = 0, hmx = 0, dug = null, vurgu = new Float32Array(16)
    const A = new Float32Array(M * 3), B = new Float32Array(M * 3), R = new Float32Array(M * 3)

    const boyut = () => {
      const d = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.75 : 2)
      W = el.clientWidth; H = el.clientHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0)
      const o = ag.getBoundingClientRect(), m = s => [...ag.querySelectorAll(s)].map(e => { const r = e.getBoundingClientRect(); return [r.left - o.left, r.top - o.top + r.height / 2, r.width, r.height / 2 + 5] })
      dug = { k: m('[data-kisi]')[0], b: m('[data-beceri]'), f: m('[data-firsat]') }
      ciz(performance.now())
    }
    const portre = (O, r, t, g) => {
      const mob = W < 768, dik = mob || (W < 1024 && H > W * 0.9), Hf = dik ? H * 0.74 : H, h = Hf * (dik ? 0.72 : 0.92), w = h * SUT / SAT * 0.62
      const X0 = W * (dik ? 0.5 : 0.72) - w / 2, Y0 = Hf - h + h * 0.02, ad = h / SAT, D = h * 0.055, kal = ad * 0.94
      const k = yum(sik(g.m * 1.8 - (r / SAT) * 0.8)), y = Y0 + r * ad, dal = sakin ? 0 : Math.sin(t * 0.0007 + r * 0.21) * 0.5, ince = !(mob && r % 2)
      for (let q = 0; q < SUT; q++) {
        const n = r * SUT + q, d = kar(g.a.d[n], g.b.d[n], k), l = kar(g.a.w[n], g.b.w[n], k), j = (q + 1) * 3
        O[j] = X0 + (q / (SUT - 1)) * w + (d > 0.05 ? (d - 0.45) * hmx * 26 : 0); O[j + 1] = y - d * D + dal
        O[j + 2] = (ince ? 0.24 : Math.min(0.24, l * 2)) + l * kal * 0.5
      }
      O[0] = 0; O[1] = y + dal; O[2] = ince ? 0.24 : 0
      const e = (M - 1) * 3; O[e] = W; O[e + 1] = y + dal; O[e + 2] = ince ? 0.24 : 0
    }
    const halkalar = (O, r, t, p) => {
      const k = cv[r]
      if (k >= 0) {
        const [u, kl] = SATIR[k], ic = p.w * 0.13, y = p.y + p.h * 0.1 + SATIR_Y[k] / (SATIR_Y[OZ - 1]) * p.h * 0.79
        for (let j = 0; j < M; j++) { O[j * 3] = p.x + ic + (p.w - ic * 2) * u * j / (M - 1); O[j * 3 + 1] = y; O[j * 3 + 2] = kl }
        return
      }
      const n = halka[r], z = sakin ? 0 : t * 0.00006, cx = p.x + p.w / 2, cy = p.y + p.h / 2
      const ad = Math.max(5.2, Math.hypot(W, H) * 0.0088), R0 = Math.hypot(p.w, p.h) * 0.53 + n * ad * (1 + n * 0.0035)
      for (let j = 0; j < M; j++) {
        const a = Math.PI + Math.PI * 2 * j / (M - 1)
        const f = 1 + 0.055 * Math.sin(2 * a + 0.8 + n * 0.012 + z) + 0.035 * Math.sin(3 * a - n * 0.045 - z * 1.6) + 0.016 * Math.sin(5 * a + n * 0.12) + 0.007 * Math.sin(9 * a - n * 0.3 + z * 2)
        O[j * 3] = cx + Math.cos(a) * R0 * f * 1.06 + hmx * n * 0.12; O[j * 3 + 1] = cy + Math.sin(a) * R0 * f
        O[j * 3 + 2] = 0.3 + 0.55 * sik(Math.sin(a * 2 + n * 0.37) * 0.5 + Math.sin(n * 0.9) * 0.5)
      }
    }
    const agCiz = (O, r, t, o) => {
      const [b, f, s] = tel[r], K = dug.k, S = dug.b[b], F = dug.f[f]; if (!K || !S || !F) return
      const alt = S[3]
      const x0 = o.x + K[0] + K[2] / 2, y0 = o.y + K[1], x1 = o.x + S[0] - 8, y1 = o.y + S[1], x2 = o.x + S[0] + S[2] + 8, x3 = o.x + F[0], y3 = o.y + F[1], v = vurgu[f]
      for (let j = 0; j < M; j++) {
        const u = j / (M - 1); let px, py
        if (u < 0.4) { const q = u / 0.4; px = kar(x0, x1, q); py = kar(y0, y1, yum(q)) + s * 1.7 * Math.sin(q * Math.PI) }
        else if (u < 0.5) { px = kar(x1, x2, (u - 0.4) / 0.1); py = y1 + alt }
        else { const q = (u - 0.5) / 0.5; px = kar(x2, x3, q); py = kar(y1, y3, yum(q)) + s * 1.9 * Math.sin(q * Math.PI) }
        if (u >= 0.3 && u < 0.4) py = kar(py, y1 + alt, yum((u - 0.3) / 0.1)); else if (u >= 0.5 && u < 0.6) py = kar(y1 + alt, py, yum((u - 0.5) / 0.1))
        O[j * 3] = px; O[j * 3 + 1] = py + (sakin ? 0 : Math.sin(t * 0.0009 + r * 0.6 + u * 5) * 1.3 * Math.sin(u * Math.PI)); O[j * 3 + 2] = 0.38 + v * 0.42
      }
    }
    const iplik = (O, r, t, ust) => {
      const X = W / 2 + (r - (SAT - 1) / 2) * Math.min(3, W / 260)
      for (let j = 0; j < M; j++) { O[j * 3] = X; O[j * 3 + 1] = ust + (H + 20 - ust) * j / (M - 1); O[j * 3 + 2] = 0.42 }
    }
    const serit = P => {
      x.beginPath(); x.moveTo(P[0], P[1] - P[2])
      for (let j = 1; j < M; j++) x.lineTo(P[j * 3], P[j * 3 + 1] - P[j * 3 + 2])
      for (let j = M - 1; j >= 0; j--) x.lineTo(P[j * 3], P[j * 3 + 1] + P[j * 3 + 2])
      x.fill()
    }
    /* dik giden çizgide dolgu kalınlığı kaybolur; o hâllerde kontur kullanılır */
    const kontur = P => { x.beginPath(); x.moveTo(P[0], P[1]); for (let j = 1; j < M; j++) x.lineTo(P[j * 3], P[j * 3 + 1]); x.lineWidth = P[Math.floor(M / 3) * 3 + 2] * 2; x.stroke() }

    const ciz = (t) => {
      if (!yuz.length || !W || !dug) return
      const o = c.getBoundingClientRect(), vh = window.innerHeight, dik = e => { const q = e.getBoundingClientRect(); return { x: q.left - o.left, y: q.top - o.top, w: q.width, h: q.height, ust: q.top, alt: q.bottom } }
      const P = dik(ozg), G = dik(ag), hu = hero.getBoundingClientRect()
      const f1 = sik((-hu.top - hu.height * 0.12) / (hu.height * 0.68)), f2 = sik((vh * 1.05 - G.ust) / (vh * 0.68)), f3 = sik((vh * 0.72 - G.alt) / (vh * 0.42))
      let s = f3 > 0 ? 2 + f3 : f2 > 0 ? 1 + f2 : f1
      if (sakin) s = Math.round(s)
      const i = Math.min(2, Math.floor(s)), m = s - i, gec = sakin ? 0 : t - t0, tur = BEKLE + GECIS, yi = Math.floor(gec / tur) % yuz.length
      const g = { a: yuz[yi], b: yuz[(yi + 1) % yuz.length], m: sik((gec % tur - BEKLE) / GECIS) }
      hmx += (mx - hmx) * 0.06
      for (let k = 0; k < dug.f.length; k++) vurgu[k] += ((secim.current === k ? 1 : 0) - vurgu[k]) * (sakin ? 1 : 0.12)
      act.style.setProperty('--ag', sik((s - 1.55) / 0.4) * (1 - sik((s - 2.1) / 0.5)))
      act.style.setProperty('--oz', sik((s - 0.6) / 0.4) * (1 - sik((s - 1.15) / 0.4)))
      x.clearRect(0, 0, W, H)
      /* renk: portrede yatay geçiş, sonra sakin ve eşit bir ton */
      const mob = W < 1024, hw = (mob && (W < 768 || H > W * 0.9) ? H * 0.74 * 0.72 : H * 0.92) * SUT / SAT * 0.62, X0 = (W * (mob && (W < 768 || H > W * 0.9) ? 0.5 : 0.72) - hw / 2) / W, X1 = X0 + hw / W
      /* geçiş anında çizgiler geri çekilir, üstlerinden akan başlık okunur kalır */
      const kis = 1 - Math.sin(m * Math.PI) * (i === 1 ? 0.68 : i === 0 && mob ? 0.5 : 0.1)
      const e = sik(s), n = sik(s - 1), renk = x.createLinearGradient(0, 0, W, 0)
      const dur = (u, r, gg, b, a, hal) => { const k = kar(hal, kar(0.4, 0.5, sik(s - 2)), n); renk.addColorStop(sik(u), `rgba(${Math.round(kar(r, 176, e))},${Math.round(kar(gg, 194, e))},${Math.round(kar(b, 176, e))},${kar(a, k, e).toFixed(3)})`) }
      const sol = mob ? 0.3 : 0.1
      dur(0, 120, 145, 125, 0, sol); dur(X0 - 0.12, 120, 145, 125, 0.16, sol); dur(X0 + 0.12, 233, 237, 229, 0.92, mob ? 0.34 : 0.4); dur(X1 - 0.12, 233, 237, 229, 0.92, mob ? 0.34 : 0.55); dur(X1 + 0.05, 120, 145, 125, 0.3, mob ? 0.3 : 0.5); dur(1, 120, 145, 125, 0.1, 0.36)
      /* özgeçmiş kâğıdı */
      const kg = i === 0 ? sik((m - 0.55) / 0.45) : i === 1 ? 1 - sik(m / 0.4) : 0
      const kagit = () => { if (kg > 0) { x.globalAlpha = kg; x.fillStyle = '#14301F'; x.strokeStyle = 'rgba(233,237,229,.34)'; x.lineWidth = 1; x.fillRect(P.x, P.y, P.w, P.h); x.strokeRect(P.x + 0.5, P.y + 0.5, P.w - 1, P.h - 1); x.globalAlpha = 1 } }
      const kur = [portre, halkalar, agCiz, iplik], arg = [g, P, G, Math.max(-20, Math.min(H, son.getBoundingClientRect().bottom - o.top + 28))]
      const cizSatir = r => {
        const k = m === 0 ? 0 : yum(sik(m * 1.55 - ((r * 37) % SAT) / SAT * 0.55))
        kur[i](A, r, t, arg[i]); if (k > 0) { kur[i + 1](B, r, t, arg[i + 1]); for (let j = 0; j < M * 3; j++) R[j] = kar(A[j], B[j], k) } else R.set(A)
        const duz = i === 0 ? 1 - k : 0, oz = cv[r] >= 0 ? (i === 0 ? k : i === 1 ? 1 - k : 0) : 0, al = i === 1 ? k * vurgu[tel[r][1]] : i === 2 ? (1 - k) * vurgu[tel[r][1]] : 0
        const yaz = duz > 0.02 || oz > 0.6 ? serit : kontur
        x.globalAlpha = (1 - Math.max(oz, al)) * kis; x.fillStyle = x.strokeStyle = renk; if (x.globalAlpha > 0.01) yaz(R)
        if (oz > 0.01) { x.globalAlpha = oz * 0.82 * kis; x.fillStyle = x.strokeStyle = '#E9EDE5'; yaz(R) }
        if (al > 0.01) {
          x.globalAlpha = al * 0.9 * kis; x.fillStyle = x.strokeStyle = '#D0AE82'; yaz(R)
          if (!sakin && r % 4 === 0) { const q = Math.floor(((t * 0.00016 + r * 0.137) % 1) * (M - 1)) * 3; x.globalAlpha = al; x.beginPath(); x.arc(R[q], R[q + 1], 1.9, 0, 7); x.fill() }
        }
      }
      if (kg > 0) { for (let r = 0; r < SAT; r++) if (cv[r] < 0) cizSatir(r); kagit(); for (let r = 0; r < SAT; r++) if (cv[r] >= 0) cizSatir(r) } else for (let r = 0; r < SAT; r++) cizSatir(r)
      x.globalAlpha = 1
      if (i === 2 && m > 0) { const u = arg[3], gr = x.createLinearGradient(0, u - 4, 0, u + 110); gr.addColorStop(0, `rgba(16,38,25,${m})`); gr.addColorStop(1, 'rgba(16,38,25,0)'); x.fillStyle = gr; x.fillRect(W / 2 - 190, u - 4, 380, 114) }
      /* portrede hatlarda ilerleyen işaretler */
      if (!sakin && i === 0 && m < 0.5) { x.fillStyle = '#B9966A'; for (let q = 0; q < 9; q++) { const p = (t * 0.00005 * (1 + (q % 3) * 0.4) + q * 0.173) % 1, y = H * (0.12 + ((q * 37 + 11) % 80) / 100); x.globalAlpha = Math.sin(p * Math.PI) * (1 - m * 2); x.fillRect(p * W - 9, y, 18, 1.6) } x.globalAlpha = 1 }
    }
    const kare = t => { raf = 0; if (!gor || iptal) return; ciz(t); raf = requestAnimationFrame(kare) }
    const tek = () => { if (gor && !raf) raf = requestAnimationFrame(t => { raf = 0; ciz(t) }) }
    const io = new IntersectionObserver(([e]) => { gor = e.isIntersecting; if (gor && !raf) sakin ? tek() : (raf = requestAnimationFrame(kare)) })
    const ro = new ResizeObserver(boyut), fare = e => { if (e.pointerType === 'mouse') mx = (e.clientX / window.innerWidth) * 2 - 1 }
    Promise.all((sakin ? [YUZ[0]] : YUZ).map(oku)).then(r => {
      if (iptal) return
      yuz = r; t0 = performance.now(); el.classList.add('is-live'); act.classList.add('is-live'); ro.observe(el); ro.observe(ag); io.observe(el)
    }).catch(() => { /* durağan görsel ve metinler yerinde kalır */ })
    if (sakin) { window.addEventListener('scroll', tek, { passive: true }); act.addEventListener('click', tek); act.addEventListener('focusin', tek) }
    else window.addEventListener('pointermove', fare, { passive: true })
    return () => { iptal = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); window.removeEventListener('pointermove', fare); window.removeEventListener('scroll', tek); act.removeEventListener('click', tek); act.removeEventListener('focusin', tek) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  return <div className="sk-lines" aria-hidden="true"><div ref={kap}><div className="sk-face__still" /><canvas ref={cnv} /></div></div>
}
