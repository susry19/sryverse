/* Sayfanın ortak teknik çizimleri. Hepsi durağan ve süslemedir; kaydırma motoruna bağlı değildir. */

const nokta = (r, a) => [Math.cos(a) * r, Math.sin(a) * r].map(v => +v.toFixed(1)).join(' ')
const bol = (n, r0, r1, kalin, r2) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return `M${nokta(r0, a)}L${nokta(i % kalin ? r1 : r2, a)}` }).join('')
const INCE = bol(180, 600, 586, 5, 572), KABA = bol(24, 412, 400, 2, 388)

/** Dereceli halka: heykelin başını merkez alan ölçü aleti. Açılışta, konturda ve sergide aynı çizimdir. */
export const Olcek = ({ className = '' }) => (
  <svg className={`olcek ${className}`} viewBox="-640 -640 1280 1280" aria-hidden="true" focusable="false">
    <circle r="600" /><circle r="572" /><circle r="412" /><path d={INCE} /><path d={KABA} />
    <g className="olcek__s"><path d="M-640 0H640M0-640V640" /><path d="M-509-318L509 318M509-318L-509 318" /><path d="M-364-364H364V364H-364Z" /></g>
    <g className="olcek__n">{[0, 32, 90, 148, 180, 212, 270, 328].map(d => { const [x, y] = nokta(600, d * Math.PI / 180).split(' '); return <circle key={d} cx={x} cy={y} r="5" /> })}</g>
  </svg>
)

/** Araştırmadaki dört katmanlı sistem mimarisi, üst üste dört levha. Adlar arasSayfa.vaka.kat'tan gelir. */
export function Mimari({ adlar }) {
  return (
    <svg className="mimari" viewBox="0 0 190 150" role="img" aria-label={adlar.join(', ')}>
      {[...adlar].reverse().map((ad, k) => {
        const y = 118 - k * 30
        return <g key={ad} data-one={k === 1 || undefined}><path className="mimari__l" d={`M6 ${y}L52 ${y - 20}L98 ${y}L52 ${y + 20}Z`} />
          {[1, 2, 3].map(i => <path key={i} d={`M${6 + 11.5 * i} ${y - 5 * i}l46 20`} />)}
          {k < 3 && <path className="mimari__b" d={`M6 ${y}v-30M98 ${y}v-30M52 ${y + 20}v-30`} />}
          <path d={`M98 ${y}h16`} /><circle cx="98" cy={y} r="1.6" /><text x="118" y={y + 3.4}>{ad}</text></g>
      })}
    </svg>)
}
