import { Bag, Bel, Git, useSite } from './Kabuk.jsx'
import { Anlam, Hacim, MetrajTablo } from './Teknoloji.jsx'

/* SkillMatch'in araştırmadan ürüne yolu. Sahibinin onayı olmadan sonuç, kurum, danışman adı veya tez dosyası eklenmez. */
function Vaka() {
  const { t } = useSite(), V = t.arasSayfa.vaka
  return (
    <article id="skillmatch" className="vk" data-ton="koyu">
      <header><p className="tk__disiplin">{V.d}</p><h2>{V.ad}</h2><p className="vk__y"><strong>{V.yazar}</strong> {V.rol}</p></header>
      <div className="vk__o">{V.ozet.map(p => <p className="giris" key={p}>{p}</p>)}</div>
      <ol className="vk__yol">{V.yol.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ol>
      <div className="vk__k"><h3>{V.katB}</h3><dl>{V.kat.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div>
      <footer><p>{V.not}</p><p><Bag href="/skillmatch" className="bag">{V.git}</Bag></p></footer>
    </article>)
}

/* Araştırma soruları. Ölçülmemiş sonuç yazılmaz; açık kalan sorular açıkça söylenir. */
export default function Arastirma() {
  const { t } = useSite(), T = t.arasSayfa
  return (
    <div className="rs" data-ton="acik" data-sahne="manifesto">
      <header className="rs__bas"><p className="tk__disiplin">{t.aras.baslik}</p><h1 className="dev">{T.h}</h1><p className="giris">{T.giris}</p></header>
      <section className="rs__soru">
        <div className="rs__iki"><Bel><p className="tk__disiplin">{T.anlam.d}</p><h2 className="buyuk">{T.anlam.h}</h2></Bel><div>{T.anlam.p.map(p => <p className="giris" key={p}>{p}</p>)}<p><Bag href="/skillmatch" className="bag">{T.anlam.git}</Bag></p></div></div>
        <Anlam /><p className="kunye">{t.tek.anlam.not}</p>
      </section>
      <Vaka />
      <section className="rs__soru rs__veri">
        <div className="rs__iki"><Hacim a={1} alt={t.metraj.alt} /><div><p className="tk__disiplin">{T.veri.d}</p><h2 className="buyuk">{T.veri.h}</h2><p className="giris">{T.veri.p}</p><p className="durum">{t.metraj.durum}</p><p><Bag href="/metraj" className="bag">{T.veri.git}</Bag></p></div></div>
        <MetrajTablo />
      </section>
      <section className="rs__ilke" data-ton="koyu"><h2 className="buyuk">{T.ilkeB}</h2><ul>{T.ilke.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ul></section>
      <section className="rs__iki"><div><h2 className="buyuk">{T.acikB}</h2><p>{T.yaz}</p><p><Git sayfa="research" hash="#contact" konu={5} className="dugme">{T.git}</Git></p></div><ul className="rs__sir">{T.acik.map(x => <li key={x}>{x}</li>)}</ul></section>
    </div>
  )
}
