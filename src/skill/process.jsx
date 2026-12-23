import { useEffect, useRef, useState } from 'react'
import { useL } from './lang.js'
import { Acilir, EkranAc, azHareket } from './bits.jsx'
import { Match } from './intelligence.jsx'
import { Decision, OnayYolu } from './operations.jsx'
import { ADAY, KADRO, POS, REQ, eslestir } from './data.js'

/* Tek senaryo: Otel A'nın steward açığı ve Emre D. Dokuz adım tek bir hat üzerindedir.
   Her adım yalnızca kendine gereken arayüz parçasını gösterir; tam ekran isteyene açılır.
   Rakamlar demo ortamının ekranlarından ve data.js'ten gelir. */

/* Tuvaldeki 104 iplik bölüm sınırında kaldığı yerden sürer ve süreç hattında birleşir */
function Iplik() {
  const ref = useRef(null), [w, setW] = useState(0)
  useEffect(() => { if (typeof ResizeObserver === 'undefined') return; const o = new ResizeObserver(() => setW(ref.current?.clientWidth || 0)); o.observe(ref.current); return () => o.disconnect() }, [])
  const a = Math.min(3, w / 260), m = w / 2, c = w < 1024 ? (w < 768 ? 20 : Math.min(72, w * .04)) + 7 : m, h = w < 768 ? 138 : 198
  return <svg ref={ref} className="sk-iplik" aria-hidden="true">{w > 0 && Array.from({ length: 104 }, (_, r) => { const x = m + (r - 51.5) * a; return <path key={r} d={`M${x} 0C${x} ${h * 0.55} ${c} ${h * 0.45} ${c} ${h + 12}`} /> })}</svg>
}

function Kadro() {
  const L = useL(), s = x => x.toLocaleString(L('tr-TR', 'en-GB'), { minimumFractionDigits: 1 })
  return <><table className="sk-kd"><thead><tr><th scope="col">Otel A</th><th scope="col">{L('Açık kadro', 'Open headcount')}</th></tr></thead><tbody>{KADRO.slice(0, 4).map(([a, v]) => <tr key={a} className={a === 'Steward' ? 'is-now' : ''}><th scope="row">{a}</th><td>{s(v)}</td></tr>)}</tbody></table><EkranAc id="kadro" alt={L('Kadro İhtiyaçları tablosu', 'Workforce needs table')} /></>
}
function Talep() {
  const L = useL()
  return <><dl className="sk-tl"><div><dt>{L('Onaylı bütçe', 'Approved budget')}</dt><dd>3 {L('kişi', 'people')}</dd></div><div><dt>{L('Aktif çalışan', 'Active staff')}</dt><dd>1 {L('kişi', 'person')}</dd></div><div className="is-now"><dt>{L('Açılabilecek kadro', 'Can be opened')}</dt><dd>2 {L('kişi', 'people')}</dd></div></dl><EkranAc id="talep" alt={L('Kadro ve ücret görünümü', 'Headcount and pay view')} /></>
}
function Havuz() {
  const L = useL(), d = L(0, 1), ara = ['haccp', 'gece']
  const kim = ADAY.map(a => [a, ara.filter(k => a.cv.some(([, l]) => l.includes(k)))]).filter(x => x[1].length).sort((x, y) => y[1].length - x[1].length)
  return <><div className="sk-hv"><p><span className="sk-hv__q">{L('HACCP bilen, gece vardiyasına uygun steward', 'A steward who knows HACCP and can work nights')}</span></p><ul>{kim.map(([a, k]) => <li key={a.id}><b>{a.ad}</b><span>{k.map(q => REQ[q][d]).join(', ')}</span></li>)}</ul></div><EkranAc id="havuz" alt={L('Aday havuzunda cümleyle arama', 'Searching the pool in a sentence')} /></>
}
function Soru() {
  const L = useL(), r = eslestir(ADAY[0], POS[0])
  return <><figure className="sk-sr"><blockquote>{L('Kimyasal dozajlamayı daha önce hangi sistemle yaptınız?', 'Which system have you used for chemical dosing?')}</blockquote><figcaption>{L('Neden soruluyor? ', 'Why ask? ')}{REQ[r.yok[0]][L(0, 1)]}{L(' özgeçmişin hiçbir bölümünde geçmiyor.', ' does not appear anywhere in the CV.')}</figcaption></figure><EkranAc id="plan" alt={L('Mülakat planı', 'Interview plan')} /></>
}
function Karar() {
  const L = useL()
  return <Acilir ad={L('Karar merkezini deneyin', 'Try the decision center')} kind="demo"><Decision /></Acilir>
}
function Kayit() {
  const L = useL()
  return <><ul className="sk-ky"><li>{L('İK mülakatı', 'HR interview')}<b>{L('Teknik mülakata ilet', 'Send to technical')}</b></li><li>{L('Teknik mülakat', 'Technical interview')}<b>{L('İşe alım için öner', 'Recommend to hire')}</b></li><li className="is-now">{L('Teklif', 'Offer')}<b>{L('Aynı kayıttan hazırlanır', 'Prepared from the same record')}</b></li></ul><EkranAc id="surec" alt={L('Aday süreç kartı, kayıtlı kararlar ve işe giriş takibi', 'Candidate record with decisions and onboarding')} /></>
}
function Giris() {
  const L = useL(), A = [L('Başvuru', 'Applied'), L('Mülakat', 'Interviewed'), L('Teklif', 'Offered'), L('İşbaşı', 'Onboarding'), L('İşe alındı', 'Hired')]
  return <ol className="sk-gr">{A.map(a => <li key={a}>{a}</li>)}</ol>
}

