/* Özgün ses: hiçbir kayıt kullanılmaz, her şey tarayıcıda üretilir.
   Yalnızca ziyaretçi açarsa çalar. Her sahnenin kendi akoru vardır. */
const AKOR = {
  soru: [110, 164.81, 220], felsefe: [130.81, 196, 293.66], skillmatch: [98, 146.83, 246.94], estatematch: [123.47, 185, 277.18],
  memories: [116.54, 174.61, 277.18], metraj: [130.81, 196, 261.63], surec: [110, 164.81, 246.94], manifesto: [146.83, 220, 329.63], studio: [123.47, 185, 246.94], lab: [103.83, 155.56, 233.08], contact: [110, 164.81, 277.18],
}
let ctx = null, ana, sesler = [], sahne = 'soru', acik = false, zil = 0

function kur() {
  ctx = new (window.AudioContext || window.webkitAudioContext)()
  ana = ctx.createGain(); ana.gain.value = 0; ana.connect(ctx.destination)
  const suz = ctx.createBiquadFilter(); suz.type = 'lowpass'; suz.frequency.value = 620; suz.connect(ana)
  sesler = AKOR.soru.map((f, i) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), l = ctx.createOscillator(), lg = ctx.createGain()
    o.type = i ? 'sine' : 'triangle'; o.frequency.value = f; g.gain.value = [.16, .09, .05][i]
    l.frequency.value = .05 + i * .031; lg.gain.value = .03; l.connect(lg).connect(g.gain); l.start()
    o.connect(g).connect(suz); o.start(); return o
  })
  // taş odanın havası: süzülmüş gürültü
  const b = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate), v = b.getChannelData(0); let s = 0
  for (let i = 0; i < v.length; i++) { s = s * .985 + (Math.random() * 2 - 1) * .015; v[i] = s }
  const n = ctx.createBufferSource(), ng = ctx.createGain(); n.buffer = b; n.loop = true; ng.gain.value = .35; n.connect(ng).connect(suz); n.start()
}
function cinla() {
  if (!acik || document.hidden) return
  const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(), f = AKOR[sahne]
  o.frequency.value = f[1 + Math.floor(Math.random() * 2)] * 4
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.022, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + 3.6)
  o.connect(g).connect(ana); o.start(t); o.stop(t + 3.8)
}
export function sesDegistir(ac) {
  try {
    if (ac && !ctx) kur()
    if (!ctx) return false
    acik = ac; if (ac) ctx.resume()
    ana.gain.cancelScheduledValues(ctx.currentTime); ana.gain.setTargetAtTime(ac ? .5 : 0, ctx.currentTime, ac ? 1.2 : .25)
    clearInterval(zil); if (ac) zil = setInterval(cinla, 5200); else setTimeout(() => { if (!acik) ctx.suspend() }, 1200)
    return ac
  } catch { return false }
}
export function sesSahne(ad) {
  if (!AKOR[ad] || ad === sahne) return
  sahne = ad
  if (ctx) AKOR[ad].forEach((f, i) => sesler[i].frequency.setTargetAtTime(f, ctx.currentTime, 1.4))
  if (acik) cinla()
}
