import { useEffect, useMemo } from 'react'
import { usePageSeo, usePageSchema } from './pageParts.jsx'
import ErrorBoundary from './ErrorBoundary.jsx'
import { LangCtx } from './skill/lang.js'
import { Lightbox } from './skill/bits.jsx'
import { Hero, Journey } from './skill/opening.jsx'
import { Match, Assistant, Voice } from './skill/intelligence.jsx'
import { Decision, Enterprise, Automation } from './skill/operations.jsx'
import { Showcase, Film, Trust, Demo } from './skill/closing.jsx'
import './skill/skill.css'

/* SkillMatch ürün sayfası. Üst menü, alt bilgi ve asistan App kabuğundan gelir.
   WebGL kullanılmaz; her sahne kendi hata sınırındadır, biri düşerse diğerleri ayakta kalır. */
const SEO = {
  tr: ['SkillMatch | AI Yetenek Zekâsı ve İşe Alım Operasyonları Platformu', 'Kadro planından işe girişe kadar işe alım operasyonlarını, gerekçeli aday eşleştirmeyi ve insan odaklı kararları tek platformda birleştirin.'],
  en: ['SkillMatch | AI Talent Intelligence and Recruitment Operations Platform', 'Bring hiring operations, explainable candidate matching and human-centred decisions together, from workforce plan to first day.'],
}
export default function SkillMatchPage({ lang = 'tr' }) {
  const [title, description] = SEO[lang]
  usePageSeo({ title, description, path: lang === 'en' ? '/skillmatch?lang=en' : '/skillmatch', ogImage: 'https://www.sryverse.com/sk/og.jpg' })
  usePageSchema(useMemo(() => ({ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'SkillMatch', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', inLanguage: lang, description, url: 'https://www.sryverse.com/skillmatch', publisher: { '@type': 'Organization', name: 'SRYVERSE' } }), [description, lang]))
  useEffect(() => { const n = performance.getEntriesByType('navigation')[0]; if (n?.type === 'reload' || window.location.hash) return; window.scrollTo(0, 0) }, [])
  return (
    <LangCtx.Provider value={lang}>
      <main className="sk"><Lightbox>
        {[Hero, Journey, Match, Assistant, Voice, Decision, Enterprise, Automation, Showcase, Film, Trust, Demo].map((S, i) => <ErrorBoundary key={i}><S /></ErrorBoundary>)}
      </Lightbox></main>
    </LangCtx.Provider>)
}
