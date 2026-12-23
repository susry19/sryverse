import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { ara, hareketAz, useSahne } from './kanca.js'
import { Bel, Git, useSite } from './Kabuk.jsx'
import { katmanla } from './katman.js'
import V from './vektor.json'

/* Her anlatım bir dönüşümü gösterir. Kaydırma onu ilerletir; ziyaretçi sürgüye dokunduğu anda
   denetim ona geçer. Hareket istenmiyorsa sonuç hâliyle başlar, sürgü yine çalışır. */
function useDonusum(ilk = 1) {
  const [v, setV] = useState(() => (hareketAz() ? ilk : 0)), elle = useRef(false)
  const ref = useSahne((p) => { if (!elle.current) setV(Math.round(ara(p, .2, .46) * 200) / 200) }, { gecis: true, acik: !hareketAz() })
  return [ref, v, useCallback((x) => { elle.current = true; setV(x) }, [])]
}
function Surgu({ v, ver, a, b }) {
  const { t } = useSite()
  return <div className="surgu"><span aria-hidden="true">{a}</span><input type="range" min="0" max="100" value={Math.round(v * 100)} aria-label={`${t.tek.surgu}: ${a}, ${b}`} aria-valuetext={v < .5 ? a : b} onChange={e => ver(+e.target.value / 100)} /><span aria-hidden="true">{b}</span></div>
}
const Metin = ({ T, children }) => <Bel className="tk__metin"><p className="tk__disiplin">{T.d}</p><h3 className="buyuk">{T.h}</h3><p>{T.p}</p>{children}</Bel>

