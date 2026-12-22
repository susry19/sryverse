import { useRef, useState } from 'react'
import ErrorBoundary from '../ErrorBoundary.jsx'
import Lines from './Lines.jsx'
import { skGo } from './bits.jsx'
import { useL } from './lang.js'

/* İnsan · Özgeçmişin ötesi · Felsefe. Üçü tek tuvalin (Lines) üzerinde akan tek perdedir. */
const BECERI = L => [L('Misafir ilişkileri', 'Guest relations'), L('Vardiya planlama', 'Shift planning'), L('Ekip eğitimi', 'Training others'), L('Stok takibi', 'Stock control'), L('İngilizce', 'English')]
const FIRSAT = L => [
  { ad: L('Vardiya sorumlusu', 'Shift supervisor'), b: [0, 1, 2], m: L('Kimse unvanını böyle yazmamış. Oysa ekibi iki yıldır o planlıyor, yeni gelenleri o yetiştiriyor.', 'No one ever gave this title. Yet for two years this person has planned the team and trained the newcomers.') },
  { ad: L('Eğitim koordinatörü', 'Training coordinator'), b: [2, 4], m: L('Öğretmeyi işin arasında öğrenmiş. Burada işin kendisi olur.', 'Teaching was learned between other tasks. Here it becomes the job itself.') },
  { ad: L('Depo görevlisi', 'Warehouse assistant'), b: [3], ilk: true, m: L('Başvurduğu kapı burası. Bildiklerinin yalnızca küçük bir parçası buraya açılıyor.', 'This is the door they knocked on. Only a small part of what they know leads here.') },
  { ad: L('Rezervasyon uzmanı', 'Reservations specialist'), b: [0, 4], m: L('Misafiri tanıyor, dili biliyor. İlanı hiç görmemiş.', 'Knows the guests, speaks the language. Never saw the opening.') },
  { ad: L('Satın alma asistanı', 'Purchasing assistant'), b: [3, 1], m: L('Stok bilgisi ve planlama alışkanlığı, başka bir masada başka bir değer taşır.', 'Stock knowledge and a habit of planning are worth something else at another desk.') },
]
const TEL = { 0: 11, 1: 11, 2: 4, 3: 11, 4: 10 }

export function Opening() {
  const L = useL(), B = BECERI(L), F = FIRSAT(L)
  const [f, setF] = useState(2), secim = useRef(2)
  const sec = k => { secim.current = k; setF(k) }
  const baglar = F.flatMap((x, k) => x.b.map(b => [b, k, TEL[k]]))
  return (
    <div className="sk-act sk-deep" id="ust">
      <ErrorBoundary><Lines baglar={baglar} secim={secim} /></ErrorBoundary>

      <section className="sk-hero" data-iz="hero">
        <div className="sk-w sk-hero__t">
          <p className="sk-hero__brand">SkillMatch <span>by SRYVERSE</span></p>
          <h1>{L(<>Her insan,<br />doğru fırsatı<br />hak eder.</>, <>Every person<br />deserves the right<br />opportunity.</>)}</h1>
          <p className="sk-lead">{L('İşe alım operasyonlarını, yetenek keşfini ve insan odaklı kararları tek bir akıllı platformda birleştirin.', 'Bring hiring operations, talent discovery and human-centred decisions together on one intelligent platform.')}</p>
          <div className="sk-acts">
            <a href="#hikaye" className="sk-btn sk-btn--p" onClick={e => { e.preventDefault(); skGo('hikaye') }}>{L('SkillMatch’i Keşfet', 'Explore SkillMatch')}</a>
            <a href="#demo" className="sk-btn" onClick={e => { e.preventDefault(); skGo('demo') }}>{L('Demo Talep Et', 'Request a Demo')}</a>
          </div>
        </div>
      </section>

      <section id="hikaye" className="sk-oz" aria-labelledby="sk-oz-h">
        <div className="sk-w sk-oz__g">
          <div className="sk-oz__t">
            <h2 id="sk-oz-h">{L(<>Bir özgeçmiş, bir insanın <em>bütün hikâyesi değildir.</em></>, <>A CV is not <em>a person’s whole story.</em></>)}</h2>
            <p className="sk-lead">{L('Alışılmış işe alımda insan, başvurduğu tek pozisyon ve birkaç ölçüt üzerinden değerlendirilir. Uymuyorsa dosya kapanır.', 'In conventional hiring, a person is weighed against the one position they applied for and a handful of criteria. If they do not fit, the file is closed.')}</p>
            <p className="sk-lead">{L('Başka nerede iyi olabileceği ise çoğu zaman hiç sorulmaz.', 'Where else they might be good is a question that often goes unasked.')}</p>
          </div>
          <div className="sk-oz__s">
            <div className="sk-oz__k" data-iz="cv" aria-hidden="true" />
            <ul aria-label={L('Bir özgeçmişe çoğu zaman yazılmayanlar', 'What a CV often leaves out')}>
              <li>{L('Akşamları öğrenilen bir dil', 'A language learned in the evenings')}</li>
              <li>{L('Zor bir gecede devralınan vardiya', 'The shift taken over on a hard night')}</li>
              <li>{L('Yeni gelenlere öğretilen iş', 'The job taught to every newcomer')}</li>
              <li>{L('Başka bir sektörde geçen iki yıl', 'Two years in another industry')}</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="felsefe" className="sk-fel" aria-labelledby="sk-fel-h">
        <div className="sk-w">
          <div className="sk-fel__h">
            <h2 id="sk-fel-h">{L(<>Potansiyel, doğru fırsatla <em>anlam kazanır.</em></>, <>Potential finds its meaning <em>in the right opportunity.</em></>)}</h2>
            <p>{L('Çünkü bazen doğru insan, yanlış kapıyı çalmıştır.', 'Because sometimes the right person has knocked on the wrong door.')}</p>
          </div>
          <div className="sk-ag" data-iz="ag">
            <div className="sk-ag__k" data-kisi><i aria-hidden="true" /><span>{L('Bir insan', 'One person')}</span></div>
            <ul className="sk-ag__b" aria-label={L('Bildikleri', 'What they know')}>{B.map((b, k) => <li key={k} data-beceri className={F[f].b.includes(k) ? 'is-on' : ''}>{b}</li>)}</ul>
            <div className="sk-ag__f" role="group" aria-label={L('Olası fırsatlar', 'Possible opportunities')}>
              {F.map((x, k) => <button type="button" key={k} data-firsat aria-pressed={k === f} onClick={() => sec(k)} onPointerEnter={e => { if (e.pointerType === 'mouse') sec(k) }} onFocus={() => sec(k)}>{x.ad}{x.ilk && <small>{L('başvurduğu kapı', 'the door they knocked on')}</small>}</button>)}
            </div>
          </div>
          <div className="sk-fel__a" data-iz="son"><p aria-live="polite"><b>{F[f].ad}.</b> {F[f].m}</p><small>{L('Kurgusal bir örnek. Kapılar arasında gezinin.', 'A fictional example. Move between the doors.')}</small></div>
        </div>
      </section>
    </div>)
}
