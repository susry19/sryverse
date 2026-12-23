import { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react'
import ErrorBoundary from './ErrorBoundary.jsx'
import { useSkillLang } from './skill/lang.js'
import { skGo } from './skill/bits.jsx'
import SiteAssistant from './SiteAssistant.jsx'
import { yol } from './useRoute.js'
import { MEMORY_URL } from './studio/baglantilar.js'
import OnEkran from './OnEkran.jsx'
import { yukle } from './yukle.js'
import './App.css'

/* Ürün sayfalarının kabuğu: başlık, alt bilgi ve yüzen asistan.
   SkillMatch iki dillidir (skill/lang.js) ve menüsü sayfanın kendi bölümlerine gider. */
const FONTLAR = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@300;400;500;600&family=DM+Mono:wght@300;400;500&display=swap'

const SkillMatchPage = lazy(yukle(() => import('./SkillMatchPage.jsx')))
const EstateMatchPage = lazy(yukle(() => import('./EstateMatchPage.jsx')))
const EstateFeaturesPage = lazy(yukle(() => import('./EstateFeaturesPage.jsx')))

export default function UrunKabugu({ page, setPage }) {
  const [scrollY, setScrollY] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (document.getElementById('urun-font')) return
    const l = document.createElement('link'); l.id = 'urun-font'; l.rel = 'stylesheet'; l.href = FONTLAR; document.head.appendChild(l)
  }, [])

  useEffect(() => {
    const fn = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  /* Mobil menü sözleşmesi: Escape kapatır, odak menü içinde döner,
     gövde kaydırması kilitlenir ve kapanınca geri gelir. */
  const navRef = useRef(null)
  const burgerRef = useRef(null)
  useEffect(() => {
    if (!menuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const nav = navRef.current
    const odaklanabilir = () => nav ? [...nav.querySelectorAll('a[href],button:not([disabled])')] : []
    const ilk = odaklanabilir()[0]
    if (ilk) ilk.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') { setMenuOpen(false); burgerRef.current?.focus(); return }
      if (e.key !== 'Tab') return
      const list = [...odaklanabilir(), burgerRef.current].filter(Boolean)
      if (!list.length) return
      const i = list.indexOf(document.activeElement)
      if (e.shiftKey && (i <= 0)) { e.preventDefault(); list[list.length - 1].focus() }
      else if (!e.shiftKey && i === list.length - 1) { e.preventDefault(); list[0].focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prevOverflow }
  }, [menuOpen])

  const sk = page === 'skillmatch'
  const [skLang, setSkLang] = useSkillLang(sk)
  const dil = sk && skLang === 'en' ? 'en' : 'tr'
  const T = (tr, en) => (dil === 'en' ? en : tr)
  const adres = (sayfa, hash = '') => yol(sayfa, dil) + hash

  const git = useCallback((sayfa, hash = '') => (e) => { e?.preventDefault?.(); setMenuOpen(false); setPage(sayfa, { hash, dil }) }, [setPage, dil])
  const goDemo = useCallback((e) => git('home', '#contact')(e), [git])
  const estate = page === 'estatematch' || page === 'estatematchFeatures'

  const nav = [
    { label: 'Ürünler', page: 'home', hash: '#products', href: '/#products' },
    { label: 'Teknoloji', page: 'home', hash: '#technology', href: '/#technology' },
    { label: 'Araştırma', page: 'research', hash: '', href: '/research' },
    { label: 'Lab', page: 'lab', hash: '', href: '/lab' },
    { label: 'Stüdyo', page: 'home', hash: '#studio', href: '/#studio' },
    { label: 'İletişim', page: 'home', hash: '#contact', href: '/#contact' },
  ]
  const estateNav = [
    { label: 'Hikâye',          target: '#hikaye' },
    { label: 'Nasıl Çalışır?',  target: '#nasil-calisir' },
    { label: 'Kimler İçin?',    target: '#kimler-icin' },
    { label: 'Merak Edilenler', target: '#sss' },
    { label: 'İletişim',        target: '#iletisim' },
  ]

  const skNav = [
    { label: T('Hikâye', 'The Story'), target: 'hikaye' },
    { label: T('Nasıl Çalışır?', 'How It Works'), target: 'surec' },
    { label: T('Yapay Zekâ', 'AI Layer'), target: 'zeka' },
    { label: T('Çözümler', 'Solutions'), target: 'cozumler' },
    { label: T('Araştırma', 'Research'), target: 'arastirma' },
  ]
  const skGit = (id) => (e) => { e.preventDefault(); setMenuOpen(false); requestAnimationFrame(() => skGo(id)) }
  const skDil = (
    <span className="hdr__lang" role="group" aria-label={T('Dil', 'Language')}>
      {['tr', 'en'].map(l => <button key={l} type="button" lang={l} aria-label={l === 'tr' ? 'Türkçe' : 'English'} aria-pressed={skLang === l} onClick={() => setSkLang(l)}>{l.toUpperCase()}</button>)}
    </span>)
  const skDemo = <a href="#demo" className="hbtn hbtn--s" onClick={skGit('demo')}>{T('Demo Talep Et', 'Request a Demo')}</a>

  const goInPage = useCallback((target) => {
    setMenuOpen(false)
    if (target === 'features') { setPage('estatematchFeatures'); return }
    const el = document.querySelector(target); if (!el) return
    const hdrH = document.querySelector('.hdr')?.offsetHeight || 78
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const top = el.getBoundingClientRect().top + window.scrollY - (el.classList.contains('st-anchor') ? 0 : hdrH)
    window.scrollTo({ top, behavior: rm ? 'auto' : 'smooth' })
    /* gezinme sonrası odak: başlık yüksekliği hesaba katılmış hedefe */
    const odak = el.querySelector('h1,h2,[tabindex="-1"]') || el
    if (!odak.hasAttribute('tabindex')) odak.setAttribute('tabindex', '-1')
    window.setTimeout(() => odak.focus({ preventScroll: true }), rm ? 50 : 650)
  }, [])

  return (
    <div className="site">
      <header className={`hdr${scrollY > 30 ? ' hdr--solid' : ''}${sk ? ' hdr--dark hdr--sk' : ''}${estate ? ' hdr--em' : ''}`}>
        <div className="hdr__in">
          {/* SkillMatch'te ürün adı öndedir; SRYVERSE yanında, geri dönüş bağlantısı olarak durur */}
          {sk ? <div className="hdr__logo hdr__urun"><a href="#ust" className="hdr__sm" onClick={skGit('ust')}>SkillMatch AI</a><a href={adres('home')} className="hdr__sry" onClick={git('home')}>SRYVERSE</a></div> : (
          <a href={adres('home')} className="hdr__logo" onClick={git('home')}>
            <img src="/sryverse-badge.png" alt="SRYVERSE" className="hdr__badge" />
            <span className="hdr__wordwrap">
              <span className="hdr__word">SRYVERSE</span>
              <span className="hdr__tag" lang="en">Technology &amp; Product Studio</span>
            </span>
          </a>)}
          <nav ref={navRef} id="site-nav" className={`hdr__nav${menuOpen ? ' hdr__nav--open' : ''}`} aria-label="Site gezinmesi">
            {sk
              ? <>{skNav.map(n => <a key={n.target} href={`#${n.target}`} className="nlink" onClick={skGit(n.target)}>{n.label}</a>)}<div className="hdr__mob">{skDil}{skDemo}</div></>
              : page === 'estatematch'
              ? estateNav.map(n => <a key={n.label} href={n.target} className="nlink" onClick={e => { e.preventDefault(); goInPage(n.target) }}>{n.label}</a>)
              : nav.map(n => <a key={n.label} href={n.href} className="nlink" onClick={git(n.page, n.hash)}>{n.label}</a>)}
          </nav>
          <div className="hdr__act">
            {sk ? <>{skDil}{skDemo}</> : <a href="/#contact" className="hbtn hbtn--s" onClick={goDemo}>Demo Planla →</a>}
          </div>
          <button ref={burgerRef} className={`burger${menuOpen ? ' burger--x' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Menüyü kapat' : 'Menü'} aria-expanded={menuOpen} aria-controls="site-nav">
            <span/><span/><span/>
          </button>
        </div>
      </header>

      {sk
        ? <ErrorBoundary fallback={<OnEkran sayfa={page} hata />}><Suspense fallback={<OnEkran sayfa={page} />}><SkillMatchPage lang={skLang} /></Suspense></ErrorBoundary>
        : <ErrorBoundary key={page} fallback={<OnEkran sayfa={page} hata />}><Suspense fallback={<OnEkran sayfa={page} />}>{page === 'estatematch' ? <EstateMatchPage goBack={git('home')} onFeatures={git('estatematchFeatures')} onDemo={goDemo} />
        : <EstateFeaturesPage goBack={git('estatematch')} onDemo={goDemo} />}</Suspense></ErrorBoundary>}

      {/* Asistanın içeriği Türkçedir; İngilizce görünümde gösterilmez */}
      {dil === 'tr' && <SiteAssistant />}

      <footer className="footer">
        <div className="wrap footer__in">
          <div className="footer__brand">
            <div className="footer__lockup">
              <img src="/sryverse-badge-white.png" alt="SRYVERSE" className="footer__badge"/>
              <span className="footer__word">SRYVERSE</span>
            </div>
            <p className="footer__tag">{T('Anlamı olan teknoloji. Ruhu olan tasarımlar.', 'Technology with purpose. Design with soul.')}</p>
          </div>
          <div className="footer__links">
            <div className="fcol"><h5>{T('Ürünler', 'Products')}</h5>
              <a href="/skillmatch" onClick={git('skillmatch')}>SkillMatch AI</a>
              <a href="/estatematch" onClick={git('estatematch')}>EstateMatch AI</a>
              <a href={MEMORY_URL} target="_blank" rel="noopener noreferrer">Memories</a>
              <a href={adres('metraj')} onClick={git('metraj')}>Metraj AI <span style={{opacity:.5,fontSize:'.78em'}}>· {T('geliştiriliyor', 'in development')}</span></a>
            </div>
            <div className="fcol"><h5>{T('Stüdyo', 'Studio')}</h5>
              <a href={adres('research')} onClick={git('research')}>{T('Araştırma', 'Research')}</a>
              <a href={adres('vision')} onClick={git('vision')}>{T('Felsefe ve manifesto', 'Philosophy and manifesto')}</a>
              <a href={adres('corporate')} onClick={git('corporate')}>{T('Kurumsal çözümler', 'Corporate solutions')}</a>
              <a href={adres('lab')} onClick={git('lab')}>SRYVERSE LAB</a>
            </div>
            <div className="fcol"><h5>{T('İletişim', 'Contact')}</h5>
              <a href="https://wa.me/905315178170?text=Merhaba%2C%20SRYVERSE%20%C3%BCr%C3%BCnleri%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum." target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a href={sk ? '#demo' : '/#contact'} onClick={sk ? skGit('demo') : goDemo}>{T('Demo talep et', 'Request a demo')}</a>
            </div>
          </div>
        </div>
        <div className="wrap footer__bot">
          <span>{T('© 2026 SRYVERSE. Tüm hakları saklıdır.', '© 2026 SRYVERSE. All rights reserved.')}</span>
          <div className="footer__social">
            <a href="https://www.linkedin.com/company/sryverse" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.2 8h4.6v14.8H.2V8zm7.6 0h4.4v2h.06c.62-1.16 2.12-2.4 4.36-2.4 4.66 0 5.52 3.06 5.52 7.04v8.16h-4.6v-7.24c0-1.72-.04-3.94-2.4-3.94-2.4 0-2.78 1.88-2.78 3.82v7.36H7.8V8z"/></svg>
            </a>
            <a href="https://www.instagram.com/sryverse" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.6" cy="6.4" r="1.2" fill="currentColor" stroke="none"/></svg>
            </a>
            <a href="https://www.youtube.com/@sryverse" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12c0 1.9.2 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.3-1.9.5-3.9.5-5.8s-.2-3.9-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z"/></svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
