import { useEffect, useRef, useState } from 'react'
import { useL } from './lang.js'
import ErrorBoundary from '../ErrorBoundary.jsx'
import Portrait from './Portrait.jsx'
import { Shot, Rise, skGo } from './bits.jsx'

/* ── Ürün vitrini ──
   Yeni ekran eklemek: görseli public/sk/screens/<id>.webp|.avif (+ -760) olarak koyup
   bits.jsx > SHOTS'a boyutunu yazın, ardından ilgili modülün s alanına <id> verin.
   s boşsa modül "ekran demo görüşmesinde gösterilir" der; uydurma ekran çizilmez. */
const MOD = L => [
  ['dashboard', L('Dashboard', 'Dashboard'), L('Bekleyen aday, açık kadro, pipeline ve günün öncelikli işi.', 'Waiting candidates, open headcount, pipeline and today’s priorities.')],
  ['disc', L('Aday 360', 'Candidate 360'), L('Testler, başvurular, notlar ve mülakatlar tek profilde.', 'Tests, applications, notes and interviews in a single profile.')],
  ['karar', L('Karar Merkezi', 'Decision Center'), L('Ön elemeden karara beş adım. Her skorun gerekçesi yazılı.', 'Five steps from screening to decision. Every score has a written reason.')],
  ['plan', L('Mülakat Yönetimi', 'Interview Management'), L('Pozisyona özel sorular, görüşmeci notu ve sesle yazma.', 'Position-specific questions, interviewer notes and dictation.')],
  ['asistan', L('AI Assistant', 'AI Assistant'), L('Yetki kapsamında yanıt, istenince hazır rapor.', 'Answers within your permissions, and reports on request.')],
  ['kadro', L('Pozisyon ve Kadro Yönetimi', 'Position and Workforce Management'), L('Plan, mevcut ve açık kadro. Satırdan ilana tek adım.', 'Planned, current and open headcount. One step from row to job post.')],
  ['', L('Otomasyonlar', 'Automations'), L('Tetikleyici, koşul ve işlemle ilerleyen işe alım akışları.', 'Hiring flows driven by triggers, conditions and actions.')],
  ['rapor', L('Rapor Kitaplığı', 'Report Library'), L('Boyutu ve ölçüyü seçin, rapor sorunuza göre şekillensin.', 'Choose a dimension and a measure; the report follows your question.')],
  ['', L('Setup Center', 'Setup Center'), L('Organizasyon, rol ve süreç ayarlarının yönetildiği kurulum alanı.', 'Where organisation, roles and processes are configured.')],
  ['havuz', L('Aday Havuzu', 'Candidate Pool'), L('Filtre kurmadan, kendi cümlenizle arayın.', 'Search in your own words, no filters required.')],
]
export function Showcase() {
  const L = useL(), M = MOD(L), ray = useRef(null), [i, setI] = useState(0)
  const git = k => { const r = ray.current, e = r.children[Math.max(0, Math.min(M.length - 1, k))]; r.scrollTo({ left: e.offsetLeft - r.children[0].offsetLeft, behavior: 'smooth' }) }
  const olc = () => { const r = ray.current, sol = r.scrollLeft, u = [...r.children].map(e => Math.abs(e.offsetLeft - r.children[0].offsetLeft - sol)); let k = u.indexOf(Math.min(...u)); if (sol + r.clientWidth >= r.scrollWidth - 4) k = M.length - 1; setI(k) }
  return (
    <section id="tur" className="sk-sec sk-deep sk-tur" aria-labelledby="sk-t-h">
      <div className="sk-w sk-tur__h">
        <h2 id="sk-t-h">{L(<>Ürünün içinde<br /><em>dolaşın.</em></>, <>Walk around<br /><em>inside the product.</em></>)}</h2>
        <div className="sk-tur__n"><button type="button" onClick={() => git(i - 1)} disabled={i === 0} aria-label={L('Önceki modül', 'Previous module')}><Ok y={-1} /></button><button type="button" onClick={() => git(i + 1)} disabled={i === M.length - 1} aria-label={L('Sonraki modül', 'Next module')}><Ok y={1} /></button></div>
      </div>
      <div className="sk-w"><nav className="sk-tur__i" aria-label={L('Modüller', 'Modules')}>{M.map((m, k) => <button type="button" key={m[1]} aria-current={k === i ? 'true' : undefined} onClick={() => git(k)}>{m[1]}</button>)}</nav></div>
      <div className="sk-ray" ref={ray} onScroll={olc} tabIndex={0} role="region" aria-label={L('Ürün ekranları', 'Product screens')}>
        {M.map(([s, ad, m]) => (
          <article key={ad} className="sk-mod">
            <div className="sk-mod__s">{s ? <Shot id={s} alt={`SkillMatch ${ad}`} tagOn="dark" sizes="(max-width: 767px) 86vw, 64vw" /> : <div className="sk-mod__b"><p>{L('Bu modülün ekranını demo görüşmesinde canlı gösteriyoruz.', 'We show this module live during the demo call.')}</p><a href="#demo" className="sk-link" onClick={e => { e.preventDefault(); skGo('demo') }}>{L('Demo talep et', 'Request a demo')}</a></div>}</div>
            <h3>{ad}</h3><p>{m}</p>
          </article>))}
      </div>
    </section>)
}
const Ok = ({ y }) => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d={y > 0 ? 'M4 12h16M14 6l6 6-6 6' : 'M20 12H4M10 6l-6 6 6 6'} /></svg>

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
  const L = useL(), F = FILM(L), [i, setI] = useState(0), [oyna, setOyna] = useState(false), [hata, setHata] = useState(false), v = useRef(null)
  const sec = k => { setHata(false); setI(k); setOyna(true) }
  const [id, , ad] = F[i]
  useEffect(() => { if (oyna) v.current?.focus({ preventScroll: true }) }, [oyna, i])
  return (
    <section className="sk-sec sk-deep sk-film" aria-labelledby="sk-f-h">
      <div className="sk-w">
        <h2 id="sk-f-h">{L(<>Dört buçuk dakikada <em>bütün hikâye.</em></>, <>The whole story <em>in four and a half minutes.</em></>)}</h2>
        <div className="sk-film__g">
          <div className="sk-film__v">
            {oyna && !hata ? <video ref={v} key={id} src={`/sk/film/${id}.mp4`} poster={`/sk/film/${id}.webp`} controls autoPlay playsInline onError={() => setHata(true)} aria-label={ad} />
              : <button type="button" onClick={() => { setHata(false); setOyna(true) }} aria-label={L(`${ad}, sesli oynat`, `${ad}, play with sound`)}>
                <img src={`/sk/film/${id}.webp`} srcSet={`/sk/film/${id}-640.webp 640w, /sk/film/${id}.webp 1280w`} sizes="(max-width: 1023px) 94vw, 62vw" width="1280" height="720" alt="" loading="lazy" />
                <span><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" /></svg>{hata ? L('Oynatılamadı, yeniden dene', 'Could not play, try again') : L('Sesli oynat', 'Play with sound')}</span>
              </button>}
          </div>
          <ol>{F.map((f, k) => <li key={f[0]}><button type="button" aria-current={k === i ? 'true' : undefined} onClick={() => sec(k)}><span>{f[2]}</span><time>{f[1]}</time></button></li>)}</ol>
        </div>
        <p className="sk-small">{L('Film Türkçedir. Filmdeki kişiler ve veriler kurgusaldır.', 'The film is in Turkish. People and data shown are fictional.')}</p>
      </div>
    </section>)
}

