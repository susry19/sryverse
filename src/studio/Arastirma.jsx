import { useState } from 'react'
import { Bag, Bel, Git, useSite } from './Kabuk.jsx'
import TEZ, { PDF } from './tez.js'

const say = (v, dil, n = 1) => v.toLocaleString(dil === 'tr' ? 'tr-TR' : 'en-GB', { minimumFractionDigits: n, maximumFractionDigits: n })

/* Tezdeki 3.2–3.7 numaralı denklemler, birebir */
export function puanla({ s, k, m, b }, gerek = 5) {
  const w = s > 70 ? .85 : .55, taban = s * w + k * (1 - w), kapsama = m / Math.max(1, gerek)
  return { w, taban, kapsama, son: Math.min(taban * kapsama + Math.min(b, 20), 100) }
}
function Hesap({ T, dil }) {
  const [g, setG] = useState({ s: 78, k: 40, m: 4, b: 3 }), r = puanla(g)
  const alan = (k, max, adim = 1) => <label className="hes__g"><span>{T[k]}</span><output>{k === 'm' ? `${g.m} / 5` : g[k]}</output><input type="range" min="0" max={max} step={adim} value={g[k]} onChange={e => setG(x => ({ ...x, [k]: +e.target.value }))} />{k === 's' && <i className="hes__esik" aria-hidden="true" />}</label>
  return (
    <div className="hes">
      <div className="hes__sol">{alan('s', 100)}{alan('k', 100)}{alan('m', 5)}{alan('b', 20)}</div>
      <div className="hes__sag">
        <p className="hes__son"><span>{T.son}</span><output aria-live="polite">{say(r.son, dil)}</output></p>
        <div className="hes__pay" aria-hidden="true"><i style={{ width: `${g.s * r.w * r.kapsama}%` }} /><i style={{ width: `${g.k * (1 - r.w) * r.kapsama}%` }} /><i style={{ width: `${Math.min(g.b, 100 - r.taban * r.kapsama)}%` }} /></div>
        <dl><div><dt>{T.w}</dt><dd>w = {say(r.w, dil, 2)}</dd></div><div><dt>{T.t}</dt><dd>{g.s} × {say(r.w, dil, 2)} + {g.k} × {say(1 - r.w, dil, 2)} = {say(r.taban, dil)}</dd></div><div><dt>{T.c}</dt><dd>{g.m} / 5 = {say(r.kapsama, dil, 2)}</dd></div></dl>
        <p>{T.esik}</p>
      </div>
      <p className="kunye">{T.not}</p>
    </div>
  )
}

export default function Arastirma() {
  const { dil } = useSite(), T = TEZ[dil]
  return (
    <div className="rs" data-ton="acik" data-sahne="manifesto">
      <header className="rs__bas"><p className="tk__disiplin">{T.tur}</p><h1 className="buyuk">{T.ad}</h1>
        <dl>{T.kunye.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></header>
      <section className="rs__iki"><h2 className="orta">{T.ozetB}</h2><div>{T.ozet.map(p => <p className="giris" key={p}>{p}</p>)}</div></section>
      <section className="rs__iki"><div><h2 className="orta">{T.probB}</h2><p>{T.probG}</p></div><dl className="rs__liste">{T.prob.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></section>
      <section className="rs__yak" data-ton="koyu"><Bel><h2 className="buyuk">{T.yakB}</h2><p className="giris">{T.yak}</p></Bel><Hesap T={T.hes} dil={dil} /></section>
      <section><h2 className="orta">{T.algB}</h2><ol className="rs__alg">{T.alg.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ol></section>
      <section className="rs__sis"><h2 className="orta">{T.sisB}</h2><p className="giris">{T.sis}</p><ol className="rs__kat">{T.kat.map(([a, b, c]) => <li key={a}><h3>{a}</h3><p className="tekn">{b}</p><p>{c}</p></li>)}</ol></section>
      <section className="rs__son"><h2 className="buyuk">{T.sonB}</h2><p className="giris">{T.son}</p><div>{T.bul.map(([a, l]) => <div key={a}><h3 className="orta">{a}</h3><ul>{l.map(x => <li key={x}>{x}</li>)}</ul></div>)}</div></section>
      <section className="rs__iki"><h2 className="orta">{T.urB}</h2><div><p className="giris">{T.ur}</p><p>{T.urNot}</p><p className="eylem"><Bag href="/skillmatch" className="dugme">{T.urGit}</Bag></p></div></section>
      <section className="rs__iki"><h2 className="orta">{T.sirB}</h2><ul className="rs__sir">{T.sir.map(x => <li key={x}>{x}</li>)}</ul></section>
      <section className="rs__iki"><h2 className="orta">{T.pdfB}</h2><div>{PDF ? <p><a className="dugme" href={PDF.href}>{T.pdfVar}</a></p> : <><p className="giris">{T.pdfYok}</p><p className="eylem"><Git sayfa="research" hash="#contact" konu={5} className="bag">{T.yaz}</Git></p></>}</div></section>
    </div>
  )
}
