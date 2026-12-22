import { lazy, Suspense } from 'react'
import Studyo from './studio/Sayfalar.jsx'
import useRoute from './useRoute.js'

/* Ürün sayfaları (Three.js dahil) yalnızca açıldıklarında indirilir. */
const UrunKabugu = lazy(() => import('./UrunKabugu.jsx'))
const URUN = ['skillmatch', 'estatematch', 'estatematchFeatures']

export default function App() {
  const [page, setPage, dil] = useRoute()
  return URUN.includes(page)
    ? <Suspense fallback={<p style={{ padding: '40vh 1rem', textAlign: 'center' }} role="status">Yükleniyor</p>}><UrunKabugu page={page} setPage={setPage} /></Suspense>
    : <Studyo page={page} dil={dil} setPage={setPage} />
}
