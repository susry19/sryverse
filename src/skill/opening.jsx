import { useRef, useState } from 'react'
import { useTrack, useStack, kapi, yumusa } from '../estate/scroll.js'
import ErrorBoundary from '../ErrorBoundary.jsx'
import Portrait from './Portrait.jsx'
import { Shot, skGo, useSeen } from './bits.jsx'
import { useL } from './lang.js'

/* ── Açılış: çizgiler portreyi kurar, kaydırınca düzleşir ve ürün ekranı sahneye girer ── */
export function Hero() {
  const L = useL(), stack = useStack()
  const iz = useRef(null), flat = useRef(0)
  useTrack(iz, (p) => {
    if (!iz.current) return // sayfadan çıkılırken gelen son kare
    const q = stack ? 0 : p
    flat.current = yumusa(kapi(q, 0.08, 0.6))
    const s = iz.current.style
    s.setProperty('--cik', yumusa(kapi(q, 0.05, 0.34)))
    s.setProperty('--gir', yumusa(kapi(q, 0.22, 0.78)))
    s.setProperty('--son', yumusa(kapi(q, 0.66, 0.86)))
  })
  return (
    <section ref={iz} className="sk-hero" id="ust" data-full="1">
      <div className="sk-hero__st">
        <ErrorBoundary><Portrait flat={flat} /></ErrorBoundary>
        <div className="sk-w sk-hero__t">
          <p className="sk-hero__brand">SkillMatch <span>by SRYVERSE</span></p>
          <h1>{L(<>Her insan,<br />doğru fırsatı<br />hak eder.</>, <>Every person<br />deserves the right<br />opportunity.</>)}</h1>
          <p className="sk-lead">{L('İşe alım operasyonlarını, yetenek keşfini ve insan odaklı kararları tek bir akıllı platformda birleştirin.', 'Bring hiring operations, talent discovery and human-centred decisions together on one intelligent platform.')}</p>
          <div className="sk-acts">
            <a href="#platform" className="sk-btn sk-btn--p" onClick={e => { e.preventDefault(); skGo('platform') }}>{L('SkillMatch’i Keşfet', 'Explore SkillMatch')}</a>
            <a href="#demo" className="sk-btn" onClick={e => { e.preventDefault(); skGo('demo') }}>{L('Demo Talep Et', 'Request a Demo')}</a>
          </div>
        </div>
        <div className="sk-hero__scr">
          <Shot id="dashboard" eager tagOn="dark" sizes="(max-width: 767px) 94vw, 72vw" alt={L('SkillMatch Genel Bakış ekranı: başvurular, kadro doluluğu ve işe alım pipeline’ı', 'SkillMatch overview: applications, staffing level and hiring pipeline')} />
          <p className="sk-hero__cap">{L('Günün işi, tek ekranda.', 'The day’s work, on one screen.')}</p>
        </div>
      </div>
    </section>)
}

