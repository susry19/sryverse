import { createContext, useContext, useEffect, useRef, useState } from 'react'
import ICERIK from './icerik.js'
import { SOSYAL, MEMORY_URL, wa } from './baglantilar.js'
import { yol } from '../useRoute.js'
import { hareketAz, useBel } from './kanca.js'
import { sesDegistir, sesSahne } from './ses.js'

const Baglam = createContext(null)
export const Saglayici = ({ dil, setPage, page, children }) => <Baglam.Provider value={{ t: ICERIK[dil], dil, setPage, page }}>{children}</Baglam.Provider>
export const useSite = () => useContext(Baglam)

/** Bir bölüme kaydırır ve odağı oraya taşır. */
export function kaydir(hash) {
  const el = document.querySelector(hash); if (!el) return
  el.scrollIntoView({ behavior: hareketAz() ? 'auto' : 'smooth' })
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}

/* İletişim formunda önceden seçilecek konu. Form açıksa hemen, değilse açılınca okunur. */
export const secili = { konu: 0 }
const konuSec = (n) => { secili.konu = n; dispatchEvent(new Event('konu')) }

/** Site içi bağlantı: gerçek href taşır, tıklamada sayfayı yenilemeden gider. */
export function Git({ sayfa = 'home', hash = '', konu, children, onGit, ...o }) {
  const { dil, setPage, page } = useSite()
  const tik = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return
    e.preventDefault(); onGit?.()
    if (konu !== undefined) konuSec(konu)
    if (sayfa === page) { if (hash) { history.replaceState(null, '', yol(page, dil) + hash); kaydir(hash) } else window.scrollTo({ top: 0, behavior: hareketAz() ? 'auto' : 'smooth' }) }
    else setPage(sayfa, { hash })
  }
  return <a href={yol(sayfa, dil) + hash} onClick={tik} {...o}>{children}</a>
}
export const Dis = ({ href, children, ...o }) => {
  const { t } = useSite()
  return <a href={href} target="_blank" rel="noopener noreferrer" {...o}>{children}<span className="gizli-yazi"> ({t.yeniSekme})</span></a>
}
/** Site içi yol ('/skillmatch') ya da dış adres; ikisine de doğru davranır. */
export function Bag({ href, children, ...o }) {
  const sayfa = { '/skillmatch': 'skillmatch', '/estatematch': 'estatematch', '/metraj': 'metraj', '/lab': 'lab', '/research': 'research' }[href]
  return sayfa ? <Git sayfa={sayfa} {...o}>{children}</Git> : <Dis href={href} {...o}>{children}</Dis>
}
export const Bel = ({ as: E = 'div', className = '', ...o }) => <E ref={useBel()} className={`bel ${className}`} {...o} />
export const Resim = ({ src, w, h, alt = '', ...o }) => <img src={src} width={w} height={h} alt={alt} loading="lazy" decoding="async" {...o} />

const NAV = [['teknoloji', 'home', '#technology'], ['arastirma', 'research', ''], ['lab', 'lab', ''], ['studio', 'home', '#studio'], ['contact', 'home', '#contact']]
const MENU_RESIM = { skillmatch: 'ag-portre', estatematch: 'ag-villa', memories: 'kit-burgundy-heirloom', metraj: 'plan' }

/* Ürünler menüsü: düğmeyle açılır, Escape / dışarı tıklama / odağın çıkmasıyla kapanır.
   Dar ekranda tam sayfa menünün içinde hep açık durur. */
function UrunMenu({ onGit }) {
  const { t } = useSite(), U = t.urunler, [a, setA] = useState(false), kutu = useRef(null), dugme = useRef(null)
  useEffect(() => {
    if (!a) return
    const dis = (e) => { if (!kutu.current?.contains(e.target)) setA(false) }
    const tus = (e) => { if (e.key === 'Escape') { setA(false); dugme.current?.focus() } }
    document.addEventListener('pointerdown', dis); document.addEventListener('keydown', tus)
    return () => { document.removeEventListener('pointerdown', dis); document.removeEventListener('keydown', tus) }
  }, [a])
  const kapat = () => { setA(false); onGit() }
  return (
    <div ref={kutu} className="um" data-acik={a || undefined} onBlur={e => { if (e.relatedTarget && !kutu.current.contains(e.relatedTarget)) setA(false) }}>
      <button ref={dugme} type="button" className="um__d" aria-expanded={a} aria-controls="urun-menu" onClick={() => setA(!a)}>{t.nav.urunler}<svg viewBox="0 0 10 6" width="10" height="6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg></button>
      <ul id="urun-menu" className="um__p">{Object.entries(U.l).map(([k, u]) => {
        const [[, h], ikinci] = u.b
        return <li key={k}><Bag href={h} className="um__u" onGit={kapat} onClickCapture={h.startsWith('http') ? kapat : undefined}><img src={`/studio/${MENU_RESIM[k]}.webp`} alt="" width="160" height="200" loading="lazy" /><strong>{u.ad}</strong><span>{u.durum || u.p}</span></Bag>
          {ikinci[1].startsWith('http') && <Dis href={ikinci[1]} className="bag" aria-label={`${u.ad}: ${ikinci[0]}`}>{ikinci[0]}</Dis>}</li>
      })}</ul>
    </div>
  )
}


