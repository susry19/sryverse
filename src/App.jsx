import { lazy, Suspense } from 'react'
import Studyo from './studio/Sayfalar.jsx'
import useRoute from './useRoute.js'
import ErrorBoundary from './ErrorBoundary.jsx'
import OnEkran from './OnEkran.jsx'
import { yukle } from './yukle.js'

/* Ürün sayfaları (Three.js dahil) yalnızca açıldıklarında indirilir. SkillMatch doğrudan açıldıysa
   sayfanın kendisi de kabukla aynı anda istenir; iki parça sırayla beklenmez. */
const UrunKabugu = lazy(yukle(() => import('./UrunKabugu.jsx')))
if (window.location.pathname.startsWith('/skillmatch')) import('./SkillMatchPage.jsx').catch(() => { /* asıl deneme UrunKabugu'nda */ })
const URUN = ['skillmatch', 'estatematch', 'estatematchFeatures']

export default function App() {
  const [page, setPage, dil] = useRoute()
  return URUN.includes(page)
    ? <ErrorBoundary fallback={<OnEkran sayfa={page} hata />}><Suspense fallback={<OnEkran sayfa={page} />}><UrunKabugu page={page} setPage={setPage} /></Suspense></ErrorBoundary>
    : <Studyo page={page} dil={dil} setPage={setPage} />
}
