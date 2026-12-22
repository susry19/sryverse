import { useEffect, useMemo, useRef, useState } from 'react'
import { useL } from './lang.js'
import { okTusu, turAc } from './bits.jsx'
import { Match } from './intelligence.jsx'

/* ── Çizgi motifinin açık zemindeki hâlleri (SVG, hareketsiz de anlamlıdır) ── */
const S = Math.sin, kv = (x0, y0, x1, y1) => `M${x0} ${y0}C${((x0 + x1) / 2).toFixed(1)} ${y0} ${((x0 + x1) / 2).toFixed(1)} ${y1.toFixed ? y1.toFixed(1) : y1} ${x1} ${y1.toFixed ? y1.toFixed(1) : y1}`
const CIZ = {
  /* Anla: düz çizgilerin altında beliren biçim */
  anla: () => Array.from({ length: 21 }, (_, i) => { let d = ''; for (let x = 0; x <= 320; x += 8) { const g = Math.exp(-(((x - 165) / 62) ** 2) - ((i - 11) / 5.5) ** 2), h = Math.exp(-(((x - 215) / 30) ** 2) - ((i - 8) / 3.4) ** 2); d += `${x ? 'L' : 'M'}${x} ${(30 + i * 8 - g * 40 - h * 16).toFixed(1)}` } return [d, i === 11] }),
  /* Bağla: bir noktadan birden fazla olasılığa */
  bagla: () => [40, 75, 110, 145, 180].flatMap((y, k) => Array.from({ length: k === 1 ? 6 : 4 }, (_, i) => [kv(24, 110 + (i - 2) * 1.5, 296, y + (i - 2) * 2.6), k === 1])),
  /* Güçlendir: çizgiler insana kadar gelir, yolu insan seçer */
  guclendir: () => [...Array.from({ length: 17 }, (_, i) => [kv(0, 38 + i * 9, 176, 110 + (i - 8) * 1.3), false]), ['M196 110C236 110 246 70 320 66', true], ['M196 110C236 110 246 150 320 154', false, 'k']],
}
export function Cizim({ tur }) {
  const p = useMemo(() => CIZ[tur](), [tur])
  return <svg className="sk-ciz" viewBox="0 0 320 220" aria-hidden="true">{p.map(([d, a, k], i) => <path key={i} d={d} className={a ? 'is-a' : k ? 'is-k' : ''} />)}
    {tur !== 'anla' && <circle cx={tur === 'bagla' ? 24 : 186} cy="110" r="7" />}</svg>
}
/* Tuvaldeki 104 iplik bölüm sınırında kaldığı yerden sürer ve tek noktada toplanır */
function Iplik() {
  const ref = useRef(null), [w, setW] = useState(0)
  useEffect(() => { if (typeof ResizeObserver === 'undefined') return; const o = new ResizeObserver(() => setW(ref.current?.clientWidth || 0)); o.observe(ref.current); return () => o.disconnect() }, [])
  const a = Math.min(3, w / 260), c = w / 2, h = w < 768 ? 138 : 198
  return <svg ref={ref} className="sk-iplik" aria-hidden="true">{w > 0 && Array.from({ length: 104 }, (_, r) => { const x = c + (r - 51.5) * a; return <path key={r} d={`M${x} 0C${x} ${h * 0.55} ${c} ${h * 0.45} ${c} ${h}`} /> })}{w > 0 && <circle cx={c} cy={h + 4} r="4.5" />}</svg>
}

