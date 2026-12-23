import { useState } from 'react'
import { useL } from './lang.js'
import { Acilir, Shot } from './bits.jsx'
import { Assistant, Voice } from './intelligence.jsx'
import { Automation, Enterprise } from './operations.jsx'
import { ADIM } from './process.jsx'
import ErrorBoundary from '../ErrorBoundary.jsx'

/* ── Yapay zekâ katmanı ── Süreçteki aynı dokuz adım; her çubuk bir yeteneğin hangi adımlarda
   devreye girdiğini gösterir. [ad, ilk adım, son adım, açıklama, geliştiriliyor mu] */
const ZEKA = L => [
  [L('CV analizi', 'CV analysis'), 3, 3, L('Özgeçmişteki deneyimi ve yetkinlikleri okur, tek biçimde kayda geçirir. Ad, telefon ve e-posta, metin yapay zekâya gitmeden önce maskelenir.', 'Reads experience and skills in a CV and stores them in one format. Name, phone and email are masked before the text reaches the AI.')],
  [L('Semantik eşleştirme', 'Semantic matching'), 3, 4, L('Adayı yalnızca başvurduğu ilanla değil, açık olan diğer pozisyonlarla da karşılaştırır.', 'Compares a candidate with other open positions, not only the one they applied for.')],
  [L('Gerekçe', 'Explanation'), 4, 6, L('Her puanın yanında özgeçmişteki dayanağı ve doğrulanacak noktalar yazar. Bulunamayan bilgi olumsuz sayılmaz.', 'Each score comes with its evidence and the points to verify. Missing information does not count against anyone.')],
  [L('Mülakat soruları', 'Interview questions'), 5, 5, L('Pozisyona ve adayın eksik kalan noktalarına göre soru önerir. Görüşmeci düzenler, ekler, siler.', 'Suggests questions from the position and the open points. Interviewers edit, add or remove them.')],
  [L('Doğal dille sorgulama', 'Questions in plain language'), 0, 8, L('“Bugün kaç açık pozisyon var?” gibi bir soruyu, yetkiniz içindeki kayıtlardan yanıtlar.', 'Answers questions such as “How many positions are open today?” from the records you may see.')],
  [L('AI Assistant', 'AI Assistant'), 0, 8, L('Yapılacak işi önce özetler, onayınızı alır, sonra uygular. Teklif göndermez, aday reddetmez.', 'Summarises an action, asks for your approval, then carries it out. It never sends offers or rejects candidates.')],
  [L('Otomasyon ve karar desteği', 'Automation and decision support'), 1, 8, L('Yönlendirme, hatırlatma ve taslak hazırlama gibi tekrar eden adımları ilerletir. Karar gereken yerde durur.', 'Moves repeated steps along: routing, reminders, drafts. It stops where a decision is needed.')],
  [L('Sesli ön görüşme', 'Voice pre-interview'), 4, 5, L('Adaydan ön bilgi toplayan sesli görüşme. Henüz yayında değil.', 'A voice call that collects preliminary information. Not live yet.'), 1],
]
export function Intelligence() {
  const L = useL(), Z = ZEKA(L), A = ADIM(L), [s, setS] = useState(2)
  const aralik = z => (z[1] === z[2] ? A[z[1]][0] : z[1] === 0 && z[2] === 8 ? L('Bütün süreç', 'The whole process') : `${A[z[1]][0]} → ${A[z[2]][0]}`)
  return (
    <section id="zeka" className="sk-ze sk-deep" aria-labelledby="sk-ze-h">
      <div className="sk-w">
        <div className="sk-head"><h2 id="sk-ze-h">{L(<>Teknoloji destekler. <em>İnsan karar verir.</em></>, <>Technology supports. <em>People decide.</em></>)}</h2>
          <p className="sk-lead">{L('Yapay zekâ bu sürecin üzerinde bir katmandır; ekibinizin yerine geçen bir hakem değildir. Hiçbir aday kendiliğinden elenmez veya işe alınmaz.', 'AI is a layer over this process, not a judge that replaces your team. No candidate is rejected or hired automatically.')}</p></div>
        <div className="sk-nt">
          <ol className="sk-nt__u" aria-hidden="true">{A.map((a, i) => <li key={a[0]} className={i >= Z[s][1] && i <= Z[s][2] ? 'is-on' : ''}>{a[0]}</li>)}</ol>
          {Z.map((z, i) => (
            <div key={z[0]} className={`sk-nt__s${i === s ? ' is-on' : ''}${z[4] ? ' is-dev' : ''}`}>
              <button type="button" aria-expanded={i === s} aria-controls={`sk-z${i}`} onClick={() => setS(i)}><b>{z[0]}</b><small>{z[4] ? L('Geliştirme aşamasında', 'In development') : aralik(z)}</small><span className="sk-nt__c" aria-hidden="true"><i style={{ gridColumn: `${z[1] + 1} / ${z[2] + 2}` }} /></span></button>
              <p id={`sk-z${i}`} hidden={i !== s}>{z[3]}</p>
            </div>))}
        </div>
        <div className="sk-ze__d">
          <Acilir ad={L('Asistanla konuşmayı deneyin', 'Try talking to the assistant')} kind="demo" on="dark"><ErrorBoundary><Assistant /></ErrorBoundary></Acilir>
          <Acilir ad={L('Sesli ön görüşmenin örnek kaydını dinleyin', 'Hear a sample voice pre-interview')} kind="dev" on="dark"><ErrorBoundary><Voice /></ErrorBoundary></Acilir>
        </div>
        <p className="sk-small sk-ze__n">{L('Eşleştirme deneyime, yetkinliğe ve pozisyonun gereksinimlerine bakar. Ad, cinsiyet ve fotoğraf değerlendirmeye girmez. Bu sayfadaki portre bir metafordur; SkillMatch yüz analizi yapmaz.', 'Matching looks at experience, skills and what the position requires. Name, gender and photo are never part of it. The portrait on this page is a metaphor; SkillMatch does not analyse faces.')}</p>
      </div>
    </section>)
}

