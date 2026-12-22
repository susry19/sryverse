import { useEffect, useRef, useState } from 'react'
import { ara, kis, useSahne, hareketAz } from './kanca.js'
import { Bag, Bel, Git, Resim, useSite } from './Kabuk.jsx'
import { heykelKur } from './heykel.js'
import { donusumKur } from './donusum.js'
import { Hacim, MetrajTablo } from './Teknoloji.jsx'
import KATMAN_KODU from './katman.js?raw'
import TEZ from './tez.js'

const koy = (el, s) => { if (el) for (const k in s) el.style[k] = s[k] }

/* ── Heykel: ana sayfada kaydırmaya, Lab'de sürgüye bağlı ── */
export function Heykel({ kontrol, alt, oncelik }) {
  const tuval = useRef(null), img = useRef(null)
  useEffect(() => {
    const s = heykelKur(tuval.current, img.current, { durgun: hareketAz() })
    if (kontrol) kontrol.current = s
    return () => { s.birak(); if (kontrol) kontrol.current = null }
  }, [])
  return (
    <div className="heykel">
      <img ref={img} className="heykel__img" src="/studio/heykel.webp" srcSet="/studio/heykel-m.webp 760w, /studio/heykel.webp 1300w" sizes="(max-width: 820px) 86vw, 72vh" width="1300" height="2140" alt={alt} fetchpriority={oncelik ? 'high' : undefined} />
      <canvas ref={tuval} aria-hidden="true" />
    </div>
  )
}

/* ── Açılış ── İlk ekranda ne yaptığımız ve iki yol; kaydırdıkça heykel hesaba dönüşür. */
/* .1–.39: yüz ve el hep mermer kalır, dönüşüm omuzdan yüze kadar ilerler. */
export function Acilis() {
  const { t } = useSite(), h = t.hero, s = useRef(null)
  const ref = useSahne((p) => s.current?.ilerle(.1 + ara(p, 0, .95) * .29), { acik: !hareketAz() })
  return (
    <section ref={ref} className="soru" data-ton="koyu" data-sahne="soru">
      <div className="sabit">
        <Heykel kontrol={s} alt={h.alt} oncelik />
        <div className="soru__yazi">
          <h1>{h.h[0]}<br />{h.h[1]}</h1>
          <p className="soru__p">{h.p}</p>
          <p className="eylem"><Git hash="#products" className="dugme">{h.urun}</Git><Git hash="#technology" className="dugme dugme--cerceve">{h.tek}</Git></p>
        </div>
        <p className="kunye soru__kunye">{h.kunye}</p>
      </div>
    </section>
  )
}

/* ── 2. Felsefe ── */
export function Felsefe() {
  const { t } = useSite(), F = t.felsefe, tuval = useRef(null), kat = useRef([]), yazi = useRef([]), s = useRef(null)
  const ref = useSahne((p) => {
    s.current?.ilerle(p)
    const a = [1 - ara(p, .26, .33), ara(p, .33, .4) * (1 - ara(p, .6, .67)), ara(p, .67, .74)]
    yazi.current.forEach((e, i) => koy(e, { opacity: a[i], transform: `translateY(${(1 - a[i]) * (p < [0, .5, 1][i] ? 24 : -24)}px)`, visibility: a[i] < .01 ? 'hidden' : 'visible' }))
  }, { acik: !hareketAz() })
  useEffect(() => {
    if (hareketAz()) return
    s.current = donusumKur(tuval.current, kat.current); s.current.ilerle(0)
    return () => s.current.birak()
  }, [])
  const g = [['/studio/yaprak.webp', 1300, 1023], ['/studio/plan.webp', 1300, 761], ['/screens/portfolio-grid.webp', 1600, 1000]]
  return (
    <section id="felsefe" className="fel" data-ton="acik" data-sahne="felsefe">
      <div ref={ref} className="fel__pin">
        <div className="sabit fel__ic">
          <h2 className="ufak-baslik">{F.baslik}</h2>
          <div className="fel__sahne">
            {g.map(([src, w, h], i) => <figure key={src} ref={e => { kat.current[i] = e }}><img src={src} width={w} height={h} alt={F.adim[i].k} loading="lazy" /></figure>)}
            <canvas ref={tuval} aria-hidden="true" />
          </div>
          <div className="fel__yazi">{F.adim.map((a, i) => <div key={i} ref={e => { yazi.current[i] = e }}><h3 className="orta">{a.h}</h3><p>{a.p}</p><p className="kunye">{a.k}</p></div>)}</div>
        </div>
      </div>
      <Bel as="p" className="fel__beyan buyuk">{F.beyan}</Bel>
    </section>
  )
}

