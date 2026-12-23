import { oku } from './skill/lang.js'

/* Sayfa kodu inerken ve inemezse görünen ekran. Metni skillmatch.html'deki durağan açılışla aynıdır,
   bu yüzden ziyaretçi hiçbir aşamada boş ekran görmez. Biçimi index.css'tedir. */
export default function OnEkran({ sayfa, hata }) {
  const en = sayfa === 'skillmatch' && oku() === 'en', L = (a, b) => (en ? b : a)
  return (
    <main className={`on-ekran${sayfa === 'skillmatch' ? '' : ' on-ekran--sade'}`} aria-busy={!hata}>
      {sayfa === 'skillmatch' && <><p className="on-ekran__ad">SkillMatch AI</p><h1>{L('Her insan, doğru fırsatı hak eder.', 'Every person deserves the right opportunity.')}</h1><p>{L('Yapay zekâ destekli işe alım ve yetenek yönetimi platformu.', 'An AI-assisted platform for recruitment and talent management.')}</p></>}
      {hata ? <div role="alert"><p>{L('Sayfanın devamı yüklenemedi. Bağlantınız yavaşlamış ya da sayfa yenilenmiş olabilir.', 'The rest of the page could not load. Your connection may be slow, or the page may have been updated.')}</p>
        <p className="on-ekran__e"><button type="button" onClick={() => window.location.reload()}>{L('Sayfayı yenile', 'Reload the page')}</button><a href="/">{L('Ana sayfa', 'Home page')}</a><a href="https://wa.me/905315178170" target="_blank" rel="noopener noreferrer">WhatsApp</a></p></div>
        : sayfa !== 'skillmatch' && <p role="status">Yükleniyor</p>}
    </main>)
}