/* [başlık, açıklama, parça, geniş mi, kimlik] */
export const ADIM = L => [
  [L('Kadro planı', 'Workforce plan'), L('İhtiyaç, ilandan önce plandan görünür. Otel A’da iki steward eksik.', 'The need shows in the plan before any job post. Hotel A is two stewards short.'), Kadro],
  [L('Pozisyon talebi', 'Position request'), L('Departman müdürü talebi açar. Bütçe, çalışan sayısı ve ücret aralığı aynı kartta durur.', 'The department manager opens the request. Budget, headcount and pay range share one card.'), Talep],
  [L('Bütçe ve onay', 'Budget and approval'), L('Bütçe içindeyse kısa yol, değilse finans ve genel müdür. Her onay kayda geçer.', 'A short route within budget; finance and the general manager otherwise. Every approval is recorded.'), OnayYolu, 1],
  [L('Başvuru ve aday havuzu', 'Applications and pool'), L('Kariyer sitesi, QR kod, ilan siteleri ve referanslar tek havuzda buluşur. Aradığınız kişiyi cümleyle tarif edersiniz.', 'Career site, QR codes, job boards and referrals meet in one pool. Describe who you need in a sentence.'), Havuz],
  [L('Semantik eşleştirme', 'Semantic matching'), L('Skor adaya değil, aday ile pozisyon arasındaki ilişkiye aittir. Adayı ya da pozisyonu değiştirin; dayanaklar da değişir.', 'The score belongs to the link between a person and a position. Change either one and the evidence changes too.'), Match, 1, 'eslestirme'],
  [L('Mülakat', 'Interview'), L('Eksik kalan nokta, görüşmenin sorusu olur. Notu ve puanı görüşmeci verir.', 'What is missing becomes a question. The interviewer writes the notes and gives the score.'), Soru],
  [L('Karar', 'Decision'), L('Adaylar yan yana gelir. Gerekçe yazılmadan karar kaydedilmez.', 'Candidates stand side by side. No decision is saved without a reason.'), Karar, 1],
  [L('Teklif', 'Offer'), L('İki görüşmenin kararı aynı kayıttadır; teklif sırasında kimse bilgi aramaz.', 'Both interview decisions sit on one record, so nobody searches for information at offer time.'), Kayit],
  [L('İşe giriş', 'Onboarding'), L('Emre’nin kaydı işe alımla kapanmaz. İlk iş gününe kadar olan adımlar buradan izlenir.', 'Emre’s record does not close at hire. The steps up to the first day are followed here.'), Giris],
]

export function Process() {
  const L = useL(), hat = useRef(null)
  /* hat, okunan yere kadar dolar; betik çalışmazsa bütünüyle dolu görünür */
  useEffect(() => {
    if (azHareket()) return
    let raf = 0
    const f = () => { raf = 0; const r = hat.current?.getBoundingClientRect(); if (r) hat.current.style.setProperty('--p', Math.min(1, Math.max(0, (innerHeight * .6 - r.top) / r.height)).toFixed(4)) }
    const i = () => { if (!raf) raf = requestAnimationFrame(f) }
    f(); addEventListener('scroll', i, { passive: true }); addEventListener('resize', i)
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', i); removeEventListener('resize', i) }
  }, [])
  return (
    <section id="surec" className="sk-su sk-ivory" aria-labelledby="sk-su-h">
      <Iplik />
      <div className="sk-w">
        <ol className="sk-hat" ref={hat}>
          <li className="sk-hat__b"><div><h2 id="sk-su-h">{L(<>Bir ihtiyaçtan <em>ilk iş gününe.</em></>, <>From a need <em>to a first day.</em></>)}</h2></div><div><p className="sk-lead">{L('Emre’nin başvurusundan önce, Otel A’da bir ihtiyaç doğdu. İşe alım orada başlar.', 'Before Emre applied, a need appeared at Hotel A. That is where hiring starts.')}</p></div></li>
          {ADIM(L).map(([a, p, P, genis, id]) => <li key={a} id={id} className={genis ? 'is-genis' : ''}><div><h3>{a}</h3><p>{p}</p></div><div><P /></div></li>)}
        </ol>
      </div>
    </section>)
}
