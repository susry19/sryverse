import { useEffect, useRef, useState } from 'react'
import { Resim, useSite } from './Kabuk.jsx'
import { wa } from './baglantilar.js'

/* Gönderim adresi tanımlıysa (VITE_CONTACT_ENDPOINT) form oraya JSON olarak gider ve
   ancak sunucu onaylarsa "ulaştı" denir. Tanımlı değilse mesaj WhatsApp'ta hazırlanır;
   ziyaretçiye gönderilmemiş bir mesaj asla gönderilmiş gibi gösterilmez. */
const ADRES = import.meta.env.VITE_CONTACT_ENDPOINT || import.meta.env.VITE_DEMO_ENDPOINT || ''

export default function Iletisim() {
  const { t } = useSite(), T = t.iletisim
  const [f, setF] = useState({ konu: 0, ad: '', eposta: '', mesaj: '' }), [hata, setHata] = useState({}), [durum, setDurum] = useState(''), [kopya, setKopya] = useState(false)
  const sonuc = useRef(null), form = useRef(null)
  const yaz = (k) => (e) => { setF(x => ({ ...x, [k]: e.target.value })); if (hata[k]) setHata(h => ({ ...h, [k]: '' })) }
  const metin = `${T.selam}\n\n${T.konular[f.konu]}\n${f.mesaj.trim()}\n\n${f.ad.trim()}${f.eposta.trim() ? `\n${f.eposta.trim()}` : ''}`
  useEffect(() => { if (durum && durum !== 'gidiyor') sonuc.current?.focus() }, [durum])

  const gonder = async (e) => {
    e.preventDefault()
    const h = {}
    if (!f.ad.trim()) h.ad = T.hata.ad
    if ((ADRES || f.eposta.trim()) && !/^\S+@\S+\.\S{2,}$/.test(f.eposta.trim())) h.eposta = T.hata.eposta
    if (!f.mesaj.trim()) h.mesaj = T.hata.mesaj
    setHata(h)
    const ilk = Object.keys(h)[0]; if (ilk) { form.current.elements[ilk].focus(); return }
    if (!ADRES) { window.open(wa(metin), '_blank', 'noopener'); setDurum('wa'); return }
    setDurum('gidiyor')
    try {
      const r = await fetch(ADRES, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...f, konu: T.konular[f.konu], kaynak: 'sryverse.com', dil: t.dil }) })
      if (!r.ok) throw new Error(r.status)
      setDurum('ok'); setF({ konu: 0, ad: '', eposta: '', mesaj: '' })
    } catch { setDurum('hata') }
  }
  const kopyala = async () => { try { await navigator.clipboard.writeText(metin); setKopya(true) } catch { setKopya(false) } }
  const alan = (k, E, o) => (
    <div className="alan"><label htmlFor={`i-${k}`}>{T[k]}</label><E id={`i-${k}`} name={k} value={f[k]} onChange={yaz(k)} aria-invalid={!!hata[k]} aria-describedby={hata[k] ? `h-${k}` : undefined} {...o} />{hata[k] && <p id={`h-${k}`} className="alan__hata">{hata[k]}</p>}</div>
  )
  return (
    <section id="contact" className="ile" data-ton="koyu" data-sahne="contact">
      <figure className="ile__el"><Resim src="/studio/rodin-el.webp" w={1500} h={1112} alt="" /></figure>
      <div className="ile__ic">
        <h2 className="dev">{T.baslik}</h2>
        <form ref={form} className="form" onSubmit={gonder} noValidate>
          <fieldset><legend>{T.konu}</legend><div className="konular">{T.konular.map((k, i) => <label key={k}><input type="radio" name="konu" checked={f.konu === i} onChange={() => setF(x => ({ ...x, konu: i }))} /><span>{k}</span></label>)}</div></fieldset>
          <div className="form__iki">{alan('ad', 'input', { autoComplete: 'name', required: true })}{alan('eposta', 'input', { type: 'email', autoComplete: 'email', required: !!ADRES })}</div>
          {alan('mesaj', 'textarea', { rows: 4, required: true })}
          <button className="dugme" disabled={durum === 'gidiyor'}>{durum === 'gidiyor' ? T.gidiyor : ADRES ? T.gonder : T.gonderWa}</button>
          <p className="form__not">{ADRES ? T.not : T.notWa}</p>
          <div ref={sonuc} tabIndex={-1} role="status" className="form__son">
            {durum === 'ok' && <p>{T.ok}</p>}
            {durum === 'hata' && <p>{T.err} <a href={wa(metin)} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>}
            {durum === 'wa' && <p>{T.okWa} <a href={wa(metin)} target="_blank" rel="noopener noreferrer">{T.tekrar}</a> <button type="button" onClick={kopyala}>{kopya ? T.kopyalandi : T.kopya}</button></p>}
          </div>
          <p className="form__direkt">{T.direkt}: <a href={wa(T.selam)} target="_blank" rel="noopener noreferrer">WhatsApp, +90 531 517 8170</a></p>
        </form>
      </div>
      <p className="kunye ile__kunye">{T.el}</p>
    </section>
  )
}