/* ── Metraj sayfasının sahnesi ── */
export function Metraj() {
  const { t } = useSite(), M = t.metraj, [p, setP] = useState(hareketAz() ? 1 : 0)
  const ref = useSahne((x, el) => { setP(Math.round(x * 200) / 200); el.style.setProperty('--plan', .7 - ara(x, .1, .5) * .52) }, { acik: !hareketAz() })
  const n = p < .3 ? 0 : p < .75 ? 1 : 2
  return (
    <section id="metraj" className="mj" data-ton="acik" data-sahne="metraj">
      <div ref={ref} className="mj__pin"><div className="sabit mj__ic">
        <img className="mj__zemin" src="/studio/quarenghi.webp" alt="" width="1400" height="996" />
        <div className="mj__soz"><p className="durum">{M.durum}</p><h1 className="buyuk">{M.soz}</h1><p className="urun-adi">{M.ad}</p>
          <ol className="mj__adim">{M.adim.map((a, i) => <li key={a} className={i === n ? 'on' : ''}>{a}</li>)}</ol></div>
        <Hacim a={ara(p, .1, .8)} alt={M.alt} />
        <MetrajTablo />
      </div></div>
      <div className="mj__metin"><Bel><p className="giris">{M.p}</p><p className="eylem"><Git sayfa="metraj" hash="#contact" konu={4} className="dugme">{M.haber}</Git></p></Bel></div>
    </section>
  )
}

/* ── 4. Süreç: tek bir kart, altı hâl ── */
const KOD = KATMAN_KODU.split('\n').slice(2, 14).join('\n')
export function Surec() {
  const { t } = useSite(), S = t.surec, kat = useRef([]), mad = useRef([])
  const ref = useSahne((p) => {
    const x = p * 6.2 - .1, n = Math.min(5, Math.max(0, Math.floor(x)))
    // kâğıt hep oradadır; üzerindeki katmanlar birbirine evrilir
    const o = [1 - ara(x, .85, 1.1), ara(x, 1, 1.3) * (1 - ara(x, 1.85, 2.1)), ara(x, 2, 2.3) * (1 - ara(x, 2.85, 3.1)), ara(x, 3, 3.1) * (1 - ara(x, 5, 5.35)) * (1 - .84 * ara(x, 3.9, 4.2)), ara(x, 4, 4.3) * (1 - ara(x, 4.9, 5.1)), ara(x, 5, 5.4)]
    kat.current.forEach((e, i) => koy(e, { opacity: o[i], visibility: o[i] < .01 ? 'hidden' : 'visible' }))
    koy(kat.current[3], { clipPath: `inset(0 0 ${(1 - ara(x, 3, 3.85)) * 100}% 0)` })
    mad.current.forEach((e, i) => { e?.classList.toggle('on', i === n); e?.classList.toggle('gecti', i < n) })
  }, { acik: !hareketAz() })
  return (
    <section id="process" className="sr" data-ton="koyu" data-sahne="surec">
      <div ref={ref} className="sr__pin"><div className="sabit sr__ic">
        <div className="sr__bas"><h2 className="buyuk">{S.baslik}</h2><p>{S.giris}</p></div>
        <div className="sr__kagit" aria-hidden="true">
          <img src="/studio/mb-sade.webp" alt="" width="900" height="1219" loading="lazy" />
          <div ref={e => { kat.current[0] = e }} className="sr-soru"><p>{S.soru}</p></div>
          <div ref={e => { kat.current[1] = e }} className="sr-not">{S.not.map(n => <p key={n}>{n}</p>)}</div>
          <div ref={e => { kat.current[2] = e }} className="sr-renk">{['#652b35', '#431b24', '#b49a69', '#f3e7d2'].map((r, i) => <p key={r}><i style={{ background: r }} />{S.renk[i]}<span>{r}</span></p>)}</div>
          <div ref={e => { kat.current[3] = e }} className="sr-cizgi" />
          <pre ref={e => { kat.current[4] = e }} className="sr-kod"><code>{KOD}</code></pre>
          <div ref={e => { kat.current[5] = e }} className="sr-son"><i className="kt__cizgi" /><div className="kt__yazi"><p>{S.kart[0]}</p><p>{S.kart[1]}</p></div></div>
        </div>
        <ol className="sr__liste">{S.a.map(([a, b], i) => <li key={a} ref={e => { mad.current[i] = e }}><h3>{a}</h3><p>{b}</p></li>)}</ol>
      </div></div>
      <p className="sr__kurumsal"><Git sayfa="corporate" className="bag">{S.kurumsal}</Git></p>
    </section>
  )
}

