import { useState } from 'react'
import { Bag, Git, Resim, useSite } from './Kabuk.jsx'
import { Hacim } from './Teknoloji.jsx'

/* Dört ürün, dört ayrı sanat yönetimi. Geniş ekranda yan yana dört kapı gibi durur ve bakılan
   genişler; bağlantılar her durumda görünür. Dar ekranda alt alta, hepsi açık. */
export const SIRA = ['skillmatch', 'estatematch', 'memories', 'metraj']
const SANAT = {
  skillmatch: ['/studio/ag-portre.webp', 760, 1226], estatematch: ['/studio/ag-villa.webp', 960, 600],
  memories: ['/studio/kit-burgundy-heirloom.webp', 900, 1350], metraj: ['/studio/plan.webp', 1300, 761],
}
const EKRAN = { skillmatch: ['/studio/sm-neden.webp', 555, 468], estatematch: ['/screens/ai-matches.webp', 1600, 1000], memories: ['/studio/mb-tasarla.webp', 390, 844] }

const Baglanti = ({ b: [ad, href], i, urun }) => {
  const o = { className: i ? 'bag' : 'dugme', 'aria-label': `${urun}: ${ad}` }
  return href[0] === '#' ? <Git hash={href} konu={4} {...o}>{ad}</Git> : <Bag href={href} {...o}>{ad}</Bag>
}

export default function Urunler() {
  const { t } = useSite(), U = t.urunler, [a, setA] = useState(0)
  return (
    <section id="products" className="ur" data-ton="koyu" data-sahne="skillmatch">
      <h2 className="orta ur__bas">{U.baslik}</h2>
      <div className="vt">
        {SIRA.map((k, i) => {
          const u = U.l[k], [src, w, h] = SANAT[k], e = EKRAN[k]
          return (
            <article key={k} id={k} className={`vt__k vt--${k}${i === a ? ' on' : ''}`} onMouseEnter={() => setA(i)} onFocus={() => setA(i)}>
              <div className="vt__sahne">
                <img className="vt__sanat" src={src} width={w} height={h} alt="" loading="lazy" decoding="async" />
                {e ? <figure className="vt__ekran"><Resim src={e[0]} w={e[1]} h={e[2]} alt={u.alt} /></figure> : <figure className="vt__ekran vt__hacim"><Hacim a={1} alt={u.alt} /></figure>}
              </div>
              <div className="vt__yazi">
                {u.durum && <p className="durum">{u.durum}</p>}
                <h3>{u.ad}</h3>
                <p>{u.p}</p>
                <div className="vt__bag">{u.b.map((b, n) => <Baglanti key={b[0]} b={b} i={n} urun={u.ad} />)}</div>
              </div>
            </article>
          )
        })}
      </div>
      <p className="kunye ur__not">{U.not}</p>
    </section>
  )
}
