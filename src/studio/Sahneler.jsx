import { Fragment, useEffect, useRef, useState } from 'react'
import { ara, kis, useSahne, hareketAz } from './kanca.js'
import { Bag, Bel, Dis, Git, Resim, useSite } from './Kabuk.jsx'
import { heykelKur } from './heykel.js'
import { donusumKur } from './donusum.js'
import { zarfiAc } from './zarf.js'
import ZARF_KODU from './zarf.js?raw'
import { KURUCU } from './kurucu.js'
import { MEMORY_URL } from './baglantilar.js'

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

/* ── 1. Soru ── */
export function Soru() {
  const { t } = useSite(), h = t.hero, s = useRef(null), kel = useRef([])
  const ref = useSahne((p, el) => {
    s.current?.ilerle(ara(p, .08, .92) * .92)
    el.style.setProperty('--soluk', 1 - ara(p, .12, .34) * .5)
    el.style.setProperty('--giris', 1 - ara(p, .02, .18))
    const k = kel.current.filter(Boolean); k.forEach((w, i) => { const a = ara(p, .22 + i / k.length * .34, .36 + i / k.length * .34); koy(w, { opacity: a, transform: `translateY(${(1 - a) * .5}em)` }) })
  }, { acik: !hareketAz() })
  useEffect(() => { if (hareketAz()) { const z = setInterval(() => s.current?.ilerle(0), 200); return () => clearInterval(z) } }, [])
  return (
    <section ref={ref} className="soru" data-ton="koyu" data-sahne="soru">
      <div className="sabit">
        <Heykel kontrol={s} alt={h.alt} oncelik />
        <div className="soru__yazi">
          <h1 className="dev">{h.q1}</h1>
          <p className="dev soru__iki">{h.q2.split(' ').map((w, i) => <Fragment key={i}><span ref={e => { kel.current[i] = e }}>{w}</span>{' '}</Fragment>)}</p>
        </div>
        <div className="soru__alt"><p><strong>{h.soz}</strong><br />{h.kim}</p><p className="kunye">{h.kunye}</p></div>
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
    <section id="philosophy" className="fel" data-ton="acik" data-sahne="felsefe">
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

/* ── 3. İş ── */
const GORSEL = ['/studio/portre-547951.webp', '/villa/altinkale-640.webp', '/studio/kit-burgundy-heirloom.webp', '/studio/plan.webp']
export function IsGiris() {
  const { t } = useSite(), [i, setI] = useState(0)
  return (
    <section id="work" className="is" data-ton="koyu" data-sahne="skillmatch">
      <div className="is__bas"><h2 className="buyuk">{t.is.baslik}</h2><p>{t.is.giris}</p></div>
      <ol className="is__liste">{t.is.liste.map(([a, b, h], n) => <li key={a}><Git hash={h} onMouseEnter={() => setI(n)} onFocus={() => setI(n)}><span className="is__ad">{a}</span><span>{b}</span></Git></li>)}</ol>
      <div className="is__pencere" aria-hidden="true">{GORSEL.map((g, n) => <img key={g} src={g} alt="" loading="lazy" className={n === i ? 'on' : ''} />)}</div>
    </section>
  )
}
const Eylem = ({ U, detayAd, appAd }) => {
  const { t } = useSite(), dis = U.detay.startsWith('http')
  return <p className="eylem"><Bag href={U.detay} className="dugme">{detayAd || t.is.detay}{!dis && U.detay !== '/skillmatch' && t.is.trSayfa}</Bag><Dis href={U.app} className="bag">{appAd || t.is.uygulama}</Dis></p>
}

const YUZ = ['547860', '547951', '437869', '547856', '267426', '437397', '435802', '547768']
export function Skill() {
  const { t } = useSite(), S = t.skill, serit = useRef(null), cizgi = useRef(null)
  const ref = useSahne((p) => {
    const e = serit.current; if (!e) return
    koy(e, { transform: `translate3d(${-ara(p, 0, 1) * Math.max(0, e.scrollWidth - innerWidth)}px,0,0)` })
    koy(cizgi.current, { transform: `scaleX(${kis(p * 1.1)})` })
  }, { acik: !hareketAz() })
  return (
    <section id="skillmatch" className="sm" data-ton="koyu" data-sahne="skillmatch">
      <div ref={ref} className="sm__pin"><div className="sabit">
        <div ref={serit} className="sm__serit">
          {YUZ.map((y, i) => <figure key={y}><Resim src={`/studio/portre-${y}.webp`} w={480} h={774} alt={S.kisi[i]} /></figure>)}
          <i ref={cizgi} className="sm__cizgi" aria-hidden="true" />
        </div>
        <div className="sm__soz"><h3 className="buyuk">{S.soz}</h3><p className="urun-adi">{S.ad}</p></div>
      </div></div>
      <div className="sm__detay">
        <Bel className="sm__metin"><p className="giris">{S.p}</p><Eylem U={S} /></Bel>
        <Bel as="figure" className="sm__neden ekran"><Resim src="/studio/sm-neden.webp" w={555} h={468} alt={S.e1} /></Bel>
        <Bel as="figure" className="sm__mulakat ekran"><Resim src="/studio/sm-mulakat.webp" w={1500} h={928} alt={S.e2} /></Bel>
        <dl className="sm__ozet">{S.m.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        <p className="kunye sm__not">{S.not} {S.portre}</p>
      </div>
    </section>
  )
}

export function Estate() {
  const { t } = useSite(), E = t.estate, kemer = useRef(null), ic = useRef(null), ray = useRef(null)
  const ref = useSahne((p, el) => {
    const k = ara(p, .04, .72), dar = innerWidth < 820, y = (1 - k) * (dar ? 17 : 36), u = (1 - k) * (dar ? 26 : 16), r = (1 - k) * 50
    koy(kemer.current, { clipPath: `inset(${u}% ${y}% 0% ${y}% round ${r}vw ${r}vw 0 0)` })
    koy(ic.current, { transform: `scale(${1.22 - k * .2})` })
    el.style.setProperty('--acil', ara(p, .5, .78))
  }, { acik: !hareketAz() })
  const git = (y) => { const r = ray.current; r.scrollBy({ left: y * r.clientWidth * .7, behavior: hareketAz() ? 'auto' : 'smooth' }) }
  return (
    <section id="estatematch" className="em2" data-ton="acik" data-sahne="estatematch">
      <div ref={ref} className="em2__pin"><div className="sabit">
        <p className="em2__on buyuk" aria-hidden="true">{E.soz}</p>
        <div ref={kemer} className="em2__kemer"><img ref={ic} src="/villa/altinkale-1440.webp" srcSet="/villa/altinkale-960.webp 960w, /villa/altinkale-1586.webp 1586w" sizes="100vw" width="1586" height="992" alt={E.alt} loading="lazy" /></div>
        <div className="em2__soz"><h3 className="buyuk">{E.soz}</h3><p className="urun-adi">{E.ad}</p></div>
      </div></div>
      <div className="em2__metin"><Bel><p className="giris">{E.p}</p><Eylem U={E} /></Bel>
        <div className="oklar"><button type="button" onClick={() => git(-1)} aria-label={E.geri}>←</button><button type="button" onClick={() => git(1)} aria-label={E.ileri}>→</button></div></div>
      <div ref={ray} className="ray" tabIndex={0} role="region" aria-label={E.rayAd}>
        {E.ray.map(([src, w, h, a, b, alt]) => <figure key={src} className={src.includes('/screens/') && !src.includes('property') ? 'ray--ekran' : ''}><Resim src={src} w={w} h={h} alt={alt} /><figcaption><strong>{a}</strong>{b}</figcaption></figure>)}
      </div>
      <p className="kunye em2__not">{E.not}</p>
    </section>
  )
}

export function Anilar() {
  const { t } = useSite(), M = t.anilar, r = useRef({})
  const al = (k) => (e) => { r.current[k] = e }
  const ref = useSahne((p, el) => {
    const z = zarfiAc(p), d = r.current
    koy(d.muhur, { opacity: z.muhur.opacity, transform: `translate(-50%,-50%) scale(${z.muhur.scale})` })
    koy(d.kapak, { transform: `rotateX(${z.kapak.rotateX}deg)`, visibility: z.kapak.rotateX > 89 ? 'hidden' : 'visible' })
    koy(d.astar, { transform: `rotateX(${z.astar.rotateX}deg)`, visibility: z.astar.rotateX > 89 ? 'hidden' : 'visible' })
    koy(d.kart, { transform: `translate(-50%, ${z.kart.y}%) scale(${z.kart.scale})`, zIndex: z.onde ? 6 : 2 })
    el.style.setProperty('--kart', ara(p, .7, .86))
  }, { acik: !hareketAz() })
  return (
    <section id="memories" className="an" data-ton="koyu" data-sahne="memories">
      <div ref={ref} className="an__pin"><div className="sabit">
        <div className="an__soz"><h3 className="buyuk">{M.soz}</h3><p className="urun-adi">{M.ad}</p></div>
        <div className="zarf">
          <img ref={al('astar')} className="zarf__astar" src="/studio/mb-zarf-astar.webp" alt="" width="900" height="402" loading="lazy" />
          <div className="zarf__arka" />
          <div ref={al('kart')} className="zarf__kart"><Kart /></div>
          <img className="zarf__on" src="/studio/mb-zarf-on.webp" alt="" width="900" height="600" loading="lazy" />
          <img ref={al('kapak')} className="zarf__kapak" src="/studio/mb-zarf-kapak.webp" alt="" width="900" height="402" loading="lazy" />
          <img ref={al('muhur')} className="zarf__muhur" src="/studio/mb-muhur.webp" alt="" width="320" height="320" loading="lazy" />
        </div>
      </div></div>
      <div className="an__metin"><Bel><p className="giris">{M.p}</p><Eylem U={M} detayAd={M.detayAd} appAd={M.appAd} /></Bel></div>
      <div className="an__uc">
        <Bel as="article" className="an__canli"><figure className="telefon"><Resim src="/studio/mb-canli.webp" w={640} h={1385} alt={M.alt.canli} /></figure><Uc d={M.d[0]} /></Bel>
        <Bel as="article" className="an__foto"><figure><Kart alt={M.alt.foto} /></figure><Uc d={M.d[1]} /></Bel>
        <Bel as="article" className="an__defter"><figure><Resim src="/studio/mb-acik-defter.webp" w={1500} h={1000} alt={M.alt.defter} /></figure><Uc d={M.d[2]} /></Bel>
      </div>
      <h4 className="orta an__kitb">{M.kitBaslik}</h4>
      <div className="ray ray--kit" tabIndex={0} role="region" aria-label={M.kitBaslik}>{M.kit.map(([k, a, b]) => <figure key={k}><Resim src={`/studio/kit-${k}.webp`} w={760} h={1140} alt="" /><figcaption><strong>{a}</strong>{b}</figcaption></figure>)}</div>
      <p className="kunye an__not">{M.not}</p>
    </section>
  )
}
const Uc = ({ d }) => <div><h4 className="orta">{d[0]}</h4><p>{d[1]}</p><Dis href={d[3]} className="bag">{d[2]}</Dis></div>
function Kart({ alt = '', bos }) {
  const { t } = useSite(), M = t.anilar
  return <div className="kart"><img src="/studio/mb-kart.webp" alt="" width="900" height="1219" loading="lazy" />{!bos && <><img className="kart__foto" src="/studio/mb-cerceve.webp" alt={alt} width="700" height="567" loading="lazy" /><p className="kart__isim">{M.isim}</p><p className="kart__tarih">{M.tarih}</p></>}</div>
}

/* Metraj: örnek DXF'teki gerçek geometri (m) → aksonometrik hacim */
const ELEMAN = [[10, 10, .5, .5], [12, 10, .8, .4], [10, 12, 2.5, .3]], YUK = 3
const sayi = (v, dil) => v.toLocaleString(dil === 'tr' ? 'tr-TR' : 'en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
export function Metraj({ tek }) {
  const { t, dil } = useSite(), M = t.metraj, svg = useRef([]), et = useRef([])
  const ciz = (p, el) => {
    const d = ara(p, .16, .42), h = ara(p, .36, .68), A = Math.PI / 6
    // plan (düz) ile aksonometri arasında ara değer; merkez (11.4, 11.1)
    const izd = (x, y, z) => {
      x -= 11.4; y -= 11.1
      const ax = (x - y) * Math.cos(A), ay = -(x + y) * Math.sin(A) - z * .62
      return [(x + (ax - x) * d) * 150, (-y + (ay + y) * d) * 150 + d * 110]
    }
    ELEMAN.forEach(([x, y, w, b], i) => {
      const H = YUK * h, k = [[x, y], [x + w, y], [x + w, y + b], [x, y + b]], n = (l) => l.map(q => izd(...q).map(v => v.toFixed(1)).join(',')).join(' ')
      const g = svg.current[i]; if (!g) return
      const [tb, y1, y2, ust] = g.children
      tb.setAttribute('points', n(k.map(q => [...q, 0]))); ust.setAttribute('points', n(k.map(q => [...q, H])))
      // izleyiciye bakan iki yüz: ön (y = min) ve sol (x = min)
      y1.setAttribute('points', n([[...k[0], 0], [...k[1], 0], [...k[1], H], [...k[0], H]])); y2.setAttribute('points', n([[...k[0], 0], [...k[3], 0], [...k[3], H], [...k[0], H]]))
      const o = Math.min(1, h * 6); y1.style.opacity = o; y2.style.opacity = o
    })
    el?.style.setProperty('--plan', 1 - ara(p, .1, .4) * .82); el?.style.setProperty('--hesap', ara(p, .66, .8))
    const n = p < .3 ? 0 : p < .66 ? 1 : 2; et.current.forEach((e, i) => e?.classList.toggle('on', i === n))
  }
  const ref = useSahne(ciz, { acik: !hareketAz() })
  useEffect(() => { ciz(hareketAz() ? 1 : 0, ref.current) }, [])
  const top = ELEMAN.reduce((a, [, , w, b]) => a + w * b * YUK, 0)
  return (
    <section id="metraj" className="mj" data-ton="acik" data-sahne="metraj">
      <div ref={ref} className="mj__pin"><div className="sabit mj__ic">
        <img className="mj__zemin" src="/studio/quarenghi.webp" alt="" width="1400" height="996" loading="lazy" />
        <div className="mj__soz"><p className="durum">{M.durum}</p>{tek ? <h1 className="buyuk">{M.soz}</h1> : <h3 className="buyuk">{M.soz}</h3>}<p className="urun-adi">{M.ad}</p>
          <ol className="mj__adim">{M.adim.map((a, i) => <li key={a} ref={e => { et.current[i] = e }}>{a}</li>)}</ol></div>
        <svg className="mj__svg" viewBox="-330 -330 660 660" role="img" aria-label={M.alt}>
          {[2, 1, 0].map(i => <g key={i} ref={e => { svg.current[i] = e }}><polygon className="mj-t" /><polygon className="mj-1" /><polygon className="mj-2" /><polygon className="mj-u" /></g>)}
        </svg>
        <table className="mj__tablo"><thead><tr>{M.sutun.map(s => <th key={s} scope="col">{s}</th>)}</tr></thead>
          <tbody>{ELEMAN.map(([, , w, b], i) => <tr key={i}><th scope="row">{M.el[i]}</th><td>{sayi(w, dil)} × {sayi(b, dil)} m</td><td>{sayi(YUK, dil)} m</td><td>{sayi(w * b * YUK, dil)} m³</td></tr>)}</tbody>
          <tfoot><tr><th scope="row" colSpan={3}>{M.top}</th><td>{sayi(top, dil)} m³</td></tr></tfoot><caption className="kunye">{M.not}</caption></table>
      </div></div>
      <div className="mj__metin"><Bel><p className="giris">{M.p}</p><p className="eylem">{!tek && <Git sayfa="metraj" className="dugme">{t.is.detay}</Git>}<Git sayfa={tek ? 'metraj' : 'home'} hash="#contact" className={tek ? 'dugme' : 'bag'}>{M.haber}</Git></p></Bel></div>
    </section>
  )
}

/* ── 4. Süreç: tek bir kart, altı hâl ── */
const KOD = ZARF_KODU.split('\n').slice(3, 17).join('\n')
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
          <div ref={e => { kat.current[5] = e }} className="sr-son"><Kart /></div>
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

/* ── 6. Arkasında ── */
export function Arka() {
  const { t, dil } = useSite(), A = t.arka, K = KURUCU
  return (
    <section id="studio" className="ar" data-ton="acik" data-sahne="studio">
      <header className="ar__bas"><h2 className="ufak-baslik">{A.baslik}</h2><p className="dev">{A.ad}</p><p className="orta">{A.rol}</p></header>
      <Bel className="ar__giris"><p className="giris">{A.p}</p>{K.soz && <blockquote className="orta">{K.soz[dil]}</blockquote>}</Bel>
      {K.portre && <figure className="ar__portre"><Resim src={K.portre.src} w={K.portre.w} h={K.portre.h} alt={K.portre.alt[dil]} />{K.portre.kunye && <figcaption className="kunye">{K.portre.kunye[dil]}</figcaption>}</figure>}
      <article className="ar__tez"><Bel className="tez"><p>{A.tez[3]}</p><p>{A.tez[2]}</p><p className="tez__ad" lang={dil}>{A.tez[1]}</p><p>{A.tez[0]}</p><p>{A.ad}</p></Bel>
        <Bel><h3 className="buyuk">{A.h1}</h3><p>{A.p1}</p></Bel></article>
      <article className="ar__nisan"><Bel><h3 className="buyuk">{A.h2}</h3><p>{A.p2}</p><Dis href={`${MEMORY_URL}/hikayeler/sule-serdar`} className="bag">{A.hikaye}</Dis></Bel>
        <Bel as="figure"><Resim src="/studio/mb-masa.webp" w={1600} h={900} alt={A.alt} /></Bel></article>
      {K.anlar.length > 0 && <ol className="ar__anlar">{K.anlar.map(a => <li key={a.yil + a.tr}><strong>{a.yil}</strong>{a[dil]}</li>)}</ol>}
      <Bel as="p" className="orta ar__son">{A.son}</Bel>
    </section>
  )
}

/* ── 7. Lab kapısı ── */
export function LabKapi() {
  const { t } = useSite(), L = t.lab
  return (
    <section id="lab" className="lk" data-ton="koyu" data-sahne="lab">
      <Git sayfa="lab" className="lk__res" tabIndex={-1} aria-hidden="true"><Resim src="/studio/lab-iz.webp" w={1280} h={720} alt="" /></Git>
      <div><h2 className="buyuk">{L.baslik}</h2><p className="giris">{L.giris}</p>
        <ul>{L.i.slice(0, 4).map(x => <li key={x.t}><span>{x.t}</span><span className="durum">{x.s}</span></li>)}</ul>
        <Git sayfa="lab" className="dugme">{L.git}</Git></div>
    </section>
  )
}
