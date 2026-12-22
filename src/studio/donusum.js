/* Yaprak → plan → arayüz. Üç görselin çizgilerinden önceden örneklenmiş
   7056 nokta, kaydırmayla birinden ötekine akar. Noktalar gelmezse görseller
   kendi aralarında erir; anlatı eksilmez. */
import { ara, kis } from './kanca.js'
const N = 7056

export function donusumKur(tuval, katman) {
  let veri = null, olu = false, sonP = -1
  const c = tuval.getContext('2d')
  const kucuk = innerWidth < 820, adim = kucuk ? 2 : 1
  fetch('/studio/noktalar.bin').then(r => { if (!r.ok) throw 0; return r.arrayBuffer() }).then(b => {
    if (olu || b.byteLength !== N * 12) return
    const u = new Uint16Array(b); veri = [0, 1, 2].map(i => Float32Array.from(u.subarray(i * N * 2, (i + 1) * N * 2), v => v / 65535)); ilerle(sonP, true)
  }).catch(() => {})

  function ilerle(p, zorla) {
    if (olu || !katman[0] || p < 0 || (p === sonP && !zorla)) return
    sonP = p
    const [y, l, e] = katman
    const nokta = !!veri
    y.style.opacity = 1 - ara(p, .16, .26)
    l.style.opacity = ara(p, nokta ? .42 : .24, .48) * (1 - ara(p, .56, .64))
    e.style.opacity = ara(p, nokta ? .82 : .62, .9)
    if (!veri) return
    const o = Math.min(devicePixelRatio || 1, 2), w = Math.round(tuval.clientWidth * o), h = Math.round(tuval.clientHeight * o)
    if (!w) return
    if (tuval.width !== w || tuval.height !== h) { tuval.width = w; tuval.height = h }
    c.clearRect(0, 0, w, h)
    const ilk = p < .52, [A, B] = ilk ? [veri[0], veri[1]] : [veri[1], veri[2]]
    const t = ilk ? kis((p - .2) / .24) : kis((p - .6) / .24)
    c.globalAlpha = ilk ? ara(p, .12, .2) * (1 - ara(p, .46, .5) * .9) : ara(p, .53, .6) * (1 - ara(p, .86, .92))
    if (c.globalAlpha < .01) return
    c.fillStyle = '#17302a'
    const b = (kucuk ? 1.5 : 1.45) * o
    for (let i = 0; i < N; i += adim) {
      const ax = A[i * 2], ay = A[i * 2 + 1], bx = B[i * 2], by = B[i * 2 + 1]
      const k = ara(t * 1.5 - (ay * .32 + ((i * 7919) % 101) / 101 * .18), 0, 1)
      const s = Math.sin(k * Math.PI) * .055
      const x = ax + (bx - ax) * k + Math.sin(ay * 9 + k * 3) * s, yy = ay + (by - ay) * k + Math.cos(ax * 8 - k * 2) * s
      c.fillRect(x * w, yy * h, b, b)
    }
  }
  const ro = new ResizeObserver(() => ilerle(sonP, true)); ro.observe(tuval)
  return { ilerle, birak() { olu = true; ro.disconnect() } }
}
