import { useEffect, useRef, useState } from 'react'
import { Resim, secili, useSite } from './Kabuk.jsx'
import { Olcek } from './Cizim.jsx'
import { wa } from './baglantilar.js'

/* SkillMatch demo formuyla aynı uç noktaya gider (api/demo.js). Yalnızca açık bir JSON onayı
   başarı sayılır; gönderilemezse yazılanlar durur ve aynı metin WhatsApp'ta sunulur. */
const ADRES = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/demo'
const BOS = { konu: 0, ad: '', sirket: '', eposta: '', mesaj: '', onay: false, web: '' }

export default function Iletisim() {
  const { t } = useSite(), T = t.iletisim
  const [f, setF] = useState(() => ({ ...BOS, konu: secili.konu })), [hata, setHata] = useState({}), [durum, setDurum] = useState('')
  const sonuc = useRef(null), form = useRef(null)
  const yaz = (k) => (e) => { setF(x => ({ ...x, [k]: e.target.value })); if (hata[k]) setHata(h => ({ ...h, [k]: '' })) }
  const metin = `${T.selam}\n\n${T.konular[f.konu]}\n${f.mesaj.trim()}\n\n${[f.ad, f.sirket, f.eposta].map(x => x.trim()).filter(Boolean).join('\n')}`
  useEffect(() => { if (durum && durum !== 'gidiyor') sonuc.current?.focus() }, [durum])

  useEffect(() => { const g = () => setF(x => ({ ...x, konu: secili.konu })); addEventListener('konu', g); return () => { removeEventListener('konu', g); secili.konu = 0 } }, [])

  const gonder = async (e) => {
    e.preventDefault()
    const h = {}
    if (!f.ad.trim()) h.ad = T.hata.ad
    if (!/^\S+@\S+\.\S{2,}$/.test(f.eposta.trim())) h.eposta = T.hata.eposta
    if (!f.mesaj.trim()) h.mesaj = T.hata.mesaj
    if (!f.onay) h.onay = T.hata.onay
    setHata(h)
    const ilk = Object.keys(h)[0]; if (ilk) { form.current.elements[ilk].focus(); return }
    setDurum('gidiyor')
    const { konu, ...alanlar } = f, ab = new AbortController(), z = setTimeout(() => ab.abort(), 15000)
    try {
      const r = await fetch(ADRES, { method: 'POST', signal: ab.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...alanlar, urun: T.konular[konu], kaynak: 'anasayfa', dil: t.dil }) })
      const j = await r.json().catch(() => null) // SPA yönlendirmesi 200 + HTML dönebilir
      if (!r.ok || j?.ok !== true) throw new Error(r.status)
      setDurum('ok'); setF(BOS)
    } catch { setDurum('hata') }
    clearTimeout(z)
  }
  const alan = (k, E, o) => (
    <div className="alan"><label htmlFor={`i-${k}`}>{T[k]}</label><E id={`i-${k}`} name={k} value={f[k]} onChange={yaz(k)} aria-invalid={!!hata[k]} aria-describedby={hata[k] ? `h-${k}` : undefined} {...o} />{hata[k] && <p id={`h-${k}`} className="alan__hata">{hata[k]}</p>}</div>
  )
  return (
    <section id="contact" className="ile" data-ton="koyu" data-sahne="contact">
      <figure className="ile__el"><Olcek /><Resim src="/studio/rodin-el.webp" w={1500} h={1112} alt="" /></figure>
      <div className="ile__ic">
        <h2 className="dev">{T.baslik}</h2>
        <form ref={form} className="form" onSubmit={gonder} noValidate>
          <fieldset><legend>{T.konu}</legend><div className="konular">{T.konular.map((k, i) => <label key={k}><input type="radio" name="konu" checked={f.konu === i} onChange={() => setF(x => ({ ...x, konu: i }))} /><span>{k}</span></label>)}</div></fieldset>
          <div className="form__iki">{alan('ad', 'input', { autoComplete: 'name', maxLength: 120, required: true })}{alan('eposta', 'input', { type: 'email', autoComplete: 'email', maxLength: 200, required: true })}</div>
          {alan('sirket', 'input', { autoComplete: 'organization', maxLength: 160 })}
          {alan('mesaj', 'textarea', { rows: 4, maxLength: 4000, required: true })}
          <input className="gizli-yazi" type="text" name="web" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.web} onChange={yaz('web')} />
          <div className="alan"><label className="form__onay"><input type="checkbox" name="onay" checked={f.onay} onChange={e => { setF(x => ({ ...x, onay: e.target.checked })); setHata(h => ({ ...h, onay: '' })) }} aria-invalid={!!hata.onay} aria-describedby={hata.onay ? 'h-onay' : undefined} /><span>{T.onay}</span></label>{hata.onay && <p id="h-onay" className="alan__hata">{hata.onay}</p>}</div>
          <button className="dugme" disabled={durum === 'gidiyor'}>{durum === 'gidiyor' ? T.gidiyor : T.gonder}</button>
          <div ref={sonuc} tabIndex={-1} role="status" className="form__son">
            {durum === 'ok' && <p>{T.ok}</p>}
            {durum === 'hata' && <p>{T.err} <a href={wa(metin)} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>}
          </div>
          <p className="form__direkt">{T.direkt}: <a href={wa(T.selam)} target="_blank" rel="noopener noreferrer">WhatsApp, +90 531 517 8170</a></p>
        </form>
      </div>
      <p className="kunye ile__kunye">{T.el}</p>
    </section>
  )
}
