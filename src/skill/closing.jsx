import { useEffect, useRef, useState } from 'react'
import { useL } from './lang.js'
import ErrorBoundary from '../ErrorBoundary.jsx'
import Portrait from './Portrait.jsx'
import { skGo } from './bits.jsx'

/* ── Sorumlu zekâ ── */
export function Responsible() {
  const L = useL()
  const G = [
    [L('Gerekçesi olmayan puan yok', 'No score without a reason'), L('Her eşleşmenin özgeçmişteki dayanağı yanında yazar. Bulunamayan bilgi olumsuz sayılmaz, “doğrulanacak” olarak işaretlenir.', 'Every match shows its evidence from the CV. Missing information is not held against the person; it is marked “to be verified”.')],
    [L('Yalnızca iş için gereken', 'Only what the job requires'), L('Eşleştirme deneyime, yetkinliğe ve pozisyonun gereksinimlerine bakar. Ad, cinsiyet ve fotoğraf değerlendirmeye girmez.', 'Matching looks at experience, skills and the requirements of the position. Name, gender and photo are never part of it.')],
    [L('Son söz ekibinizde', 'Your team has the last word'), L('Hiçbir aday kendiliğinden elenmez veya işe alınmaz. İlerletme, bekletme ve teklif kararını bir insan verir.', 'No candidate is rejected or hired automatically. A person decides to advance, hold or make an offer.')],
    [L('Kişisel veriye saygı', 'Respect for personal data'), L('Ad, telefon ve e-posta yapay zekâya gönderilmeden önce maskelenir. Her organizasyonun verisi ayrı tutulur.', 'Name, phone and email are masked before anything reaches the AI. Each organisation’s data is kept separate.')],
    [L('Herkes kendi alanında', 'Everyone within their scope'), L('Kimin hangi kaydı göreceğini rolü belirler. Asistan da aynı sınırın içinde kalır; onay adımları kayda geçer.', 'Roles decide who sees which record. The assistant stays within the same limits, and approval steps are recorded.')],
  ]
  return (
    <section id="guven" className="sk-so sk-deep" aria-labelledby="sk-so-h">
      <svg className="sk-so__c" viewBox="0 0 1440 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {Array.from({ length: 46 }, (_, i) => { const y = 8 + i * 5.4, z = 130 + (i - 22.5) * 0.9; return <path key={i} d={`M0 ${y}C420 ${y} 620 ${z.toFixed(1)} 1012 ${z.toFixed(1)}`} /> })}
        <circle cx="1040" cy="130" r="11" /><path className="is-a" d="M1052 130C1180 130 1240 78 1440 70" /><path className="is-k" d="M1052 130C1180 130 1240 186 1440 194" />
      </svg>
      <div className="sk-w sk-so__g">
        <div><h2 id="sk-so-h">{L(<>Teknoloji destekler.<br /><em>İnsan karar verir.</em></>, <>Technology supports.<br /><em>People decide.</em></>)}</h2>
          <p className="sk-lead">{L('Bu sayfadaki portre bir metafordur. SkillMatch yüzü veya dış görünüşü analiz etmez; insanı yaptığı iş ve bildikleriyle ele alır.', 'The portrait on this page is a metaphor. SkillMatch does not analyse faces or appearance; it considers people through their work and what they know.')}</p></div>
        <dl>{G.map(g => <div key={g[0]}><dt>{g[0]}</dt><dd>{g[1]}</dd></div>)}</dl>
      </div>
    </section>)
}

/* ── Araştırmadan gerçeğe ──
   Buraya yalnızca doğrulanmış bilgi yazılır. Araştırmanın yapıldığı kurum, tez/yayın adı veya
   tarih netleştiğinde ilk maddeye eklenebilir; o zamana kadar uydurma ayrıntı konmaz. */
