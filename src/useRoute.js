import { useState, useEffect, useCallback } from 'react'

/**
 * Sayfa durumunu tarayıcı adresiyle eşitler (harici router yok, History API).
 *
 * Stüdyo sayfaları iki dillidir; İngilizce adresler /en ile başlar.
 *   /  /research  /lab  /kurumsal  /vizyon  /metraj   ve   /en  /en/research  /en/lab  /en/corporate  /en/philosophy  /en/metraj
 * Ürün sayfalarının adresleri değişmemiştir; yalnızca SkillMatch iki dillidir (?lang=en):
 *   /skillmatch  /estatematch  /estatematch/features
 */
export const PATHS = {
  home: ['/', '/en'], lab: ['/lab', '/en/lab'], corporate: ['/kurumsal', '/en/corporate'],
  vision: ['/vizyon', '/en/philosophy'], metraj: ['/metraj', '/en/metraj'], research: ['/research', '/en/research'],
  skillmatch: ['/skillmatch', '/skillmatch?lang=en'], estatematch: ['/estatematch'], estatematchFeatures: ['/estatematch/features'],
}
export const yol = (page, dil = 'tr') => (PATHS[page] || PATHS.home)[dil === 'en' ? 1 : 0] || PATHS[page][0]

// Adres -> sayfa anahtarı. Eski/alternatif yazımlar da kabul edilir.
const ROUTES = {
  '': 'home', 'lab': 'lab', 'sryverse-lab': 'lab', 'kurumsal': 'corporate', 'kurumsal-cozumler': 'corporate', 'corporate': 'corporate',
  'skillmatch': 'skillmatch', 'skillmatch-ai': 'skillmatch', 'estatematch': 'estatematch', 'estatematch-ai': 'estatematch',
  'estatematch/features': 'estatematchFeatures', 'estatematch/ozellikler': 'estatematchFeatures',
  'vizyon': 'vision', 'vision': 'vision', 'felsefe': 'vision', 'philosophy': 'vision', 'research': 'research', 'arastirma': 'research', 'tez': 'research', 'metraj': 'metraj', 'metraj-ai': 'metraj',
}

function oku() {
  let seg = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase(), dil = 'tr'
  if (seg === 'en' || seg.startsWith('en/')) { dil = 'en'; seg = seg.slice(3) }
  return { page: ROUTES[seg] || 'home', dil }
}

export default function useRoute() {
  const [durum, setDurum] = useState(oku)

  useEffect(() => {
    const onPop = () => setDurum(oku())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const setPage = useCallback((page, { dil, hash = '' } = {}) => {
    const y = dil || oku().dil
    const hedef = yol(page, y) + hash
    if (window.location.pathname + window.location.search + window.location.hash !== hedef) window.history.pushState({ page }, '', hedef)
    setDurum({ page, dil: y })
  }, [])

  return [durum.page, setPage, durum.dil]
}
