import { useEffect, useRef, useState } from 'react'
import { useL } from './lang.js'
import ErrorBoundary from '../ErrorBoundary.jsx'
import { Shot, okTusu, azHareket, skGo } from './bits.jsx'
import { Assistant, Voice } from './intelligence.jsx'
import { Decision, Enterprise, Automation } from './operations.jsx'

/* ── Uygulamada zekâ: bağlantılı ürün turu ──
   Modül: [id, ad, başlık, açıklama, görünümler, sonraki modüle geçiş cümlesi]
   Görünüm: ekran için [ad, SHOTS kimliği, alt metin], etkileşimli demo için [ad, bileşen, zemin].
   Yeni ekran eklemek: görseli public/sk/screens/ altına koyun, bits.jsx > SHOTS'a yazın. */
const MOD = L => {
  const ek = L('Ekran', 'Screen'), dn = L('Deneyin', 'Try it')
  return [
    ['kadro', L('Kadro planlama', 'Workforce planning'), L('İhtiyaç, ilandan önce görünür.', 'The need appears before the job post.'), L('Plan, mevcut ve açık kadro aynı tabloda durur. Yeni bir işe alımın bütçeye etkisi, karar verilmeden önce denenebilir.', 'Planned, current and open headcount share one table. The budget effect of a hire can be tested before anyone decides.'),
      [[L('Kadro tablosu', 'Workforce table'), 'kadro', L('Kadro İhtiyaçları tablosu', 'Workforce needs table')], [L('Talep', 'Request'), 'talep', L('Kadro ve ücret görünümü ile SkillMatch önerisi', 'Headcount and pay view with a SkillMatch suggestion')], [L('Simülasyon', 'Simulation'), 'simulasyon', L('İşe alım simülasyonu', 'Hiring simulation')]],
      L('İhtiyaç belli. Peki havuzda kim var?', 'The need is clear. Who is already in the pool?')],
    ['havuz', L('Aday havuzu', 'Candidate pool'), L('Aramak yerine tarif edin.', 'Describe, instead of searching.'), L('Aradığınız kişiyi kendi cümlenizle anlatın. Bütün kanallardan gelen başvurular, kaynağıyla birlikte aynı havuzdadır.', 'Describe the person in your own words. Applications from every channel sit in the same pool, with their source.'),
      [[L('Cümleyle arama', 'Search in a sentence'), 'havuz', L('Aday havuzunda cümleyle arama', 'Natural language search in the candidate pool')], [L('Kaynaklar', 'Sources'), 'kaynak', L('Başvuru kaynakları ve aday havuzu', 'Application sources and candidate pool')]],
      L('Bir aday buldunuz. Hangi pozisyonlara uyar?', 'You found someone. Which positions suit them?')],
    ['eslestirme', L('Aday eşleştirme', 'Matching'), L('Başvurmadığı pozisyonlar da masada.', 'Positions they never applied for are on the table too.'), L('Sistem uygun pozisyonları gerekçesiyle önerir. Güçlü yönler kanıtıyla, eksikler doğrulanacak başlıklar olarak görünür.', 'The system suggests suitable positions with reasons. Strengths come with evidence, gaps as points to verify.'),
      [[L('Önerilen pozisyonlar', 'Suggested positions'), 'eslestir', L('Pozisyona Eşleştir paneli', 'Match to position panel')], [L('Öneri akışı', 'Suggestion flow'), 'oneri', L('Aday için pozisyon önerisi', 'Position suggestion for a candidate')]],
      L('Merak ettiğinizi doğrudan sorun.', 'Ask what you want to know.')],
    ['asistan', L('AI Assistant', 'AI Assistant'), L('Veriyi aramayın, sorun.', 'Do not search for data. Ask.'), L('Asistan yalnızca yetkiniz kapsamındaki kayıtlarla yanıt verir. Bir işlem gerekiyorsa önce onayınızı ister.', 'The assistant answers only from records within your permissions. If an action is needed, it asks for your approval first.'),
      [[dn, Assistant, 'koyu'], [ek, 'asistan', L('SkillMatch AI Asistan', 'SkillMatch AI Assistant')]],
      L('Kısa liste hazır. Görüşmeye geçelim.', 'The shortlist is ready. On to the interview.')],
    ['mulakat', L('Mülakat', 'Interviews'), L('Her soru, nedeniyle birlikte gelir.', 'Every question comes with its reason.'), L('Görüşme planı pozisyona göre hazırlanır. Görüşmeci notunu yazar ve puanını kendisi verir.', 'The plan is prepared for the position. Interviewers write their own notes and give their own scores.'),
      [[L('Mülakat planı', 'Interview plan'), 'plan', L('Mülakat planı', 'Interview plan')], [L('Sesli ön görüşme', 'Voice pre-interview'), Voice, 'derin']],
      L('Görüşmeler bitti. Karar anı.', 'The interviews are done. Time to decide.')],
    ['karar', L('Karar merkezi', 'Decision center'), L('Bütün bilgi yan yana, karar sizde.', 'Everything side by side. The decision is yours.'), L('Adayları karşılaştırın, gerekçeleri okuyun, kendi puanınızı verin. Gerekçe yazılmadan karar kaydedilmez.', 'Compare candidates, read the reasons, add your own scores. No decision is saved without a written reason.'),
      [[dn, Decision, 'acik'], [L('Beş adım', 'Five steps'), 'karar', L('Karar Merkezi, ön elemeden karara', 'Decision Center, from screening to decision')], [L('Aday süreci', 'Candidate record'), 'surec', L('Aday süreç kartı, kayıtlı kararlar ve işe giriş takibi', 'Candidate record with decisions and onboarding')]],
      L('Karardan sonra işler kendiliğinden ilerlesin.', 'After the decision, let things move.')],
    ['otomasyon', L('Otomasyon', 'Automation'), L('Tekrar eden adımlar kendiliğinden ilerler.', 'Repeated steps move on their own.'), L('Bir akış seçin ve izleyin. Karar gereken yerde akış durur ve bir insanı bekler.', 'Choose a flow and follow it. Where a decision is needed, it stops and waits for a person.'),
      [[L('Akış', 'Flow'), Automation, 'koyu'], [L('Onay zinciri', 'Approval chain'), 'onay', L('Bütçe içi ve bütçe dışı onay zinciri', 'In-budget and out-of-budget approval chains')]],
      L('Bütün resme bir adım geriden bakın.', 'Step back and see the whole picture.')],
    ['analitik', L('Analitik', 'Analytics'), L('Günün işi ve dönemin resmi.', 'The day’s work and the bigger picture.'), L('Genel bakış, bekleyen adayları ve açık kadroyu gösterir. Raporlar, seçtiğiniz boyuta ve ölçüye göre hazırlanır.', 'The overview shows waiting candidates and open headcount. Reports follow the dimension and measure you choose.'),
      [[L('Genel bakış', 'Overview'), 'dashboard', L('SkillMatch Genel Bakış ekranı', 'SkillMatch overview screen')], [L('Raporlar', 'Reports'), 'rapor', L('Rapor Kitaplığı', 'Report Library')]],
      L('Birden fazla lokasyonunuz mu var?', 'More than one site?')],
    ['kurumsal', L('Kurumsal yapı', 'Group structure'), L('Tek grup, çok lokasyon, net sınırlar.', 'One group, many sites, clear boundaries.'), L('Rolü değiştirin; kapsam dışındaki kayıtlar kapanır. Organizasyon, rol ve süreç ayarları Setup Center’dan yapılır; bu ekranı demo görüşmesinde canlı gösteriyoruz.', 'Change the role and records outside its scope close. Organisation, roles and processes are set in the Setup Center, which we show live in the demo.'),
      [[dn, Enterprise, 'inci']], ''],
  ]
}
export function Tour() {
  const L = useL(), M = MOD(L), [i, setI] = useState(0), [g, setG] = useState(0)
  const sahne = useRef(null), sek = useRef(null)
  const sec = k => { setI(k); setG(0) }
  useEffect(() => { const f = e => { const k = MOD((x) => x).findIndex(m => m[0] === e.detail); if (k >= 0) { setI(k); setG(0) } }; window.addEventListener('sk-tur', f); return () => window.removeEventListener('sk-tur', f) }, [])
  /* dar ekranda seçili sekme şeritte görünür kalsın */
  useEffect(() => { const s = sek.current, b = s?.children[i]; if (s && s.scrollWidth > s.clientWidth) s.scrollTo({ left: b.offsetLeft - 20, behavior: azHareket() ? 'auto' : 'smooth' }) }, [i])
  const m = M[i], v = m[4][Math.min(g, m[4].length - 1)], Bil = typeof v[1] === 'string' ? null : v[1]
  const ileri = () => { sec(i + 1); const y = sahne.current.getBoundingClientRect().top + window.scrollY - 112; window.scrollTo({ top: y, behavior: azHareket() ? 'auto' : 'smooth' }) }
  return (
    <section id="tur" className="sk-tu sk-pearl" aria-labelledby="sk-t-h">
      <div className="sk-w">
        <div className="sk-head">
          <h2 id="sk-t-h">{L(<>Düşünceden, <em>gündelik işe.</em></>, <>From idea <em>to everyday work.</em></>)}</h2>
          <p className="sk-lead">{L('Aşağıda ürünün kendisi var. Bir modülden başlayın, işin doğal akışını izleyin; işaretli alanlarda kendiniz deneyin.', 'Below is the product itself. Start with a module, follow the natural course of the work, and try things where you can.')}</p>
        </div>
        <div className="sk-tu__g" ref={sahne}>
          <div role="tablist" aria-label={L('Ürün modülleri', 'Product modules')} aria-orientation="vertical" className="sk-tu__m" ref={sek}>
            {M.map((x, k) => <button key={x[0]} id={`sk-tm${k}`} role="tab" type="button" aria-controls="sk-tp" aria-selected={k === i} tabIndex={k === i ? 0 : -1} onKeyDown={okTusu(M.length, i, sec)} onClick={() => sec(k)}>{x[1]}</button>)}
          </div>
          <div id="sk-tp" role="tabpanel" aria-labelledby={`sk-tm${i}`} className="sk-tu__p">
            <div className="sk-tu__b"><div><h3>{m[2]}</h3><p>{m[3]}</p></div>
              {m[4].length > 1 && <div className="sk-tu__v" role="group" aria-label={L('Görünüm', 'View')}>{m[4].map((x, k) => <button key={x[0]} type="button" aria-pressed={k === g} onClick={() => setG(k)}>{x[0]}</button>)}</div>}</div>
            <ErrorBoundary key={m[0] + g} fallback={<p className="sk-tu__e">{L('Bu görünüm açılamadı. Diğer modüller çalışmaya devam ediyor.', 'This view could not open. The other modules still work.')}</p>}>
              {Bil ? <div className={`sk-tu__d is-${v[2]}`}><Bil /></div> : <Shot id={v[1]} alt={v[2]} eager className="sk-tu__s" sizes="(max-width: 1023px) 94vw, 76vw" />}
            </ErrorBoundary>
            {m[5] ? <button type="button" className="sk-tu__i" onClick={ileri}><span>{m[5]}</span><b>{M[i + 1][1]}</b></button>
              : <a href="#demo" className="sk-tu__i" onClick={e => { e.preventDefault(); skGo('demo') }}><span>{L('Kendi yapınız üzerinden görmek ister misiniz?', 'Would you like to see it on your own structure?')}</span><b>{L('Demo talep et', 'Request a demo')}</b></a>}
          </div>
        </div>
      </div>
    </section>)
}