/* ── Yapay zekâ: metin → vektör → anlam bağı ── */
const Serit = ({ v }) => (
  <svg className="serit" viewBox="0 0 48 6" preserveAspectRatio="none" aria-hidden="true">
    {v.map((x, i) => <rect key={i} x={i + .08} width=".84" height="6" className={x < 0 ? 'eksi' : ''} opacity={Math.min(1, .08 + Math.abs(x) / 110)} />)}
  </svg>
)
const Y = (i) => 12.5 + i * 25
export function Anlam({ yalin }) {
  const { t, dil } = useSite(), T = t.tek.anlam, ad = useId()
  const [ref, v, ver] = useDonusum(), [sec, setSec] = useState(null), anl = v > .5
  const say = (x) => x.toLocaleString(dil === 'tr' ? 'tr-TR' : 'en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  const esi = V.cos.map(s => s.indexOf(Math.max(...s)))
  const sema = (
    <div className="ab" data-anlam={anl || undefined}>
      <fieldset className="kip"><legend className="gizli-yazi">{T.kip}</legend>
        {[[T.kel, false], [T.anl, true]].map(([a, d]) => <label key={a}><input type="radio" name={ad} checked={anl === d} onChange={() => ver(d ? 1 : 0)} onClick={() => ver(d ? 1 : 0)} /><span>{a}</span></label>)}</fieldset>
      <div className="ab__alan" onMouseLeave={() => setSec(null)}>
        <div className="ab__sutun"><p className="ab__bas">{T.sol}</p><ul>{V.gerek.map((g, i) => <li key={g} className={sec !== null && sec !== i ? 'sonuk' : ''} onMouseEnter={() => setSec(i)}><span lang="en">{g}</span><Serit v={V.vg[i]} /></li>)}</ul></div>
        <svg className="ab__bag" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {V.cos.flatMap((s, i) => s.map((c, j) => <path key={`${i}${j}`} d={`M0 ${Y(i)}C46 ${Y(i)} 54 ${Y(j)} 100 ${Y(j)}`} className={esi[i] === j ? 'es' : ''} style={{ opacity: !anl ? 0 : sec !== null && sec !== i ? .06 : esi[i] === j ? 1 : .1 + Math.max(0, c) * 1.2, strokeWidth: esi[i] === j ? 1 + c * 6 : 1 }} />))}
        </svg>
        <div className="ab__sutun"><p className="ab__bas">{T.sag}</p><ul>{V.cv.map((g, j) => { const i = esi.indexOf(j); return <li key={g} className={sec !== null && sec !== i ? 'sonuk' : ''} onMouseEnter={() => setSec(i)}><span lang="en">{g}</span><Serit v={V.vc[j]} /><output aria-label={V.gerek[i]}>{anl ? say(V.cos[i][j]) : '0'}</output></li> })}</ul></div>
      </div>
      <p className="ab__son" role="status">{anl ? T.anlSon : T.kelSon}</p>
    </div>
  )
  if (yalin) return <div ref={ref} className="tk--yalin">{sema}</div>
  return <article ref={ref} className="tk tk--anlam" data-ton="acik"><Metin T={T} />{sema}<p className="kunye tk__not">{T.not}</p></article>
}

/* ── Veri ve mühendislik: örnek DXF'teki gerçek geometri (m) → aksonometrik hacim ── */
export const ELEMAN = [[10, 10, .5, .5], [12, 10, .8, .4], [10, 12, 2.5, .3]], YUK = 3
const sayi = (v, dil) => v.toLocaleString(dil === 'tr' ? 'tr-TR' : 'en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
/** a: 0 düz plan, 1 üç boyutlu model */
export function Hacim({ a, alt }) {
  const d = ara(a, 0, .5), H = YUK * ara(a, .35, 1), A = Math.PI / 6
  const izd = (x, y, z) => {
    x -= 11.4; y -= 11.1 // çizimin ortası
    const ax = (x - y) * Math.cos(A), ay = -(x + y) * Math.sin(A) - z * .62
    return [(x + (ax - x) * d) * 150, (-y + (ay + y) * d) * 150 + d * 110]
  }
  const n = (l) => l.map(q => izd(...q).map(v => v.toFixed(1)).join(',')).join(' '), o = Math.min(1, H * 2)
  return (
    <svg className="mj__svg" viewBox="-330 -330 660 660" role="img" aria-label={alt}>
      {[2, 1, 0].map(i => {
        const [x, y, w, b] = ELEMAN[i], k = [[x, y], [x + w, y], [x + w, y + b], [x, y + b]]
        return <g key={i}><polygon className="mj-t" points={n(k.map(q => [...q, 0]))} />
          <polygon className="mj-1" style={{ opacity: o }} points={n([[...k[0], 0], [...k[1], 0], [...k[1], H], [...k[0], H]])} />
          <polygon className="mj-2" style={{ opacity: o }} points={n([[...k[0], 0], [...k[3], 0], [...k[3], H], [...k[0], H]])} />
          <polygon className="mj-u" points={n(k.map(q => [...q, H]))} /></g>
      })}
    </svg>
  )
}
export function MetrajTablo() {
  const { t, dil } = useSite(), M = t.metraj, top = ELEMAN.reduce((a, [, , w, b]) => a + w * b * YUK, 0)
  return (
    <table className="mj__tablo"><thead><tr>{M.sutun.map(s => <th key={s} scope="col">{s}</th>)}</tr></thead>
      <tbody>{ELEMAN.map(([, , w, b], i) => <tr key={i}><th scope="row">{M.el[i]}</th><td>{sayi(w, dil)} × {sayi(b, dil)} m</td><td>{sayi(YUK, dil)} m</td><td>{sayi(w * b * YUK, dil)} m³</td></tr>)}</tbody>
      <tfoot><tr><th scope="row" colSpan={3}>{M.top}</th><td>{sayi(top, dil)} m³</td></tr></tfoot><caption className="kunye">{M.not}</caption></table>
  )
}
function Veri() {
  const { t } = useSite(), T = t.tek.veri, [ref, v, ver] = useDonusum()
  return (
    <article ref={ref} className="tk tk--veri" data-ton="acik">
      <img className="tk__plan" src="/studio/quarenghi.webp" alt="" width="1400" height="996" loading="lazy" style={{ opacity: .5 - v * .34 }} />
      <Metin T={T} />
      <div className="tk__hacim"><Hacim a={v} alt={t.metraj.alt} /><Surgu v={v} ver={ver} a={T.a} b={T.b} /></div>
      <MetrajTablo />
    </article>
  )
}

/* ── Dijital dönüşüm: aynı altı iş, önce dağınık sonra tek akışta ── */
const DAGINIK = [[14, 20], [58, 9], [35, 50], [80, 38], [10, 80], [62, 82]], DAR = [[24, 8], [72, 20], [30, 40], [74, 54], [26, 72], [70, 92]]
const DUGUM = [[0, 2], [1, 4], [2, 3], [3, 0], [4, 5], [5, 1], [0, 1], [2, 5], [1, 3]] // dağınık hâldeki gidip gelmeler
function useDar() {
  const [d, setD] = useState(() => matchMedia('(max-width: 820px)').matches)
  useEffect(() => { const m = matchMedia('(max-width: 820px)'), f = () => setD(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }, [])
  return d
}
function Akis() {
  const { t } = useSite(), T = t.tek.akis, [ref, v, ver] = useDonusum(), dar = useDar(), n = T.n.length
  const yer = T.n.map((_, i) => {
    const k = ara(v, .08 + i * .06, .62 + i * .06), [a, b] = (dar ? DAR : DAGINIK)[i], [x, y] = dar ? [50, 7 + i * 17.2] : [8.5 + i * (83 / (n - 1)), 50]
    return [a + (x - a) * k, b + (y - b) * k, k]
  })
  const egri = (i, j) => { const [a, b] = yer[i], [c, d] = yer[j]; return `M${a} ${b}Q${(a + c) / 2 + (d - b) * .28} ${(b + d) / 2 - (c - a) * .2} ${c} ${d}` }
  return (
    <article ref={ref} className="tk tk--akis" data-ton="koyu">
      <Metin T={T}><p><Git sayfa="corporate" className="bag">{T.git}</Git></p></Metin>
      <div className="akis">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {DUGUM.map(([i, j]) => <path key={`${i}${j}`} d={egri(i, j)} style={{ opacity: .55 * (1 - ara(v, .1, .6)) }} />)}
          {yer.slice(1).map((q, i) => <path key={i} className="duz" d={`M${yer[i][0]} ${yer[i][1]}L${q[0]} ${q[1]}`} style={{ opacity: ara(v, .6, .9) }} />)}
        </svg>
        <ol>{T.n.map(([a, b], i) => <li key={a} style={{ left: `${yer[i][0]}%`, top: `${yer[i][1]}%`, '--k': yer[i][2] }}><span className="akis__once" aria-hidden={yer[i][2] > .5}>{a}</span><span className="akis__sonra" aria-hidden={yer[i][2] <= .5}>{b}</span></li>)}</ol>
      </div>
      <Surgu v={v} ver={ver} a={T.a} b={T.b} />
      <p className="kunye tk__not">{T.not}</p>
    </article>
  )
}

/* ── Yaratıcı teknoloji: tasarım katmanları → dokunulan bir kart ── */
function Katmanlar() {
  const { t } = useSite(), T = t.tek.kat, [ref, v, ver] = useDonusum(), [bas, setBas] = useState(false)
  const { sahne: s, z, etiket } = katmanla(v, 4)
  const K = [
    <img src="/studio/mb-sade.webp" alt="" width="900" height="1219" loading="lazy" />,
    <i className="kt__cizgi" />,
    <div className="kt__yazi"><p>{T.kart[0]}</p><p>{T.kart[1]}</p></div>,
    <div className="kt__et"><button type="button" aria-pressed={bas} onClick={() => setBas(!bas)}>{bas ? T.basildi : T.dugme}</button></div>,
  ]
  return (
    <article ref={ref} className="tk tk--kat" data-ton="koyu">
      <div className="kt"><div className="kt__sahne" style={{ transform: `scale(${s.scale}) rotateX(${s.rotateX}deg) rotateZ(${s.rotateZ}deg)` }}>
        {K.map((e, i) => <div key={i} className={`kt__k kt__k--${i}`} style={{ transform: `translateZ(${z(i)}px)`, '--cer': etiket }}>{e}<span className="kt__ad" style={{ opacity: etiket }}>{T.l[i]}</span></div>)}
      </div></div>
      <Metin T={T}><Surgu v={v} ver={ver} a={T.a} b={T.b} /><p className="kunye">{T.not}</p></Metin>
    </article>
  )
}

export default function Teknoloji() {
  const { t } = useSite()
  return (
    <section id="technology" data-sahne="metraj" data-ton="acik">
      <header className="tk__bas"><h2 className="dev">{t.tek.baslik}</h2><p className="giris">{t.tek.giris}</p></header>
      <Anlam /><Veri /><Akis /><Katmanlar />
    </section>
  )
}