export function Research() {
  const L = useL()
  const Y = [
    [L('Araştırma', 'Research'), L('SkillMatch bir özellik listesinden değil, bir araştırma sorusundan doğdu: İnsanların yetkinlikleri ile organizasyonların ihtiyaçları, açıklanabilir bir biçimde nasıl buluşturulur?', 'SkillMatch began not with a feature list but with a research question: how can people’s skills and an organisation’s needs be brought together in a way that can be explained?')],
    [L('Mühendislik', 'Engineering'), L('Soru, SRYVERSE’ün çalışma disipliniyle ele alındı. Önce işe alımın gerçek akışı gözlemlendi ve modellendi, ardından tekrar eden adımlar otomasyona, karar anları insana bırakıldı.', 'The question was taken up with SRYVERSE’s way of working. The real flow of hiring was observed and modelled first; then repeated steps went to automation, and moments of decision stayed with people.')],
    [L('Ürün', 'Product'), L('Bugün kadro planından işe girişe uzanan, çalışan bir platform. Sesli ön görüşme gibi yeni yetenekler ise geliştirilmeye devam ediyor ve yayına alınmadan tamamlanmış gibi sunulmuyor.', 'Today it is a working platform that runs from workforce plan to onboarding. New abilities such as voice pre-interviews are still in development, and are not presented as finished before they are.')],
  ]
  return (
    <section id="arastirma" className="sk-ar sk-ivory" aria-labelledby="sk-ar-h">
      <div className="sk-w">
        <h2 id="sk-ar-h">{L(<>Bir araştırma sorusundan, <em>çalışan bir ürüne.</em></>, <>From a research question <em>to a working product.</em></>)}</h2>
        <svg className="sk-ar__c" viewBox="0 0 1360 200" preserveAspectRatio="none" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => { let d = ''; for (let x = 0; x <= 1360; x += 17) { const k = Math.min(1, Math.max(0, (x - 180) / 760)), z = 1 - k * k * (3 - 2 * k); d += `${x ? 'L' : 'M'}${x} ${(16 + i * 7.3 + z * (Math.sin(x * 0.011 + i * 1.9) * 34 + Math.sin(x * 0.023 + i * 0.7) * 22) * (0.5 + ((i * 7) % 5) / 7)).toFixed(1)}` } return <path key={i} d={d} className={i === 11 ? 'is-a' : ''} vectorEffect="non-scaling-stroke" /> })}
        </svg>
        <ol>{Y.map(y => <li key={y[0]}><h3>{y[0]}</h3><p>{y[1]}</p></li>)}</ol>
      </div>
    </section>)
}

/* ── Tanıtım filmi ── Bölümler ayrı dosyadır; ziyaretçi seçmeden hiçbir video indirilmez. */
const FILM = L => [
  ['film', '4:34', L('Tanıtım filminin tamamı', 'The full film')],
  ['kadro', '0:27', L('Kadro planı ve simülasyon', 'Workforce plan and simulation')],
  ['onay', '0:13', L('Onay zinciri', 'Approval chain')],
  ['havuz', '0:22', L('Cümleyle aday arama', 'Searching in your own words')],
  ['eslestirme', '0:36', L('Gerekçeli eşleştirme', 'Explained matching')],
  ['karar', '0:20', L('Havuz kilidi ve Karar Merkezi', 'Pool lock and Decision Center')],
  ['ongorusme', '0:20', L('Sesli ön görüşme (geliştiriliyor)', 'Voice pre-interview (in development)')],
  ['mulakat', '0:32', L('Mülakat ve Aday 360', 'Interviews and Candidate 360')],
  ['rapor', '0:28', L('Raporlama ve asistan', 'Reporting and assistant')],
]
export function Film() {
  const L = useL(), F = FILM(L), [i, setI] = useState(-1), [hata, setHata] = useState(false), v = useRef(null), dug = useRef(null), sahne = useRef(null)
  const ac = k => { setHata(false); setI(k); const r = sahne.current.getBoundingClientRect(); if (r.top < -40 || r.top > 160) sahne.current.scrollIntoView({ block: 'start' }) }
  const kapat = () => { setI(-1); setTimeout(() => dug.current?.focus(), 30) }
  useEffect(() => { if (i >= 0) v.current?.focus({ preventScroll: true }) }, [i])
  return (
    <section id="film" className="sk-fi" aria-labelledby="sk-f-h">
      <div className="sk-fi__s" ref={sahne}>
        <img className="sk-fi__a" src="/sk/film/afis.webp" srcSet="/sk/film/afis-900.webp 900w, /sk/film/afis.webp 2400w" sizes="100vw" width="2400" height="1350" alt="" loading="lazy" />
        {i >= 0 && !hata ? (
          <div className="sk-fi__v"><video ref={v} key={F[i][0]} src={`/sk/film/${F[i][0]}.mp4`} poster={`/sk/film/${F[i][0]}.webp`} controls autoPlay playsInline onError={() => setHata(true)} aria-label={F[i][2]} /><button type="button" onClick={kapat}>{L('Afişe dön', 'Back to poster')}</button></div>
        ) : (
          <div className="sk-w sk-fi__t">
            <h2 id="sk-f-h">{L(<>Potansiyeli <em>görme sanatı</em></>, <>The art of <em>finding potential</em></>)}</h2>
            <p>{L('Bir işe alım ihtiyacının doğuşundan ilk iş gününe uzanan bir SkillMatch filmi.', 'A SkillMatch film, from the first sign of a need to someone’s first day.')}</p>
            <button type="button" ref={dug} className="sk-fi__o" onClick={() => ac(0)}><i aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></i><span>{hata ? L('Oynatılamadı, yeniden deneyin', 'Could not play, try again') : L('Filmi izle', 'Watch the film')}<small>{L('Sesli, Türkçe', 'With sound, in Turkish')} · {F[0][1]}</small></span></button>
          </div>)}
      </div>
      <div className="sk-w sk-fi__b"><h3>{L('Filmden sahneler', 'Scenes from the film')}</h3>
        <ul>{F.slice(1).map((f, k) => <li key={f[0]}><button type="button" aria-current={i === k + 1 ? 'true' : undefined} onClick={() => ac(k + 1)}>{f[2]}</button></li>)}</ul>
        <p className="sk-small">{L('Filmdeki kişiler ve veriler kurgusaldır.', 'People and data in the film are fictional.')}</p></div>
    </section>)
}

