/* Ana sayfanın tek görsel motifi. Aynı 96 çizgi bölümden bölüme taşınır ve biçim değiştirir:
     0 heykel  mermerin eş yükselti çizgileri, heykelin üzerinde
     1 iz      aynı çizgiler, taştan ayrılmış
     2 dalga   sekiz cümlenin gerçek vektör değerleri (vektor.json)
     3 ag      anlamca yakın cümleleri bağlayan ağ (kosinüs benzerlikleri)
     4 ekran   gerçek bir ürün ekranının iskeleti
     5 urun    ürün dizininin satır çizgileri
   Sahne sabitlenmez: her hâlin yeri akıştaki [data-yer] kutusundan ölçülür, çizgiler kutudan kutuya
   kaydırmayla taşınır. Zemin değişince çizgi tam sınırda renk değiştirir. Tuval yalnızca süslemedir;
   açılamazsa bütün metin ve bağlantılar yerinde kalır. */
import V from './vektor.json'

const N = 96, M = 80
const sik = (x) => Math.min(1, Math.max(0, x)), yum = (x) => x * x * (3 - 2 * x), kar = (a, b, k) => a + (b - a) * k

/* Ürün ekranının (sm-neden.webp) ölçüleri, 546 × 460 üzerinden */
const kutu = (x, y, a, b) => ['k', x, y, a, b], sat = (y, x, a) => ['s', x, y, a]
const EKRAN = [
  kutu(0, 0, 545, 459), sat(62, 0, 545), kutu(19, 78, 200, 109), kutu(209, 78, 307, 109), sat(125, 19, 530),
  kutu(19, 168, 98, 199), kutu(107, 168, 179, 199), kutu(187, 168, 240, 199), kutu(360, 168, 487, 199), sat(215, 19, 530),
  sat(18, 72, 164), sat(35, 72, 406), kutu(421, 9, 488, 40), kutu(499, 9, 530, 40), sat(151, 19, 77), sat(243, 19, 109), sat(272, 19, 482), sat(292, 19, 468),
  sat(313, 19, 104), sat(313, 280, 377), sat(337, 19, 230), sat(355, 19, 155), sat(373, 19, 217), sat(391, 19, 234), sat(409, 19, 121), sat(337, 280, 484), sat(355, 280, 354), sat(434, 19, 530),
]
/* Her çizginin ağdaki işi: [gereklilik, özgeçmiş, tel sırası, en yakın mı] */
const EN = V.cos.map(s => s.indexOf(Math.max(...s))), TEL = []
V.cos.forEach((s, i) => s.forEach((_, j) => { const n = EN[i] === j ? 15 : 3; for (let q = 0; q < n; q++) TEL.push([i, j, q - (n - 1) / 2, EN[i] === j]) }))
const DALGA = [...V.vg, ...V.vc]

