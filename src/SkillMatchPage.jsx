import { useEffect, useMemo } from 'react'
import { usePageSeo, usePageSchema } from './pageParts.jsx'
import ErrorBoundary from './ErrorBoundary.jsx'
import { LangCtx } from './skill/lang.js'
import { Lightbox, skGo } from './skill/bits.jsx'
import { Story } from './skill/story.jsx'
import { Process } from './skill/process.jsx'
import { Intelligence, Structure } from './skill/layer.jsx'
import { Research, Film, Demo } from './skill/closing.jsx'
import './skill/skill.css'

/* SkillMatch ürün sayfası. Üst menü, alt bilgi ve asistan UrunKabugu'ndan gelir.
   Tek senaryo (Otel A'nın steward açığı ve kurgusal aday Emre D.) baştan sona izlenir:
   nedir, Emre'nin hikâyesi, dokuz adımlık süreç, yapay zekâ, kurumsal yapı, araştırma, film, demo.
   WebGL kullanılmaz; her sahne kendi hata sınırındadır, biri düşerse diğerleri ayakta kalır. */
const SEO = {
  tr: ['SkillMatch AI | Yapay zekâ destekli işe alım ve yetenek yönetimi platformu', 'Kadro planlamasından aday keşfine, mülakatlardan işe girişe kadar tüm işe alım süreçlerini tek bir sistemde yönetin.'],
  en: ['SkillMatch AI | AI-assisted recruitment and talent management platform', 'Manage every step of hiring in one system, from workforce planning and candidate discovery to interviews and onboarding.'],
}
export default function SkillMatchPage({ lang = 'tr' }) {
  const [title, description] = SEO[lang]
  usePageSeo({ title, description, path: lang === 'en' ? '/skillmatch?lang=en' : '/skillmatch', ogImage: 'https://www.sryverse.com/sk/og.jpg' })
  usePageSchema(useMemo(() => ({ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'SkillMatch AI', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', inLanguage: lang, description, url: 'https://www.sryverse.com/skillmatch', publisher: { '@type': 'Organization', name: 'SRYVERSE' } }), [description, lang]))
  useEffect(() => {
    const id = window.location.hash.slice(1), n = performance.getEntriesByType('navigation')[0]
    /* sayfa sonradan indiği için tarayıcı bölüm bağlantısını kendisi bulamaz */
    if (id) { const z = [60, 700].map(ms => setTimeout(() => skGo(id, true), ms)), dur = () => z.forEach(clearTimeout); addEventListener('wheel', dur, { once: true, passive: true }); addEventListener('touchstart', dur, { once: true, passive: true }); return dur }
    if (n?.type !== 'reload') window.scrollTo(0, 0)
  }, [])
  return (
    <LangCtx.Provider value={lang}>
      <main className="sk"><Lightbox>
        {[Story, Process, Intelligence, Structure, Research, Film, Demo].map((S, i) => <ErrorBoundary key={i}><S /></ErrorBoundary>)}
      </Lightbox></main>
    </LangCtx.Provider>)
}