/* ── Paketler ve sorular ── */
export function Details() {
  const L = useL()
  const P = [
    ['Starter', L('Tek lokasyon', 'Single site'), L('5 kullanıcı, 10 aktif pozisyon, ayda 250 CV analizi', '5 users, 10 active positions, 250 CV analyses a month')],
    ['Professional', L('Çok lokasyonlu ekipler', 'Multi-site teams'), L('20 kullanıcı, 5 lokasyon, sınırsız pozisyon, ayda 2.000 CV analizi', '20 users, 5 sites, unlimited positions, 2,000 CV analyses a month')],
    ['Enterprise', L('Kurumsal yapı', 'Enterprise'), L('Esnek kullanıcı ve lokasyon, merkez görünümü, ATS ve HRIS entegrasyonu', 'Flexible users and sites, group view, ATS and HRIS integration')],
  ]
  const S = [
    [L('Mevcut aday havuzumuzu ve kadro planımızı nasıl aktarırız?', 'How do we bring in our existing pool and workforce plan?'), L('CV dosyalarınızı toplu yükleyebilir, kadro planınızı hazır Excel şablonuyla içe aktarabilirsiniz. Pilot sürecinde alan eşleştirmesini birlikte yaparız.', 'Upload CVs in bulk and import the plan with a ready Excel template. During the pilot we map the fields together.')],
    [L('İlan ve aday iletişimi ne kadar otomatik?', 'How automated are job posts and candidate messages?'), L('Sistem ilan metnini ve yetkinlik listesini kadro detaylarından hazırlar, WhatsApp ve e-posta taslağı oluşturur. Göndermeden önce siz düzenler ve onaylarsınız.', 'The system drafts the job post and skill list from position details, plus WhatsApp and email messages. You edit and approve before anything is sent.')],
    [L('Yapay zekâ bir adayı kendi başına eleyebilir mi?', 'Can the AI reject a candidate on its own?'), L('Hayır. Skor bir öneridir ve gerekçesi görünür. Süreçteki her ilerletme veya olumsuz karar bir kullanıcı tarafından verilir.', 'No. The score is a suggestion with visible reasoning. Every step forward or rejection is made by a user.')],
    [L('Pilot süreç nasıl işliyor?', 'How does a pilot work?'), L('Kadro planlama ve işe alım akışınızı birlikte inceler, sınırlı sayıda pozisyonla başlarız. Aktarım, eğitim ve uyarlamayı biz yürütürüz.', 'We review your planning and hiring flow together, then start with a limited number of positions. We handle import, training and setup.')],
  ]
  return (
    <section className="sk-sec sk-ivory" aria-label={L('Paketler ve sorular', 'Plans and questions')}>
      <div className="sk-w">
        <div className="sk-pl"><h3>{L('Ekibiniz neredeyse, oradan başlayın.', 'Start from where your team is.')}</h3>
          <ul>{P.map(p => <li key={p[0]}><b>{p[0]}</b><span>{p[1]}</span><p>{p[2]}</p></li>)}</ul>
          <a className="sk-link" href="#demo" onClick={e => { e.preventDefault(); skGo('demo') }}>{L('Kapsamı birlikte belirleyelim', 'Let’s define the scope together')}</a></div>
        <div className="sk-fq"><h3>{L('Merak edilenler', 'Common questions')}</h3><div>{S.map(s => <details key={s[0]}><summary>{s[0]}</summary><p>{s[1]}</p></details>)}</div></div>
      </div>
    </section>)
}