/* ── Kurumsal yapı ── */
export function Structure() {
  const L = useL()
  const K = [
    [L('Onay mekanizması', 'Approvals'), L('Bütçe, kategori ve role göre değişen, kayda geçen onay zincirleri.', 'Recorded approval chains that follow budget, category and role.')],
    [L('Raporlama', 'Reporting'), L('Seçtiğiniz boyut ve ölçüyle hazırlanan raporlar; otel ve grup düzeyinde.', 'Reports on the dimension and measure you choose, per hotel or for the group.')],
    [L('Veri sınırları', 'Data boundaries'), L('Her organizasyonun verisi ayrı tutulur. Asistan da rolünüzün gördüğünden fazlasını göremez.', 'Each organisation’s data is kept separate. The assistant sees no more than your role does.')],
    [L('Kurulum', 'Setup'), L('Otel, departman ve pozisyon ağacı Excel şablonuyla içe aktarılır.', 'Hotels, departments and positions are imported from an Excel template.')],
  ]
  const P = [
    ['Starter', L('Tek lokasyon', 'Single site'), L('5 kullanıcı, 10 aktif pozisyon, ayda 250 CV analizi', '5 users, 10 active positions, 250 CV analyses a month')],
    ['Professional', L('Çok lokasyonlu ekipler', 'Multi-site teams'), L('20 kullanıcı, 5 lokasyon, sınırsız pozisyon, ayda 2.000 CV analizi', '20 users, 5 sites, unlimited positions, 2,000 CV analyses a month')],
    ['Enterprise', L('Kurumsal yapı', 'Enterprise'), L('Esnek kullanıcı ve lokasyon, merkez görünümü, ATS ve HRIS entegrasyonu', 'Flexible users and sites, group view, ATS and HRIS integration')],
  ]
  return (
    <section id="cozumler" className="sk-kr sk-pearl" aria-labelledby="sk-kr-h">
      <div className="sk-w">
        <div className="sk-head"><h2 id="sk-kr-h">{L(<>Tek grup, çok lokasyon, <em>net sınırlar.</em></>, <>One group, many sites, <em>clear boundaries.</em></>)}</h2>
          <p className="sk-lead">{L('Emre’nin kaydını kim görür? Rolü değiştirin; kapsam dışında kalanlar kapanır.', 'Who can see Emre’s record? Change the role and what is out of scope closes.')}</p></div>
        <ErrorBoundary><Enterprise /></ErrorBoundary>
        <dl className="sk-kr__k">{K.map(k => <div key={k[0]}><dt>{k[0]}</dt><dd>{k[1]}</dd></div>)}</dl>
        <Acilir ad={L('Otomasyon akışlarını izleyin', 'Follow the automation flows')} kind="rep"><div className="sk-koyu"><Automation /></div></Acilir>
        <Acilir ad={L('Yönetici ve rapor ekranları', 'Overview and report screens')}><div className="sk-ikili"><Shot id="dashboard" alt={L('SkillMatch Genel Bakış ekranı', 'SkillMatch overview screen')} /><Shot id="rapor" alt={L('Rapor Kitaplığı', 'Report Library')} /></div></Acilir>
        <Acilir ad={L('Paketler', 'Plans')}><ul className="sk-pk">{P.map(p => <li key={p[0]}><b>{p[0]}</b><span>{p[1]}</span><p>{p[2]}</p></li>)}</ul></Acilir>
      </div>
    </section>)
}
