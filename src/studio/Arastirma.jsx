import { Bag, Bel, Git, useSite } from './Kabuk.jsx'
import { Anlam, Hacim, MetrajTablo } from './Teknoloji.jsx'

/* Araştırma soruları. Ölçülmemiş sonuç yazılmaz; açık kalan sorular açıkça söylenir. */
export default function Arastirma() {
  const { t } = useSite(), T = t.arasSayfa
  return (
    <div className="rs" data-ton="acik" data-sahne="manifesto">
      <header className="rs__bas"><p className="tk__disiplin">{t.aras.baslik}</p><h1 className="dev">{T.h}</h1><p className="giris">{T.giris}</p></header>
      <section className="rs__soru">
        <div className="rs__iki"><Bel><p className="tk__disiplin">{T.anlam.d}</p><h2 className="buyuk">{T.anlam.h}</h2></Bel><div>{T.anlam.p.map(p => <p className="giris" key={p}>{p}</p>)}<p><Bag href="/skillmatch" className="bag">{T.anlam.git}</Bag></p></div></div>
        <Anlam yalin /><p className="kunye">{t.tek.anlam.not}</p>
      </section>
      <section className="rs__soru rs__veri">
        <div className="rs__iki"><Hacim a={1} alt={t.metraj.alt} /><div><p className="tk__disiplin">{T.veri.d}</p><h2 className="buyuk">{T.veri.h}</h2><p className="giris">{T.veri.p}</p><p className="durum">{t.metraj.durum}</p><p><Bag href="/metraj" className="bag">{T.veri.git}</Bag></p></div></div>
        <MetrajTablo />
      </section>
      <section className="rs__ilke" data-ton="koyu"><h2 className="buyuk">{T.ilkeB}</h2><ul>{T.ilke.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ul></section>
      <section className="rs__iki"><div><h2 className="buyuk">{T.acikB}</h2><p>{T.yaz}</p><p><Git sayfa="research" hash="#contact" konu={5} className="dugme">{T.git}</Git></p></div><ul className="rs__sir">{T.acik.map(x => <li key={x}>{x}</li>)}</ul></section>
    </div>
  )
}