/* ── 5. Manifesto ── */
export function Manifesto({ tek }) {
  const { t } = useSite(), M = t.manifesto
  const ref = useSahne((p, el) => {
    el.style.setProperty('--kay', `${(p - .5) * -14}%`)
    const vh = innerHeight; el.querySelectorAll('li').forEach(l => { const r = l.getBoundingClientRect(); l.style.setProperty('--dol', `${kis((vh * .86 - r.top) / (vh * .42)) * 100}%`) })
  }, { gecis: true, acik: !hareketAz() })
  const B = tek ? 'h1' : 'h2'
  return (
    <section ref={ref} id="manifesto" className="mf" data-ton="acik" data-sahne="manifesto">
      <figure className="mf__res"><Resim src="/studio/leonardo.webp" w={1000} h={1286} alt={M.alt} /></figure>
      <B className="ufak-baslik">{M.baslik}</B>
      <ul>{M.m.map(m => <li key={m}><span>{m}</span></li>)}</ul>
      <p className="kunye">{M.kunye}</p>
    </section>
  )
}

/* ── Eserler: sitede geçen bütün müze parçaları, künyeleriyle ── */
const ESER = [['yaprak', 1300, 1023, 'f0'], ['quarenghi', 1400, 996, 'f1'], ['portre-547860', 480, 774], ['portre-547951', 480, 774], ['roma', 1400, 1033, 'roma'], ['portre-437869', 480, 774], ['portre-547856', 480, 774], ['sutunlar', 1200, 966, 'sutun'], ['portre-267426', 480, 774], ['portre-437397', 480, 774], ['portre-435802', 480, 774], ['portre-547768', 480, 774], ['rodin-el', 1500, 1112, 'el']]
const KUNYE = {
  tr: { roma: 'Giovanni Domenico de Rossi, Roma planı, 1645', sutun: 'Félix Bonfils, Parthenon, 1870’ler', el: 'Auguste Rodin, El etüdü, yaklaşık 1895', yuz: ['Kırmızılı genç kadın, MS 90–120', 'Eutyches adlı çocuk, MS 100–150', 'Juan de Pareja, Velázquez, 1650', 'İnce yüzlü, sakallı adam, MS 160–180', 'Julia Jackson, Julia Margaret Cameron, 1867', 'Otoportre, Rembrandt, 1660', 'Genç bir adam, Bronzino, 1530’lar', 'Genç bir adam, MS 190–210'] },
  en: { roma: 'Giovanni Domenico de Rossi, Plan of Rome, 1645', sutun: 'Félix Bonfils, The Parthenon, 1870s', el: 'Auguste Rodin, Study of a hand, ca. 1895', yuz: ['Young woman in red, AD 90–120', 'The Boy Eutyches, AD 100–150', 'Juan de Pareja, Velázquez, 1650', 'Thin-faced, bearded man, AD 160–180', 'Julia Jackson, Julia Margaret Cameron, 1867', 'Self-portrait, Rembrandt, 1660', 'Portrait of a young man, Bronzino, 1530s', 'Portrait of a young man, AD 190–210'] },
}
export function Eserler() {
  const { t, dil } = useSite(), E = t.eser, K = KUNYE[dil]; let y = 0
  const ad = (k) => !k ? K.yuz[y++] : k[0] === 'f' ? t.felsefe.adim[+k[1]].k : K[k]
  return (
    <section className="es" data-ton="acik">
      <header><h2 className="buyuk">{E.baslik}</h2><p className="giris">{E.p}</p></header>
      <div className="ray" tabIndex={0} role="region" aria-label={E.rayAd}>{ESER.map(([f, w, h, k]) => { const a = ad(k); return <figure key={f}><Resim src={`/studio/${f}.webp`} w={w} h={h} alt="" /><figcaption>{a}</figcaption></figure> })}</div>
      <p className="kunye">{t.alt.sanat}</p>
    </section>
  )
}