/* ── SkillMatch nedir? ── */
export function What() {
  const L = useL()
  const Y = [
    ['anla', L('Anla', 'Understand'), L('Mesleki deneyimi ve yetkinlikleri, unvanların ve anahtar kelimelerin ötesinde okur. Her çıkarımın özgeçmişteki dayanağını gösterir.', 'Reads professional experience and skills beyond titles and keywords, and shows where in the CV each conclusion comes from.')],
    ['bagla', L('Bağla', 'Connect'), L('İnsanı tek bir ilanla değil, organizasyondaki bütün açık pozisyonlarla birlikte düşünür. Anlamlı ilişkileri öne çıkarır.', 'Considers a person against every open position in the organisation, not a single posting, and brings meaningful links forward.')],
    ['guclendir', L('Güçlendir', 'Empower'), L('Karar verenin önüne sonuç değil, gerekçe koyar. Yolu ekip seçer, sistem hazırlığı yapar.', 'Puts reasoning, not a verdict, in front of the people who decide. The team picks the path; the system does the groundwork.')],
  ]
  return (
    <section id="yaklasim" className="sk-ne sk-ivory" aria-labelledby="sk-ne-h">
      <Iplik />
      <div className="sk-w">
        <div className="sk-ne__t"><h2 id="sk-ne-h">{L('SkillMatch nedir?', 'What is SkillMatch?')}</h2>
          <p>{L('SkillMatch, insanların yetkinliklerini doğru fırsatlarla buluşturmak ve organizasyonların işe alım süreçlerini bütünsel olarak yönetmek için geliştirilmiş, yapay zekâ destekli bir yetenek zekâsı ve işe alım platformudur.', 'SkillMatch is an AI-assisted talent intelligence and recruitment platform, built to bring people’s skills together with the right opportunities and to help organisations manage hiring as a whole.')}</p></div>
        <ol className="sk-uc">{Y.map(y => <li key={y[0]}><Cizim tur={y[0]} /><h3>{y[1]}</h3><p>{y[2]}</p></li>)}</ol>
      </div>
    </section>)
}

/* ── İşe alıma başka bir bakış: karşıtlık → eşleştirme demosu → yolculuk ── */
export function NewWay() {
  const L = useL()
  const K = [
    [L('Başvuruları sıraya dizmek', 'Ranking applications'), L('Adayın başvurmadığı, ama iyi olabileceği pozisyonları da görmek', 'Also seeing the positions a candidate never applied for but could do well')],
    [L('Özgeçmişi taramak', 'Screening CVs'), L('Kadro planından ilk iş gününe kadar bütün operasyonu tek kayıtta birleştirmek', 'Holding the whole operation, from workforce plan to first day, in one record')],
    [L('Bir puan vermek', 'Handing out a score'), L('Puanın neye dayandığını ve neyin henüz bilinmediğini açıkça yazmak', 'Stating what the score rests on, and what is still unknown')],
  ]
  return (
    <section id="platform" className="sk-yeni sk-ivory" aria-labelledby="sk-y-h">
      <div className="sk-w">
        <div className="sk-head">
          <h2 id="sk-y-h">{L(<>İşe alıma <em>başka bir yerden bakmak.</em></>, <>Looking at hiring <em>from somewhere else.</em></>)}</h2>
          <p className="sk-lead">{L('Çoğu işe alım sistemi, gelen başvurunun düzenli ilerlemesi için tasarlanır. SkillMatch bir soru daha sorar: Bu insan için burada başka ne mümkün?', 'Most recruitment systems are designed to keep applications moving in order. SkillMatch asks one more question: what else is possible for this person here?')}</p>
        </div>
        <dl className="sk-kars"><div className="sk-kars__b" aria-hidden="true"><span>{L('Alışılmış yaklaşım', 'The usual approach')}</span><span>{L('SkillMatch yaklaşımı', 'The SkillMatch approach')}</span></div>
          {K.map(k => <div key={k[0]}><dt>{k[0]}</dt><dd>{k[1]}</dd></div>)}</dl>
      </div>
      <Match />
      <Journey />
    </section>)
}