/* ── Demo formu ── */
const UC = import.meta.env.VITE_DEMO_ENDPOINT || '/api/demo'
const BOS = { ad: '', sirket: '', eposta: '', sektor: '', mesaj: '', onay: false, web: '' }
const EP = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
function Alan({ k, etiket, f, err, set, busy, as: T = 'input', children, ...r }) {
  return (
    <div className="sk-f"><label htmlFor={`skf-${k}`}>{etiket}</label>
      <T id={`skf-${k}`} name={k} value={f[k]} onChange={e => set(k, e.target.value)} disabled={busy} required aria-invalid={!!err[k]} aria-describedby={err[k] ? `skf-${k}-e` : undefined} {...r}>{children}</T>
      {err[k] && <p id={`skf-${k}-e`} className="sk-err">{err[k]}</p>}</div>)
}
export function Demo() {
  const L = useL(), [f, setF] = useState(BOS), [denendi, setDenendi] = useState(false), [d, setD] = useState('idle'), sonuc = useRef(null), duz = useRef(0.0)
  const bak = x => {
    const e = {}
    if (!x.ad.trim()) e.ad = L('Adınızı ve soyadınızı yazın.', 'Enter your full name.')
    if (!x.sirket.trim()) e.sirket = L('Şirket adını yazın.', 'Enter your company.')
    if (!EP.test(x.eposta.trim())) e.eposta = L('Geçerli bir kurumsal e-posta yazın.', 'Enter a valid work email.')
    if (!x.sektor) e.sektor = L('Sektörünüzü seçin.', 'Choose your industry.')
    if (!x.mesaj.trim()) e.mesaj = L('İhtiyacınızı kısaca yazın.', 'Tell us briefly what you need.')
    if (!x.onay) e.onay = L('Size dönebilmemiz için onayınız gerekli.', 'We need your consent to get back to you.')
    return e
  }
  const err = denendi ? bak(f) : {}, busy = d === 'busy'
  const set = (k, v) => setF(x => ({ ...x, [k]: v }))
  const wa = 'https://wa.me/905315178170?text=' + encodeURIComponent(L(`Merhaba, SkillMatch demo talebi.\nAd Soyad: ${f.ad}\nŞirket: ${f.sirket}\nE-posta: ${f.eposta}\nSektör: ${f.sektor}\nİhtiyaç: ${f.mesaj}`, `Hello, SkillMatch demo request.\nName: ${f.ad}\nCompany: ${f.sirket}\nEmail: ${f.eposta}\nIndustry: ${f.sektor}\nNeed: ${f.mesaj}`))
  const gonder = async e => {
    e.preventDefault(); setDenendi(true)
    const h = bak(f), ilk = Object.keys(h)[0]
    if (ilk) { document.getElementById(`skf-${ilk}`)?.focus(); return }
    setD('busy')
    const ab = new AbortController(), z = setTimeout(() => ab.abort(), 15000)
    try {
      const r = await fetch(UC, { method: 'POST', signal: ab.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...f, dil: L('tr', 'en'), kaynak: 'skillmatch-demo' }) })
      /* Uç nokta yoksa SPA yönlendirmesi 200 + HTML dönebilir; yalnızca açık JSON onayı başarı sayılır */
      const j = await r.json().catch(() => null)
      setD(r.ok && j?.ok === true ? 'ok' : 'err')
    } catch { setD('err') }
    clearTimeout(z); setTimeout(() => sonuc.current?.focus(), 40)
  }
  const o = { f, err, set, busy }
  const SEK = [L('Otelcilik ve konaklama', 'Hospitality'), L('Yeme içme', 'Food and beverage'), L('Perakende', 'Retail'), L('Üretim', 'Manufacturing'), L('Sağlık', 'Healthcare'), L('Teknoloji', 'Technology'), L('Diğer', 'Other')]
  return (
    <section id="demo" className="sk-demo sk-deep" aria-labelledby="sk-dm-h">
      <div className="sk-w sk-demo__g">
        <div className="sk-demo__l">
          <h2 id="sk-dm-h">{L(<>SkillMatch ile <em>tanışın.</em></>, <>Discover <em>SkillMatch.</em></>)}</h2>
          <p className="sk-lead">{L('Nasıl işe aldığınızı anlatın. SkillMatch’i sizin senaryonuz üzerinden birlikte inceleyelim.', 'Tell us how you hire. We will walk through SkillMatch together on your own scenario.')}</p>
          <p className="sk-demo__w">{L('Yazışmayı tercih ederseniz', 'If you would rather write')}: <a className="sk-link" href="https://wa.me/905315178170" target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
          <div className="sk-demo__p"><ErrorBoundary><Portrait flat={duz} cx={0.22} cxM={0.5} size={0.96} sizeM={0.96} ilk={1} /></ErrorBoundary></div>
        </div>
        {d === 'ok' ? <div className="sk-form sk-form--ok" ref={sonuc} tabIndex={-1} role="status"><h3>{L('Talebiniz bize ulaştı.', 'We received your request.')}</h3><p>{L(`Teşekkürler ${f.ad}. ${f.eposta} adresinden size döneceğiz.`, `Thank you, ${f.ad}. We will reply to ${f.eposta}.`)}</p></div> : (
          <form className="sk-form" onSubmit={gonder} noValidate>
            <Alan {...o} k="ad" etiket={L('Ad Soyad', 'Full name')} autoComplete="name" maxLength={120} />
            <Alan {...o} k="sirket" etiket={L('Şirket', 'Company')} autoComplete="organization" maxLength={160} />
            <Alan {...o} k="eposta" etiket={L('Kurumsal e-posta', 'Work email')} type="email" autoComplete="email" maxLength={200} />
            <Alan {...o} k="sektor" etiket={L('Sektör', 'Industry')} as="select"><option value="">{L('Seçin', 'Select')}</option>{SEK.map(s => <option key={s}>{s}</option>)}</Alan>
            <Alan {...o} k="mesaj" etiket={L('İhtiyaç / mesaj', 'Need / message')} as="textarea" rows={4} maxLength={4000} />
            <input className="sk-hp" type="text" name="web" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.web} onChange={e => set('web', e.target.value)} />
            <div className="sk-f sk-f--c"><label><input id="skf-onay" type="checkbox" checked={f.onay} disabled={busy} onChange={e => set('onay', e.target.checked)} aria-invalid={!!err.onay} aria-describedby={err.onay ? 'skf-onay-e' : undefined} /><span>{L('Bilgilerimin demo talebime dönüş yapılması amacıyla işlenmesini kabul ediyorum.', 'I agree to my details being processed so you can respond to this request.')}</span></label>{err.onay && <p id="skf-onay-e" className="sk-err">{err.onay}</p>}</div>
            <button type="submit" className="sk-btn sk-btn--p" disabled={busy} aria-busy={busy}>{busy ? L('Gönderiliyor', 'Sending') : L('Demo Talep Et', 'Request a Demo')}</button>
            <div ref={sonuc} tabIndex={-1} aria-live="assertive" className="sk-form__s">{d === 'err' && <><p>{L('Talebiniz gönderilemedi. Yazdıklarınız duruyor; yeniden deneyin veya aynı bilgileri WhatsApp’tan iletin.', 'Your request was not sent. Your answers are still here; try again or send the same details on WhatsApp.')}</p><a className="sk-link" href={wa} target="_blank" rel="noopener noreferrer">{L('WhatsApp ile gönder', 'Send on WhatsApp')}</a></>}</div>
          </form>)}
      </div>
      <p className="sk-w sk-small sk-demo__c">{L('Portre çizgileri', 'Portrait lines')}: “Infinite, 3D Head Scan”, Lee Perry-Smith, <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer">CC BY 3.0</a>, {L('uyarlanmıştır. Gerçek bir adayı temsil etmez.', 'adapted. Does not depict a real candidate.')}</p>
    </section>)
}