export function Ust() {
  const { t, dil, page, setPage } = useSite()
  const [ton, setTon] = useState('koyu'), [acik, setAcik] = useState(false), [ses, setSes] = useState(false)
  const nav = useRef(null), dugme = useRef(null), ust = useRef(null)

  // aşağı inerken çekilir, yukarı dönünce ya da klavye odağı gelince geri gelir
  useEffect(() => {
    let son = window.scrollY
    const f = () => {
      const y = window.scrollY; if (Math.abs(y - son) < 6) return
      ust.current?.toggleAttribute('data-cekik', y > son && y > 120 && !ust.current.querySelector('.um[data-acik]')); ust.current?.toggleAttribute('data-ustte', y > 120); son = y
    }
    addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [])

  // başlığın rengi, altından geçen sahneye uyar; ses de aynı sahneyi izler
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return
      setTon(e.target.dataset.ton); if (e.target.dataset.sahne) sesSahne(e.target.dataset.sahne)
    }), { rootMargin: '-40px 0px -94% 0px' })
    document.querySelectorAll('[data-ton]').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [page, dil])
  useEffect(() => () => { sesDegistir(false) }, [])
  useEffect(() => {
    if (!acik) return
    const eski = document.body.style.overflow; document.body.style.overflow = 'hidden'
    ;[...nav.current.querySelectorAll('a')].find(x => x.offsetParent)?.focus()
    const tus = (e) => {
      if (e.key === 'Escape') { setAcik(false); dugme.current?.focus() }
      if (e.key !== 'Tab') return
      const l = [...nav.current.querySelectorAll('a,button'), dugme.current].filter(x => x?.offsetParent), i = l.indexOf(document.activeElement)
      if (e.shiftKey ? i <= 0 : i === l.length - 1) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus() }
    }
    document.addEventListener('keydown', tus)
    return () => { document.body.style.overflow = eski; document.removeEventListener('keydown', tus) }
  }, [acik])

  const digerDil = dil === 'tr' ? 'en' : 'tr'
  return (
    <header ref={ust} data-acik={acik || undefined} className={`ust ust--${acik ? 'koyu' : ton}`}>
      <a className="atla" href="#icerik">{t.atla}</a>
      <Git className="ust__logo" onGit={() => setAcik(false)} aria-label="SRYVERSE">
        <img className="l-acik" src="/sryverse-badge-white.png" width="328" height="316" alt="" /><img className="l-koyu" src="/sryverse-badge.png" width="328" height="316" alt="" />
        <span>SRYVERSE</span>
      </Git>
      <nav id="ust-nav" ref={nav} className="ust__nav" aria-label={t.menu}>
        <UrunMenu onGit={() => setAcik(false)} />
        {NAV.map(([k, s, h]) => <Git key={k} sayfa={s} hash={h} onGit={() => setAcik(false)} aria-current={page === s && !h ? 'page' : undefined}>{t.nav[k]}</Git>)}
      </nav>
      <div className="ust__arac">
        <button type="button" className="ust__ses" aria-pressed={ses} aria-label={ses ? t.ses.kapa : t.ses.ac} title={ses ? t.ses.kapa : t.ses.ac} onClick={() => setSes(sesDegistir(!ses))}><i /><i /><i /><i /></button>
        <a className="ust__dil" href={yol(page, digerDil)} hrefLang={digerDil} lang={digerDil} aria-label={digerDil === 'en' ? 'English' : 'Türkçe'} onClick={e => { e.preventDefault(); setPage(page, { dil: digerDil }) }}>{digerDil.toUpperCase()}</a>
        <button ref={dugme} type="button" className="ust__menu" aria-expanded={acik} aria-controls="ust-nav" onClick={() => setAcik(!acik)}>{acik ? t.kapat : t.menu}</button>
      </div>
    </header>
  )
}

export function Alt() {
  const { t, dil } = useSite()
  return (
    <footer className="alt" data-ton="koyu">
      <div className="alt__ust">
        <div className="alt__marka"><img src="/sryverse-badge-white.png" width="328" height="316" alt="SRYVERSE" loading="lazy" /><p>{t.hero.h.join(' ')}</p></div>
        <div><h2>{t.alt.urun}</h2><Git sayfa="skillmatch">SkillMatch AI</Git><Git sayfa="estatematch">EstateMatch</Git><Dis href={MEMORY_URL}>Memories</Dis><Git sayfa="metraj">Metraj AI</Git></div>
        <div><h2>{t.alt.studyo}</h2><Git sayfa="research">{t.alt.arastirma}</Git><Git sayfa="vision">{t.alt.felsefe}</Git><Git sayfa="lab">SRYVERSE LAB</Git><Git sayfa="corporate">{t.alt.kurumsal}</Git></div>
        <div><h2>{t.alt.iletisim}</h2><Dis href={wa(dil === 'tr' ? 'Merhaba, SRYVERSE hakkında bilgi almak istiyorum.' : 'Hello, I would like to know more about SRYVERSE.')}>WhatsApp</Dis>{SOSYAL.map(([a, u]) => <Dis key={a} href={u}>{a}</Dis>)}</div>
      </div>
      <p className="alt__son"><span>© 2026 SRYVERSE. {t.alt.hak}</span><span>{t.alt.sanat}</span></p>
    </footer>
  )
}