const ASAMA = L => [
  [L('Kadro planı', 'Workforce plan'), L('Açık kadro, plandan görünür.', 'The gap shows up in the plan.'), L('Her otel ve departman için plan, mevcut ve açık kadro yan yana durur. İlan ihtiyacı kimse sormadan belirir.', 'Planned, current and open headcount sit side by side for each hotel and department. The need to hire appears without anyone asking.'), 'kadro'],
  [L('Talep', 'Request'), L('Talep, bağlamıyla açılır.', 'A request opens with its context.'), L('Bütçe, aktif çalışan ve ücret aralığı talebin yanındadır. Havuzda uygun biri varsa sistem ilan açılmadan söyler.', 'Budget, active staff and pay range sit next to the request. If the pool already holds a match, the system says so before you advertise.'), 'kadro'],
  [L('Bütçe', 'Budget'), L('Önce denenir, sonra karar verilir.', 'Try it first, then decide.'), L('“Kasımda dört garson alırsak?” sorusu, gerçek veriye dokunmadan yanıtlanır.', '“What if we hire four waiters in November?” is answered without touching real data.'), 'kadro'],
  [L('Onay', 'Approval'), L('Doğru kişi, doğru sırada onaylar.', 'The right person approves, in the right order.'), L('Bütçe içi talep kısa yoldan geçer. Bütçe dışı talep finansa ve genel müdüre gider. Her karar kayda düşer.', 'In-budget requests take the short route. Out-of-budget ones go to finance and the general manager. Every decision is recorded.'), 'otomasyon'],
  [L('Başvuru', 'Application'), L('Birçok kapı, tek havuz.', 'Many doors, one pool.'), L('Kariyer sitesi, QR başvurusu, ilan siteleri, iç havuz ve referans aynı yerde buluşur. Kaynağı kaybolmaz.', 'Career site, QR walk-ins, job boards, internal pool and referrals meet in one place, source included.'), 'havuz'],
  [L('Eşleştirme', 'Matching'), L('Güçlü yön kanıtıyla, eksik yön açıkça.', 'Strengths with evidence, gaps in plain sight.'), L('Aday yalnızca başvurduğu pozisyonla değil, ona uyabilecek diğerleriyle birlikte değerlendirilir.', 'A candidate is considered not only for the position they applied to, but for others that may suit them.'), 'eslestirme'],
  [L('Mülakat', 'Interview'), L('Her sorunun bir nedeni var.', 'Every question has a reason.'), L('Görüşme planı pozisyona göre hazırlanır. Notu görüşmeci yazar, puanı görüşmeci verir.', 'The plan is prepared for the position. The interviewer writes the notes and gives the score.'), 'mulakat'],
  [L('Teklif', 'Offer'), L('Karar gerekçesiyle kayıtlıdır.', 'The decision is on record, with its reason.'), L('İK ve teknik görüşme kararları aynı kayıtta durur. Teklif aşamasında kimse bilgi aramaz.', 'HR and technical interview decisions live on the same record. Nobody hunts for information at offer time.'), 'karar'],
  [L('İlk iş günü', 'First day'), L('Kayıt işe alımla kapanmaz.', 'The record does not close at hire.'), L('İşe giriş adımları da aynı yerden izlenir.', 'Onboarding steps are followed from the same place.'), 'karar'],
]
function Journey() {
  const L = useL(), A = ASAMA(L), [i, setI] = useState(0), a = A[i]
  return (
    <div className="sk-w sk-yol">
      <h3 className="sk-h">{L(<>Bir ihtiyaçtan, <em>ilk iş gününe.</em></>, <>From a need <em>to a first day.</em></>)}</h3>
      <div role="tablist" className="sk-yol__c" style={{ '--p': i / (A.length - 1) }} aria-label={L('İşe alım aşamaları', 'Hiring stages')}>
        {A.map((x, k) => <button key={k} id={`sk-y${k}`} role="tab" type="button" aria-controls="sk-yp" aria-selected={k === i} tabIndex={k === i ? 0 : -1} className={k < i ? 'is-done' : ''} onKeyDown={okTusu(A.length, i, setI)} onClick={() => setI(k)}>{x[0]}</button>)}
      </div>
      <div id="sk-yp" role="tabpanel" aria-labelledby={`sk-y${i}`} className="sk-yol__p" key={i}>
        <h4>{a[1]}</h4><div><p>{a[2]}</p><button type="button" className="sk-link" onClick={() => turAc(a[3])}>{L('Üründe gör', 'See it in the product')}</button></div>
      </div>
    </div>)
}