export function cizgiKur(tuval, kap, { sakin }) {
  const x = tuval.getContext('2d')
  const bos = { kip() {}, urun() {}, birak() {} }; if (!x) return bos
  const yer = [...kap.querySelectorAll('[data-yer]')], ton = [...kap.querySelectorAll('[data-ton]')]
  const satir = [...kap.querySelectorAll('[data-satir]')]
  const A = new Float32Array(M * 2), B = new Float32Array(M * 2), hat = Array.from({ length: N }, () => new Float32Array(M * 2))
  let kontur = null, W = 0, H = 0, raf = 0, gor = false, iptal = false, kip = 1, kipH = 1, sec = -1, t0 = 0
  const kabar = new Float32Array(4)

  const kur = [
    (O, r, t, k) => { for (let j = 0; j < M; j++) { O[j * 2] = k.x + kontur[(r * M + j) * 2] / 65535 * k.w; O[j * 2 + 1] = k.y + kontur[(r * M + j) * 2 + 1] / 65535 * k.h } },
    null,
    (O, r, t, k) => {
      const g = Math.floor(r / 12), q = (r % 12 + 1) / 12, d = DALGA[g], a = k.h / 8, y = k.y + a * (g + .68), s = 1 + (sakin ? 0 : Math.sin(t * .0008 + g) * .05)
      for (let j = 0; j < M; j++) {
        const u = j / (M - 1) * 47, i = Math.min(46, Math.floor(u)), f = yum(u - i)
        O[j * 2] = k.x + k.w * j / (M - 1); O[j * 2 + 1] = y - kar(d[i], d[i + 1], f) / 136 * a * .36 * q * s
      }
    },
    (O, r, t, k) => {
      const [i, j, q, es] = TEL[r], a = k.h / 4, y0 = k.y + a * (i + .5), y1 = k.y + a * (j + .5), x0 = k.x + k.w * .33, x1 = k.x + k.w * .67, w = q * (es ? 1.5 : 2.2)
      for (let n = 0; n < M; n++) {
        const u = n / (M - 1), h = sakin ? 0 : Math.sin(t * .001 + r * .7 + u * 5) * 1.2
        const px = kar(x0, x1, u), py = kar(y0, y1, yum(u)) + (w + h) * Math.sin(u * Math.PI)
        /* kelimeyle: iki yandaki uçlar birbirine ulaşamaz, çizgi kendi satırında kalır */
        const ku = u < .5 ? u * .36 : 1 - (1 - u) * .36, kx = kar(x0, x1, ku), ky = (u < .5 ? y0 : y1) + w * .5
        O[n * 2] = kar(kx, px, kipH); O[n * 2 + 1] = kar(ky, py, kipH)
      }
    },
    (O, r, t, k) => {
      const [tur, a, b, c, d] = EKRAN[r % EKRAN.length], sx = k.w / 546, sy = k.h / 460, o = Math.floor(r / EKRAN.length) * .8
      for (let j = 0; j < M; j++) {
        const u = j / (M - 1); let px, py
        if (tur === 's') { px = kar(a, c, u); py = b + o }
        else { const e = c - a, h = d - b, l = u * 2 * (e + h); if (l < e) { px = a + l; py = b } else if (l < e + h) { px = c; py = b + l - e } else if (l < 2 * e + h) { px = c - (l - e - h); py = d } else { px = a; py = d - (l - 2 * e - h) } }
        O[j * 2] = k.x + px * sx; O[j * 2 + 1] = k.y + py * sy
      }
    },
    (O, r, t, k) => {
      const g = Math.floor(r / 24), q = (r % 24 - 11.5) / 11.5, s = k.satir[g] || k, v = kabar[g]
      for (let j = 0; j < M; j++) { const u = j / (M - 1); O[j * 2] = s.x + s.w * u; O[j * 2 + 1] = s.y + s.h + Math.sin(u * Math.PI) * v * (q * 15 + Math.sin(u * 9 + r * .16 + t * .0012) * 7) }
    },
  ]
  kur[1] = kur[0]

  const ciz = (t) => {
    if (!kontur || !W) return
    const o = tuval.getBoundingClientRect(), vh = window.innerHeight, mob = W < 821
    const kut = (e) => { const q = e.getBoundingClientRect(); return { x: q.left - o.left, y: q.top - o.top, w: q.width, h: q.height } }
    const K = yer.map(kut), orta = vh * .54, m = K.map(k => k.y + o.top + Math.min(k.h / 2, vh * .4))
    m[0] = Math.min(m[0], orta - vh * .02 + kap.getBoundingClientRect().top)
    let s = 0
    for (let i = 0; i < m.length - 1; i++) { const ara = m[i + 1] - m[i], dur = i ? Math.min(vh * .17, ara * .24) : ara * .06; s += sik((orta - m[i] - dur) / Math.max(1, ara - dur - Math.min(vh * .17, ara * .24))) }
    if (sakin) s = Math.round(s)
    const i = Math.min(K.length - 2, Math.floor(s)), p = s - i
    K.forEach((_, n) => yer[n].style.setProperty('--g', sik(1.25 - Math.abs(s - n) * 2.6).toFixed(3)))
    kipH += (kip - kipH) * (sakin ? 1 : .09); for (let g = 0; g < 4; g++) kabar[g] += ((g === sec ? 1 : 0) - kabar[g]) * (sakin ? 1 : .1)
    K[5].satir = satir.map(kut)
    x.clearRect(0, 0, W, H)
    for (let r = 0; r < N; r++) {
      const k = p === 0 ? 0 : yum(sik(p * 1.5 - ((r * 41) % N) / N * .5)), R = hat[r]
      kur[i](A, r, t, K[i]); if (k > 0) { kur[i + 1](B, r, t, K[i + 1]); for (let j = 0; j < M * 2; j++) R[j] = kar(A[j], B[j], k) } else R.set(A)
    }
    /* çizgi yazının üstünden geçerken geri çekilir */
    const kis = (1 - Math.sin(p * Math.PI) * (mob ? .8 : .45)) * sik((t - t0) / 900 + (sakin ? 1 : 0)) * (i === 0 ? kar(.62, 1, p) : 1)
    const urun = i === 4 ? p : 0, agda = i === 2 ? p : i === 3 ? 1 - p : 0
    for (const e of ton) {
      const q = kut(e), a = Math.max(0, q.y), b = Math.min(H, q.y + q.h); if (b <= a) continue
      const acik = e.dataset.ton === 'acik'
      x.save(); x.beginPath(); x.rect(0, a, W, b - a); x.clip()
      for (let r = 0; r < N; r++) {
        const R = hat[r], es = TEL[r][3], altin = agda > .5 ? es : r % 12 === 6
        x.strokeStyle = altin ? (acik ? '#7a5a32' : '#c9a673') : acik ? '#0b3d2e' : '#e9e6dd'
        x.globalAlpha = kis * (altin ? .95 : kar(kar(acik ? .5 : .46, es ? .7 : .3, agda), .16, urun)); x.lineWidth = altin ? 1.25 : .85
        x.beginPath(); x.moveTo(R[0], R[1]); for (let j = 1; j < M; j++) x.lineTo(R[j * 2], R[j * 2 + 1]); x.stroke()
        if (!sakin && agda > .6 && es && kipH > .7 && r % 5 === 0) { const n = Math.floor(((t * .0002 + r * .137) % 1) * (M - 1)) * 2; x.fillStyle = x.strokeStyle; x.beginPath(); x.arc(R[n], R[n + 1], 2.4, 0, 7); x.fill() }
      }
      x.restore()
    }
  }
  const kare = (t) => { raf = 0; if (!gor || iptal) return; ciz(t); raf = requestAnimationFrame(kare) }
  const tek = () => { if (gor && !raf) raf = requestAnimationFrame(t => { raf = 0; ciz(t) }) }
  const boyut = () => { const d = Math.min(devicePixelRatio || 1, innerWidth < 821 ? 1.75 : 2); W = tuval.clientWidth; H = tuval.clientHeight; tuval.width = W * d; tuval.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); ciz(performance.now()) }
  const io = new IntersectionObserver(([e]) => { gor = e.isIntersecting; if (gor && !raf) sakin ? tek() : (raf = requestAnimationFrame(kare)) }), ro = new ResizeObserver(boyut)
  fetch('/studio/kontur.bin').then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer() }).then(b => {
    if (iptal) return
    kontur = new Uint16Array(b); if (kontur.length !== N * M * 2) throw new Error('kontur boyutu')
    /* bütün çizgiler soldan sağa aksın ki biçim değişirken dolaşmasın */
    for (let r = 0; r < N; r++) { const a = r * M * 2, b = a + M * 2 - 2; if (kontur[a] > kontur[b]) for (let j = 0; j < M / 2; j++) for (let e = 0; e < 2; e++) { const v = kontur[a + j * 2 + e]; kontur[a + j * 2 + e] = kontur[b - j * 2 + e]; kontur[b - j * 2 + e] = v } }
    t0 = performance.now(); kap.classList.add('cizgili'); ro.observe(tuval); io.observe(tuval)
  }).catch(e => console.warn('çizgiler çizilemedi', e))
  if (sakin) addEventListener('scroll', tek, { passive: true })
  return {
    kip(v) { kip = v ? 1 : 0; if (sakin) tek() }, urun(n) { sec = n; if (sakin) tek() },
    birak() { iptal = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener('scroll', tek) },
  }
}
