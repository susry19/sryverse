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
