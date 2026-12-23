import { useEffect, useId, useRef, useState } from 'react'
import { ara, hareketAz, useSahne } from './kanca.js'
import { Bag, Bel, Git, Resim, useSite } from './Kabuk.jsx'
import { Heykel } from './Sahneler.jsx'
import { Surgu, useDonusum } from './Teknoloji.jsx'
import { cizgiKur } from './cizgi.js'
import V from './vektor.json'

/* Ana sayfa tek bir düşünce zinciridir: merak → araştırma → mühendislik → tasarım → ürün.
   Çizgilerin yerleri [data-yer] kutularıdır; sıraları cizgi.js'teki hâllerle aynıdır.
   Bkz. docs/STORYBOARD.md */

const Halka = ({ T, id, ton, ters, sahne, children, ek }) => (
  <section id={id} className={`hk${ters ? ' hk--ters' : ''}`} data-ton={ton} data-sahne={sahne}>
    <Bel className="hk__metin"><h2 className="hk__ad">{T.ad}</h2><p className="hk__oz">{T.oz}</p><p>{T.p}</p>{ek}
      <p className="hk__alan">{T.alan}</p><p><Git sayfa={T.git[1]} className="bag">{T.git[0]}</Git></p></Bel>
    {children}
  </section>
)

function Acilis() {
  const { t } = useSite(), h = t.hero, s = useRef(null)
  const ref = useSahne((p) => s.current?.ilerle(.2 + ara(p, .5, 1) * .19), { gecis: true, acik: !hareketAz() })
  return (
    <section ref={ref} className="soru" data-ton="koyu" data-sahne="soru">
      <Heykel kontrol={s} alt={h.alt} oncelik yer />
      <div className="soru__yazi">
        <p className="soru__tur">{h.tur}</p>
        <h1>{h.h}</h1>
        <p className="soru__p">{h.p}</p>
        <p className="eylem"><Git hash="#philosophy" className="dugme">{h.yak}</Git><Git hash="#products" className="dugme dugme--cerceve">{h.urun}</Git></p>
      </div>
      <p className="soru__motto">{h.motto}</p>
    </section>
  )
}

function Ag({ kipVer }) {
  const { t, dil } = useSite(), T = t.zincir.muh, ad = useId(), [anl, setAnl] = useState(true)
  const say = (x) => x.toLocaleString(dil === 'tr' ? 'tr-TR' : 'en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  const esi = V.cos.map(s => s.indexOf(Math.max(...s))), sec = (d) => { setAnl(d); kipVer(d) }
  return (
    <div className="hk__sahne">
      <div className="hk__kutu ag" data-yer="ag">
        <ul>{V.gerek.map(g => <li key={g} lang="en">{g}</li>)}</ul>
        <ul>{V.cv.map((g, j) => <li key={g}><span lang="en">{g}</span><output>{anl ? say(V.cos[esi.indexOf(j)][j]) : '0'}</output></li>)}</ul>
      </div>
      <div className="ag__alt">
        <fieldset className="kip"><legend className="gizli-yazi">{T.kip}</legend>{[[T.kel, false], [T.anl, true]].map(([a, d]) => <label key={a}><input type="radio" name={ad} checked={anl === d} onChange={() => sec(d)} /><span>{a}</span></label>)}</fieldset>
        <p role="status">{anl ? T.anlSon : T.kelSon}</p>
      </div>
      <p className="kunye">{T.not}</p>
    </div>
  )
}

function Ekran() {
  const { t } = useSite(), T = t.zincir.tas, [ref, v, ver] = useDonusum(1, .4, .58)
  return (
    <div ref={ref} className="hk__sahne">
      <div className="hk__kutu ek" data-yer="ekran"><img src="/studio/sm-neden.webp" width="555" height="468" alt={T.alt} loading="lazy" style={{ clipPath: `inset(0 ${(1 - v) * 100}% 0 0)` }} /><i style={{ left: `${v * 100}%`, opacity: v > .01 && v < .99 ? 1 : 0 }} /></div>
      <Surgu v={v} ver={ver} a={T.a} b={T.b} /><p className="kunye">{T.not}</p>
    </div>
  )
}

function Urunler({ sec }) {
  const { t } = useSite(), U = t.urunler
  return (
    <section id="products" className="di" data-ton="koyu" data-sahne="skillmatch">
      <Bel className="di__bas"><h2 className="hk__ad">{U.ad}</h2><p className="hk__oz">{U.oz}</p></Bel>
      <ul data-yer="urun" onMouseLeave={() => sec(-1)}>
        {Object.entries(U.l).map(([k, u], i) => (
          <li key={k} id={k} data-satir onMouseEnter={() => sec(i)} onFocus={() => sec(i)} onBlur={() => sec(-1)}>
            <Bag href={u.b[0][1]}><strong>{u.ad}</strong><span className="di__p">{u.kisa}{u.durum && <em>{u.durum}</em>}</span><span className="di__git" aria-hidden="true">{U.git}</span></Bag>
          </li>))}
      </ul>
    </section>
  )
}

export default function Ana() {
  const { t } = useSite(), Z = t.zincir, S = t.studyo, kap = useRef(null), tuval = useRef(null), c = useRef(null)
  useEffect(() => { c.current = cizgiKur(tuval.current, kap.current, { sakin: hareketAz() }); return () => c.current.birak() }, [])
  return (
    <>
      <div ref={kap} className="zn">
        <div className="zn__tuval" aria-hidden="true"><canvas ref={tuval} /></div>
        <Acilis />
        <Halka id="philosophy" T={Z.merak} ton="koyu" sahne="felsefe"><div className="hk__sahne"><div className="hk__kutu iz" data-yer="iz" role="img" aria-label={Z.merak.alt} /><p className="kunye">{Z.merak.not}</p></div></Halka>
        <Halka id="research" T={Z.aras} ton="koyu" ters sahne="studio"><div className="hk__sahne"><ul className="hk__kutu dl" data-yer="dalga">{[...V.gerek, ...V.cv].map(g => <li key={g} lang="en">{g}</li>)}</ul><p className="kunye">{Z.aras.not}</p></div></Halka>
        <Halka id="technology" T={Z.muh} ton="acik" sahne="metraj"><Ag kipVer={d => c.current?.kip(d)} /></Halka>
        <Halka id="lab" T={Z.tas} ton="acik" ters sahne="lab"><Ekran /></Halka>
        <Urunler sec={n => c.current?.urun(n)} />
      </div>
      <section id="studio" className="sb" data-ton="acik" data-sahne="studio">
        <h2 className="buyuk">{S.h}</h2>
        <div><p className="giris">{S.p}</p><p className="eylem">{S.l.map(([a, s]) => <Git key={s} sayfa={s} className="bag">{a}</Git>)}</p></div>
      </section>
    </>
  )
}
