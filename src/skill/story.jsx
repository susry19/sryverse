import { useRef, useState } from 'react'
import ErrorBoundary from '../ErrorBoundary.jsx'
import Lines from './Lines.jsx'
import { skGo } from './bits.jsx'
import { useL } from './lang.js'

/* Açılış ve Emre'nin hikâyesi. İkisi tek tuvalin (Lines) üzerindedir: portre çizgileri özgeçmişin
   çevresinde halkalara, sonra yetenek haritasının bağlarına, en sonda süreç hattına dönüşür.
   Aday, data.js'teki kurgusal Emre D.'dir; sayfanın geri kalanı aynı kişiyi izler. */
const BECERI = L => [L('HACCP ve hijyen', 'HACCP and hygiene'), L('Makine kullanımı', 'Machine operation'), L('Vardiya planlama', 'Shift planning'), L('Gece çalışması', 'Night work'), L('Mutfak düzeni', 'Kitchen routine')]
const FIRSAT = L => [
  { ad: L('Vardiya sorumlusu', 'Shift supervisor'), b: [2, 3, 0], m: L('İki yıldır gece ekibinin planını Emre yapıyor. Unvanında yazmıyor, deneyiminde yazıyor.', 'Emre has planned the night team for two years. It is not in the title; it is in the experience.'), d: L('Ekip yönetme isteği ve deneyimi', 'Interest and experience in leading a team') },
  { ad: L('Hijyen sorumlusu', 'Hygiene supervisor'), b: [0, 4], m: L('HACCP kurallarını sekiz yıldır her gün uyguluyor. Bu bilgi başka bir masada da değerli.', 'Eight years of applying HACCP rules daily. That knowledge matters at another desk too.'), d: L('Belge ve denetim deneyimi', 'Certificates and audit experience') },
  { ad: 'Steward', b: [0, 1, 3], ilk: true, m: L('Aradığı işi zaten yapıyor. Dört zorunlu yetkinliğin üçü özgeçmişinde açıkça geçiyor.', 'Already doing the job. Three of the four required skills are stated in the CV.'), d: L('Kimyasal dozajlama', 'Chemical dosing') },
  { ad: L('Teknik servis yardımcısı', 'Technical service assistant'), b: [1], m: L('Endüstriyel makineyi yalnızca kullanmıyor, bakımını da üstleniyor.', 'Not only operates the industrial machine but takes care of it.'), d: L('Teknik eğitim ve arıza bilgisi', 'Technical training and fault knowledge') },
]
const TEL = { 0: 11, 1: 10, 2: 11, 3: 9 }

export function Story() {
  const L = useL(), B = BECERI(L), F = FIRSAT(L)
  const [f, setF] = useState(2), secim = useRef(2)
  const sec = k => { secim.current = k; setF(k) }
  const baglar = F.flatMap((x, k) => x.b.map(b => [b, k, TEL[k]]))
  const git = id => e => { e.preventDefault(); skGo(id) }
  return (
    <div className="sk-act sk-deep" id="ust">
      <ErrorBoundary><Lines baglar={baglar} secim={secim} /></ErrorBoundary>

      <section className="sk-hero" data-iz="hero">
        <div className="sk-w sk-hero__t">
          <p className="sk-hero__brand">SkillMatch AI</p>
          <h1>{L(<>Her insan, doğru<br />fırsatı hak eder.</>, <>Every person deserves<br />the right opportunity.</>)}</h1>
          <p className="sk-hero__ne">{L('Yapay zekâ destekli işe alım ve yetenek yönetimi platformu.', 'An AI-assisted platform for recruitment and talent management.')}</p>
          <p className="sk-lead">{L('Kadro planlamasından aday keşfine, mülakatlardan işe girişe kadar tüm işe alım süreçlerini tek bir sistemde yönetin.', 'Manage every step of hiring in one system, from workforce planning and candidate discovery to interviews and onboarding.')}</p>
          <div className="sk-acts">
            <a href="#surec" className="sk-btn sk-btn--p" onClick={git('surec')}>{L('Nasıl Çalışır?', 'How It Works')}</a>
            <a href="#demo" className="sk-btn" onClick={git('demo')}>{L('Demo Talep Et', 'Request a Demo')}</a>
          </div>
        </div>
      </section>

      <section id="hikaye" className="sk-oz" aria-labelledby="sk-oz-h">
        <div className="sk-w sk-oz__g">
          <div className="sk-oz__t">
            <h2 id="sk-oz-h">{L(<>Bir özgeçmiş, bir insanın <em>bütün hikâyesi değildir.</em></>, <>A CV is not <em>a person’s whole story.</em></>)}</h2>
            <p className="sk-lead">{L('Emre bir otele steward olarak başvurdu. Çoğu sistem bu başvuruyu tek bir ilana göre değerlendirir ve dosyayı kapatır.', 'Emre applied to a hotel as a steward. Most systems weigh that application against one posting and close the file.')}</p>
            <p className="sk-lead">{L('SkillMatch’i, kapanan o dosyada neyin kaldığını görmek için geliştirdik.', 'We built SkillMatch to see what stays behind in that closed file.')}</p>
          </div>
          <div className="sk-oz__s">
            <article className="sk-oz__k" data-iz="cv"><div>
              <h3>Emre D.</h3><p>{L('Bulaşıkhane görevlisi', 'Dishwashing steward')}</p>
              <ul><li>{L('Otel mutfağı, 8 yıl', 'Hotel kitchen, 8 years')}</li><li>{L('HACCP kurallarına göre hijyen', 'Hygiene to HACCP rules')}</li><li>{L('Endüstriyel makine kullanımı ve bakımı', 'Industrial machine operation and care')}</li><li><mark>{L('Son iki yıl gece ekibinde vardiya planlama', 'Shift planning on the night team, last two years')}</mark></li></ul></div></article>
          </div>
        </div>
        <div className="sk-w sk-fel">
          <p className="sk-fel__h">{L('Aynı dört satır, dört ayrı kapıya açılıyor.', 'The same four lines open onto four different doors.')}</p>
          <div className="sk-ag" data-iz="ag">
            <div className="sk-ag__k" data-kisi><i aria-hidden="true" /><span>Emre D.</span></div>
            <ul className="sk-ag__b" aria-label={L('Özgeçmişten çıkan yetkinlikler', 'Skills found in the CV')}>{B.map((b, k) => <li key={k} data-beceri className={F[f].b.includes(k) ? 'is-on' : ''}>{b}</li>)}</ul>
            <div className="sk-ag__f" role="group" aria-label={L('Olası pozisyonlar', 'Possible positions')}>
              {F.map((x, k) => <button type="button" key={k} data-firsat aria-pressed={k === f} onClick={() => sec(k)} onPointerEnter={e => { if (e.pointerType === 'mouse') sec(k) }} onFocus={() => sec(k)}>{x.ad}{x.ilk && <small>{L('başvurduğu pozisyon', 'the position applied for')}</small>}</button>)}
            </div>
          </div>
          <div className="sk-fel__a" data-iz="son" aria-live="polite"><p>{F[f].m}</p><p className="sk-fel__d"><span>{L('Doğrulanacak', 'To be verified')}</span>{F[f].d}</p><small>{L('Kurgusal aday. Pozisyonlar arasında gezinin.', 'A fictional candidate. Move between the positions.')}</small></div>
        </div>
      </section>
    </div>)
}