/* ── Sahne A: işe alım yolculuğu ── */
const asama = L => [
  { ad: L('Kadro planlama', 'Workforce plan'), h: L('Açık kadro, plandan görünür.', 'The gap shows up in the plan.'), p: L('Her otel ve departman için plan, mevcut ve açık kadro yan yana durur. İlan ihtiyacı satırda belirir.', 'Planned, current and open headcount sit side by side for each hotel and department. The need to hire appears in the row.'), s: 'kadro', a: L('Kadro İhtiyaçları tablosu', 'Workforce needs table') },
  { ad: L('Pozisyon talebi', 'Position request'), h: L('Talep, bağlamıyla açılır.', 'A request opens with its context.'), p: L('Onaylı bütçe, aktif çalışan ve ücret aralığı talebin yanındadır. Havuzda uygun aday varsa sistem ilan açılmadan söyler.', 'Approved budget, active staff and pay range sit next to the request. If the pool already holds a match, the system says so before you advertise.'), s: 'talep', a: L('Kadro ve ücret görünümü ile SkillMatch önerisi', 'Headcount and pay view with a SkillMatch suggestion') },
  { ad: L('Bütçe kontrolü', 'Budget check'), h: L('“Kasımda 4 garson alırsak?”', '“What if we hire 4 waiters in November?”'), p: L('Senaryoyu gerçek veriye dokunmadan deneyin. Dönem sonu FTE ve bütçe farkı anında görünür.', 'Try the scenario without touching real data. Period-end FTE and the budget difference show up at once.'), s: 'simulasyon', a: L('İşe alım simülasyonu', 'Hiring simulation') },
  { ad: L('Onay', 'Approval'), h: L('Talep, bütçesine göre doğru kapıya gider.', 'Budget decides whose desk it reaches.'), p: L('Bütçe içi talep kısa yoldan, bütçe dışı talep finans ve genel müdür onayından geçer. Her karar kayda düşer.', 'In-budget requests take the short route; out-of-budget ones pass finance and the general manager. Every decision is recorded.'), s: 'onay', a: L('Bütçe içi ve bütçe dışı onay zinciri', 'In-budget and out-of-budget approval chains') },
  { ad: L('Başvurular', 'Applications'), h: L('Her kanalın kendi kapısı, tek havuz.', 'Many doors, one pool.'), p: L('Kariyer sitesi, QR kapı başvurusu, ilan siteleri, iç havuz ve referans aynı havuza kaynağıyla birlikte kaydolur.', 'Career site, QR walk-ins, job boards, internal pool and referrals land in the same pool, source included.'), s: 'kaynak', a: L('Kaynaklar ve aday havuzu', 'Sources and candidate pool') },
  { ad: L('Eşleştirme', 'Matching'), h: L('Güçlü yön kanıtıyla, eksik yön açıkça.', 'Strengths with evidence, gaps in plain sight.'), p: L('Skor, aday ile pozisyon arasındaki eşleşmedir. Her maddenin CV’deki dayanağı yanında yazar.', 'The score belongs to the pairing of person and position. Each point cites where it came from in the CV.'), s: 'eslestir', a: L('Pozisyona Eşleştir paneli', 'Match to position panel') },
  { ad: L('Mülakat', 'Interview'), h: L('Her soru, nedeniyle birlikte gelir.', 'Every question comes with its reason.'), p: L('Plan pozisyona göre hazırlanır. Görüşmeci notunu yazar, 1 ile 5 arasında puanlar.', 'The plan is built for the position. The interviewer writes notes and scores from 1 to 5.'), s: 'plan', a: L('Mülakat planı', 'Interview plan') },
  { ad: L('Teklif', 'Offer'), h: L('Kararlar kayıtlı, sıradaki adım belli.', 'Decisions on record, next step clear.'), p: L('İK ve teknik mülakat kararları aynı kayıtta durur. Teklife geçerken kimse bilgi aramaz.', 'HR and technical interview decisions live on the same record. Nobody hunts for information at offer time.'), s: 'surec', a: L('Aday süreç kartı, kayıtlı kararlar', 'Candidate process card with recorded decisions'), odak: '50% 100%' },
  { ad: L('İşe giriş', 'Onboarding'), h: L('Talepten işbaşına, aynı kayıt.', 'From request to first day, one record.'), p: L('Aday işe alındığında süreç kapanmaz; işe giriş adımları aynı yerden izlenir.', 'The process does not end at hire. Onboarding steps are followed from the same place.'), s: 'surec', a: L('Aday süreç kartı, işe giriş takibi', 'Candidate process card, onboarding follow-up'), odak: '0% 40%' },
]
export function Journey() {
  const L = useL(), stack = useStack()
  const iz = useRef(null), [i, setI] = useState(0), [yak, gor] = useSeen(0)
  const S = asama(L), n = S.length
  useTrack(iz, p => {
    iz.current?.style.setProperty('--p', stack ? 1 : kapi(p, 0.02, 0.97))
    if (!stack) setI(Math.min(n - 1, Math.floor(kapi(p, 0.02, 0.98) * n)))
  })
  const git = k => {
    const el = iz.current, top = el.getBoundingClientRect().top + window.scrollY, span = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + span * (0.02 + 0.96 * (k + 0.5) / n), behavior: 'smooth' })
  }
  return (
    <section id="platform" data-full="1" className="sk-jr sk-ivory" aria-labelledby="sk-jr-h">
      <div className="sk-w sk-jr__intro">
        <h2 id="sk-jr-h">{L(<>Bir ihtiyaçtan,<br /><em>ilk iş gününe.</em></>, <>From a need<br /><em>to a first day.</em></>)}</h2>
        <p className="sk-lead">{L('Bilgi her el değiştirdiğinde bir soru kaybolur. SkillMatch’te kayıt el değiştirmez; süreç onun etrafında ilerler.', 'Each time information changes hands, a question gets lost. In SkillMatch the record stays put and the process moves around it.')}</p>
      </div>
      <div ref={iz} className="sk-jr__iz" style={{ '--n': n }}>
        <div className="sk-jr__st" ref={yak}>
          {!stack && (
            <ol className="sk-line" aria-label={L('İşe alım aşamaları', 'Hiring stages')}>
              {S.map((a, k) => <li key={k} className={k === i ? 'is-now' : k < i ? 'is-done' : ''}><button type="button" onClick={() => git(k)} aria-current={k === i ? 'step' : undefined}>{a.ad}</button></li>)}
            </ol>)}
          <div className="sk-w sk-jr__g">
            {S.map((a, k) => (
              <article key={k} className={`sk-step${k === i ? ' is-now' : k < i ? ' is-past' : ''}`} aria-hidden={!stack && k !== i} inert={!stack && k !== i ? '' : undefined}>
                <div className="sk-step__t">
                  {stack && <p className="sk-step__ad">{a.ad}</p>}
                  <h3>{a.h}</h3><p>{a.p}</p>
                </div>
                <div className="sk-step__s" style={{ '--ar': a.odak }}>{(stack || gor || k < 2) && <Shot id={a.s} alt={a.a} eager={!stack} sizes="(max-width: 767px) 94vw, 66vw" />}</div>
              </article>))}
          </div>
        </div>
      </div>
    </section>)
}