/* ── Güven, ölçek, sorular ── */
export function Trust() {
  const L = useL()
  const G = [
    [L('Veri ayrımı', 'Data separation'), L('Her organizasyonun verisi birbirinden izole tutulur.', 'Each organisation’s data is kept isolated from the others.')],
    [L('Maskeleme', 'Masking'), L('Ad, telefon ve e-posta gibi kişisel bilgiler yapay zekâya gönderilmeden önce maskelenir.', 'Personal details such as name, phone and email are masked before anything reaches the AI.')],
    [L('Yetkilendirme', 'Permissions'), L('Kimin hangi lokasyonu ve kaydı göreceğini rol belirler. Asistan da aynı kapsamla sınırlıdır.', 'Roles decide who sees which site and record. The assistant is bound by the same scope.')],
    [L('Denetim izi', 'Audit trail'), L('Onay adımları bir kişiye atanır, her karar kayda geçer.', 'Approval steps are assigned to a person and every decision is recorded.')],
    [L('İnsan kontrolü', 'Human control'), L('Öneriler gerekçeleriyle gelir. İlerletme, bekletme ve teklif kararı ekibinizdedir.', 'Suggestions come with reasons. Advancing, holding and offering stay with your team.')],
  ]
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
    <section className="sk-sec sk-ivory" aria-labelledby="sk-tr-h">
      <div className="sk-w">
        <div className="sk-tr">
          <h2 id="sk-tr-h">{L(<>Güven, yapının<br /><em>içinde.</em></>, <>Trust is<br /><em>built in.</em></>)}</h2>
          <dl>{G.map(g => <Rise key={g[0]} className="sk-tr__r"><dt>{g[0]}</dt><dd>{g[1]}</dd></Rise>)}</dl>
        </div>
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
          <h2 id="sk-dm-h">{L(<>Doğru fırsat,<br /><em>doğru soruyla başlar.</em></>, <>The right opportunity<br /><em>starts with a question.</em></>)}</h2>
          <p className="sk-lead">{L('Sürecinizi anlatın, SkillMatch’i kendi senaryonuz üzerinde birlikte açalım.', 'Tell us about your process and we will open SkillMatch on your own scenario.')}</p>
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
