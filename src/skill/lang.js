import { createContext, useContext, useCallback, useState, useEffect } from 'react'

/* SkillMatch sayfasının dil altyapısı. Metin, kullanıldığı yerde L('tr', 'en') ile durur.
   Öncelik: ?lang= parametresi, ardından ziyaretçinin son seçimi, ardından Türkçe. */
export const LangCtx = createContext('tr')
export function useL() {
  const lang = useContext(LangCtx)
  return useCallback((tr, en) => (lang === 'en' ? en : tr), [lang])
}
const ANAHTAR = 'sk-lang'
export function oku() {
  const q = new URLSearchParams(window.location.search).get('lang')
  if (q === 'en' || q === 'tr') return q
  try { return localStorage.getItem(ANAHTAR) === 'en' ? 'en' : 'tr' } catch { return 'tr' }
}
export function useSkillLang(aktif) {
  const [lang, setLang] = useState(oku)
  useEffect(() => {
    document.documentElement.lang = aktif ? lang : 'tr'
    return () => { document.documentElement.lang = 'tr' }
  }, [lang, aktif])
  const sec = useCallback((l) => {
    setLang(l)
    try { localStorage.setItem(ANAHTAR, l) } catch { /* gizli mod */ }
    const u = new URL(window.location.href)
    if (l === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang')
    window.history.replaceState(window.history.state, '', u)
  }, [])
  return [lang, sec]
}