/* ── Ana sayfa: araştırma, düşünce, lab, stüdyo ── */
export function ArastirmaKapi() {
  const { t, dil } = useSite(), A = t.aras, Z = TEZ[dil]
  return (
    <section id="research" className="ak" data-ton="acik" data-sahne="studio">
      <Bel className="tez"><p>{Z.kunye[3][1]}</p><p>{Z.kunye[2][1]}<br />{Z.tur}</p><p className="tez__ad">{Z.ad}</p><p>{Z.kunye[0][1]}</p><p>{Z.kunye[1][0]}: {Z.kunye[1][1]}<br />{Z.kunye[4][1].split(',')[0]}</p></Bel>
      <div className="ak__metin"><h2 className="ufak-baslik">{A.baslik}</h2><h3 className="buyuk">{A.h}</h3><p className="giris">{A.p}</p>
        <figure className="ak__formul"><p className="tekn"><span>P = S·w + K·(1 − w)</span><span>w = {dil === 'tr' ? '0,85' : '0.85'}{'  '}S {'>'} 70</span><span>w = {dil === 'tr' ? '0,55' : '0.55'}{'  '}S ≤ 70</span></p><figcaption className="kunye">{A.formul}</figcaption></figure>
        <p className="eylem"><Git sayfa="research" className="dugme">{A.git}</Git></p></div>
    </section>
  )
}
export function Dusunce() {
  const { t } = useSite(), D = t.dusunce
  return (
    <section id="philosophy" className="du" data-ton="acik" data-sahne="felsefe">
      <figure><Resim src="/studio/ag-leonardo.webp" w={1100} h={1415} alt={D.alt} /></figure>
      <div><h2 className="buyuk">{D.q1} <span>{D.q2}</span></h2><p className="giris">{D.p}</p><p className="eylem"><Git sayfa="vision" className="bag">{D.git}</Git></p><p className="kunye">{D.kunye}</p></div>
    </section>
  )
}
export function LabKapi() {
  const { t } = useSite(), L = t.lab
  return (
    <section id="lab" className="lk" data-ton="koyu" data-sahne="lab">
      <header><h2 className="buyuk">{L.baslik}</h2><p className="giris">{L.giris}</p><Git sayfa="lab" className="dugme">{L.git}</Git></header>
      <div className="lk__g">{L.g.map(g => <div key={g.b}><h3 className="durum">{g.b}</h3><ul>{g.i.map(x => <li key={x.t}><strong>{x.t}</strong><span>{x.s}</span></li>)}</ul></div>)}</div>
    </section>
  )
}
export function StudyoBilgi() {
  const { t } = useSite(), S = t.studyo
  return (
    <section id="studio" className="sb" data-ton="acik" data-sahne="studio">
      <h2 className="ufak-baslik">{S.baslik}</h2>
      <h3 className="buyuk">{S.h}</h3>
      <div><p className="giris">{S.p}</p><p>{S.k}</p><p className="eylem">{S.l.map(([a, s]) => <Git key={s} sayfa={s} className="bag">{a}</Git>)}</p></div>
    </section>
  )
}
