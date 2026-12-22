import { Component, useEffect, useRef, useState } from 'react'
import { useHareket } from './kanca.js'
import { Alt, Bag, Bel, Git, Resim, Saglayici, Ust, kaydir, useSite } from './Kabuk.jsx'
import { Anilar, Arka, Estate, Felsefe, Heykel, IsGiris, LabKapi, Manifesto, Metraj, Skill, Soru, Surec } from './Sahneler.jsx'
import Iletisim from './Iletisim.jsx'
import { yol } from '../useRoute.js'
import './studio.css'

/* Bir sahne çökerse yalnız o düşer, sayfa ayakta kalır. */
class Koru extends Component {
  state = { h: false }
  static getDerivedStateFromError() { return { h: true } }
  componentDidCatch(e) { console.error('Sahne yüklenemedi', e) }
  render() { return this.state.h ? null : this.props.children }
}
const K = ({ children }) => <Koru>{children}</Koru>

/* Önceki ana sayfanın bağlantıları yaşamaya devam eder. */
const ESKI = { '#products': '#work', '#methodology': 'corporate#methodology', '#usecases': 'corporate#usecases' }

function Seo() {
  const { t, dil, page } = useSite()
  useEffect(() => {
    const [b, a] = t.seo[page], kok = 'https://www.sryverse.com', url = kok + yol(page, dil)
    document.title = b; document.documentElement.lang = dil
    const et = (sec, yap, alan, v) => { let e = document.head.querySelector(sec); if (!e) { e = Object.assign(document.createElement(yap[0]), {}); Object.entries(yap[1]).forEach(([k, d]) => e.setAttribute(k, d)); document.head.appendChild(e) } e.setAttribute(alan, v) }
    const m = (k, v, ad = 'property') => et(`meta[${ad}="${k}"]`, ['meta', { [ad]: k }], 'content', v)
    m('description', a, 'name'); m('og:title', b); m('og:description', a); m('og:url', url); m('og:locale', dil === 'tr' ? 'tr_TR' : 'en_GB'); m('twitter:title', b, 'name'); m('twitter:description', a, 'name')
    et('link[rel="canonical"]', ['link', { rel: 'canonical' }], 'href', url)
    for (const [h, d] of [['tr', 'tr'], ['en', 'en'], ['x-default', 'tr']]) et(`link[hreflang="${h}"]`, ['link', { rel: 'alternate', hreflang: h }], 'href', kok + yol(page, d))
    return () => { document.head.querySelectorAll('link[hreflang]').forEach(e => e.remove()); document.documentElement.lang = 'tr' }
  }, [t, dil, page])
  return null
}

function Ana() {
  return <><K><Soru /></K><K><Felsefe /></K><K><IsGiris /></K><K><Skill /></K><K><Estate /></K><K><Anilar /></K><K><Metraj /></K><K><Surec /></K><K><Manifesto /></K><K><Arka /></K><K><LabKapi /></K><Iletisim /></>
}

function Lab() {
  const { t } = useSite(), L = t.lab, s = useRef(null), [v, setV] = useState(35)
  useEffect(() => { const z = setInterval(() => { if (s.current) { s.current.ilerle(v / 100); clearInterval(z) } }, 60); return () => clearInterval(z) }, [v])
  return (
    <div className="lab" data-ton="koyu" data-sahne="lab">
      <header className="lab__bas"><h1 className="dev">{L.baslik}</h1><p className="giris">{L.giris}</p><p>{L.aciklama}</p></header>
      {L.i.map(x => (
        <article key={x.t} className={`lab__is${x.canli ? ' lab__is--canli' : ''}${x.img ? '' : x.canli ? '' : ' lab__is--konsept'}`}>
          {x.canli && <div className="lab__sahne"><K><Heykel kontrol={s} alt={t.hero.alt} /></K><label><span>{L.surgu}</span><input type="range" min="0" max="100" value={v} onChange={e => setV(+e.target.value)} /></label></div>}
          {x.img && <figure><Resim src={x.img[0]} w={x.img[1]} h={x.img[2]} alt={x.img[3]} /></figure>}
          <div><p className="durum">{x.s}</p><h2 className="buyuk">{x.t}</h2><p>{x.p}</p>{x.canli && <p className="kunye">{L.dene}. {t.hero.kunye}</p>}
            {x.href && (x.href.endsWith('.html') ? <a className="bag" href={x.href}>{L.ac}</a> : <Bag href={x.href} className="bag">{L.ac}</Bag>)}</div>
        </article>
      ))}
    </div>
  )
}

function Kurumsal() {
  const { t } = useSite(), C = t.kurumsal
  return (
    <div className="kr" data-ton="acik" data-sahne="studio">
      <header><h1 className="dev">{C.baslik}</h1><p className="giris">{C.p}</p><p className="eylem"><Git sayfa="corporate" hash="#contact" className="dugme">{C.cta}</Git></p></header>
      <section id="methodology"><h2 className="orta">{C.mBaslik}</h2><ol>{C.m.map(([a, b]) => <Bel as="li" key={a}><h3 className="buyuk">{a}</h3><p>{b}</p></Bel>)}</ol></section>
      <section id="usecases"><h2 className="orta">{C.kBaslik}</h2><dl>{C.k.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></section>
    </div>
  )
}
function MetrajSayfa() {
  const { t } = useSite(), M = t.metrajSayfa
  return <><Metraj tek /><section className="mjs" data-ton="acik"><div><h2 className="orta">{M.okur}</h2><ul>{M.l.map(x => <li key={x}>{x}</li>)}</ul></div><div><h2 className="orta">{M.durum}</h2><p>{M.dp}</p></div></section></>
}

function Icerik() {
  const { page, setPage } = useSite()
  useEffect(() => {
    const h = window.location.hash
    const e = ESKI[h]
    if (page === 'home' && e) { if (e.startsWith('corporate')) { setPage('corporate', { hash: e.slice(9) }); return } history.replaceState(null, '', e) }
    const hedef = window.location.hash
    if (!hedef) { if (performance.getEntriesByType('navigation')[0]?.type !== 'reload' || history.state) window.scrollTo(0, 0); return }
    // sabitlenen sahnelerin yüksekliği oturduktan sonra
    const z = setTimeout(() => { try { document.querySelector(hedef)?.scrollIntoView({ behavior: 'auto' }) } catch { /* geçersiz çapa */ } }, 120)
    return () => clearTimeout(z)
  }, [page])
  return (
    <main id="icerik">
      {page === 'lab' ? <Lab /> : page === 'corporate' ? <Kurumsal /> : page === 'metraj' ? <MetrajSayfa /> : page === 'vision' ? <><Manifesto tek /><Felsefe /></> : <Ana />}
      {page !== 'home' && <Iletisim />}
    </main>
  )
}

export default function Studyo({ page, dil, setPage }) {
  useHareket()
  return <Saglayici {...{ page, dil, setPage }}><div className="studyo"><Seo /><Ust /><Icerik key={page + dil} /><Alt /></div></Saglayici>
}
