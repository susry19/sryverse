import { useEffect, useId, useRef, useState } from 'react'
import { ara, hareketAz, useSahne } from './kanca.js'
import { Bag, Bel, Git, Resim, useSite } from './Kabuk.jsx'
import { Heykel } from './Sahneler.jsx'
import { Surgu, useDonusum } from './Teknoloji.jsx'
import { cizgiKur } from './cizgi.js'
import { Mimari, Olcek } from './Cizim.jsx'
import V from './vektor.json'

/* Ana sayfa tek bir düşünce zinciridir: merak → araştırma → mühendislik → tasarım → ürün.
   Çizgilerin yerleri [data-yer] kutularıdır; sıraları cizgi.js'teki hâllerle aynıdır.
   Bkz. docs/STORYBOARD.md
   [data-yer] ve [data-satir] kutularının yeri geçişlerin zamanlamasını belirler: süsleme eklerken bu kutuları itmeyin. */

const Halka = ({ T, id, ton, ters, sahne, children, belge }) => (
  <section id={id} className={`hk${ters ? ' hk--ters' : ''}`} data-ton={ton} data-sahne={sahne}>
    <Bel className="hk__metin"><h2 className="hk__ad">{T.ad}</h2><p className="hk__oz">{T.oz}</p><p>{T.p}</p>
      <p className="hk__alan" data-yer-yazi={T.alan}><span>{T.alan}</span></p><p><Git sayfa={T.git[1]} className="bag">{T.git[0]}</Git></p>{belge}</Bel>
    {children}
  </section>
)

function Acilis() {
  const { t } = useSite(), h = t.hero, s = useRef(null)
  const ref = useSahne((p) => s.current?.ilerle(.2 + ara(p, .5, 1) * .19), { gecis: true, acik: !hareketAz() })
  return (
    <section ref={ref} className="soru" data-ton="koyu" data-sahne="soru">
      <div className="soru__olcek" aria-hidden="true"><Olcek /></div>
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

/* Araştırma kaydı: arşivdeki belge fişi. Akışı itmez (mutlak konumda), bu yüzden dalga sahnesinin zamanı değişmez. */
function Belge() {
  const { t } = useSite(), V = t.arasSayfa.vaka, B = t.zincir.aras.belge
  return (
    <Git sayfa="research" hash="#skillmatch" className="belge">
      <Mimari adlar={V.kat.map(k => k[0])} />
      <span className="belge__y"><span className="belge__d">{V.d}</span><strong>{V.ad}</strong><span className="belge__k">{B.yontem}</span><span className="belge__g">{B.git}</span></span>
    </Git>)
}

/* Sergi dizini. Sağdaki nesne yalnızca üzerine gelme ve klavye odağıyla değişir; kaydırmaya bağlı değildir.
   Dokunmatik ve dar ekranda her satır kendi küçük nesnesini taşır. */
function Urunler({ sec }) {
  const { t } = useSite(), U = t.urunler, L = Object.entries(U.l), [on, setOn] = useState(0), ac = (i) => { setOn(i); sec(i) }
  return (
    <section id="products" className="di" data-ton="koyu" data-sahne="skillmatch">
      <Bel className="di__bas"><h2 className="hk__ad">{U.ad}</h2><p className="hk__oz">{U.oz}</p></Bel>
      <div className="di__alan">
        <ul data-yer="urun" onMouseLeave={() => sec(-1)}>
          {L.map(([k, u], i) => (
            <li key={k} id={k} data-satir data-on={on === i || undefined} onMouseEnter={() => ac(i)} onFocus={() => ac(i)} onBlur={() => sec(-1)}>
              <Bag href={u.b[0][1]}><Resim className="di__kucuk" src={`/studio/nesne-${k}-m.webp`} w={320} h={320} /><strong>{u.ad}</strong><span className="di__p">{u.kisa}{u.durum && <em>{u.durum}</em>}</span><span className="di__git" aria-hidden="true">{U.git}</span></Bag>
            </li>))}
        </ul>
        <div className="di__sahne" aria-hidden="true">
          <Olcek />
          {L.map(([k, u], i) => <figure key={k} data-on={on === i || undefined}><Resim src={`/studio/nesne-${k}.webp`} w={1200} h={1200} /><figcaption>{u.nesne}</figcaption></figure>)}
        </div>
      </div>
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
        <Halka id="philosophy" T={Z.merak} ton="koyu" sahne="felsefe"><div className="hk__sahne"><div className="hk__kutu iz" data-yer="iz" role="img" aria-label={Z.merak.alt}><img className="iz__tas" src="/studio/heykel-m.webp" srcSet="/studio/heykel-m.webp 760w, /studio/heykel.webp 1300w" sizes="(max-width: 820px) 64vw, 34vw" width="1300" height="2140" alt="" loading="lazy" /><Olcek /></div><p className="kunye">{Z.merak.not}</p></div></Halka>
        <Halka id="research" T={Z.aras} ton="koyu" ters sahne="studio" belge={<Belge />}><div className="hk__sahne"><ul className="hk__kutu dl" data-yer="dalga">{[...V.gerek, ...V.cv].map(g => <li key={g} lang="en">{g}</li>)}</ul><p className="kunye">{Z.aras.not}</p></div><Git sayfa="research" hash="#skillmatch" className="belge-kisa"><span>{t.arasSayfa.vaka.d}</span><span>{Z.aras.belge.git}</span></Git></Halka>
        <Halka id="technology" T={Z.muh} ton="acik" sahne="metraj"><Ag kipVer={d => c.current?.kip(d)} /></Halka>
        <Halka id="lab" T={Z.tas} ton="acik" ters sahne="lab"><Ekran /></Halka>
        <Urunler sec={n => c.current?.urun(n)} />
      </div>
      <section id="studio" className="sb" data-ton="acik" data-sahne="studio">
        <h2>{S.h}</h2>
        <figure className="sb__masa"><Resim src="/studio/masa.webp" srcSet="/studio/masa-m.webp 900w, /studio/masa.webp 1700w" sizes="(max-width: 820px) 100vw, 62vw" w={1700} h={1224} alt={S.alt} /></figure>
        <div><p className="giris">{S.p}</p><p className="eylem">{S.l.map(([a, s]) => <Git key={s} sayfa={s} className="bag">{a}</Git>)}</p></div>
      </section>
    </>
  )
}
