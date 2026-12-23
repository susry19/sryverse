/* Sitenin bütün metni. TR ve EN aynı anahtarları taşır.
   Kural: kaynağı olmayan sayı, başarı ya da performans iddiası yazılmaz. */
import { MEMORY_URL, SKILL_APP, ESTATE_APP } from './baglantilar.js'

const tr = {
  dil: 'tr', atla: 'İçeriğe geç', menu: 'Menü', kapat: 'Kapat', yeniSekme: 'yeni sekmede açılır',
  nav: { urunler: 'Ürünler', teknoloji: 'Teknoloji', arastirma: 'Araştırma', lab: 'Lab', studio: 'Stüdyo', contact: 'İletişim' },
  ses: { ac: 'Sesi aç', kapa: 'Sesi kapat' },
  seo: {
    home: ['SRYVERSE | Yapay zekâ, mühendislik ve dijital ürün stüdyosu', 'SRYVERSE; yapay zekâ sistemleri, akıllı iş çözümleri ve insan odaklı dijital ürünler geliştiren bağımsız teknoloji stüdyosu. SkillMatch AI, EstateMatch, Memories ve Metraj AI.'],
    research: ['Araştırma ve Geliştirme | SRYVERSE', 'SRYVERSE’in üzerinde çalıştığı araştırma soruları: anlam tabanlı eşleştirme, çizimden hesaba geçiş ve kararı insanda bırakan yapay zekâ.'],
    lab: ['SRYVERSE LAB | Yapay zekâ, hesaplamalı tasarım ve prototipler', 'SRYVERSE LAB: yayındaki çalışmalar, prototipler ve araştırma aşamasındaki işler. Her çalışma gerçek durumuyla etiketlenir.'],
    corporate: ['Kurumsal Çözümler | SRYVERSE', 'SRYVERSE kurumsal çözümler: süreçleri gözlemleyen, modelleyen ve ölçeklenebilir ürünlere dönüştüren beş adımlı metodoloji.'],
    vision: ['Felsefe ve Manifesto | SRYVERSE', 'SRYVERSE’in felsefesi: teknoloji insan için vardır, estetik işlevin karşıtı değildir, yapay zekâ bir amaç değil araçtır.'],
    metraj: ['Metraj AI | Geliştirme aşamasında | SRYVERSE', 'Metraj AI: mimari ve statik çizimlerden beton, kalıp ve donatı metrajı çıkaran, geliştirme aşamasındaki SRYVERSE ürünü.'],
  },
  hero: {
    h: ['Anlamı olan teknoloji.', 'Ruhu olan tasarımlar.'], p: 'Yapay zekâ sistemleri, akıllı iş çözümleri ve insan odaklı dijital ürünler geliştiriyoruz.',
    urun: 'Ürünleri keşfet', tek: 'Teknolojimizi keşfet',
    alt: 'Düşünen bir kadının mermer mezar steli',
    kunye: 'Bir kadının mermer mezar steli, MÖ 4. yüzyıl ortası. The Met, CC0. Ağ, yüzeyin yüksekliğinden hesaplanır.',
  },
  urunler: {
    baslik: 'Kendi ürünlerimizi araştırıyor, tasarlıyor ve geliştiriyoruz.',
    l: {
      skillmatch: { ad: 'SkillMatch AI', p: 'Yapay zekâ destekli işe alım ve yetenek yönetimi.', alt: 'SkillMatch’te bir eşleşmenin gerekçesi: güçlü yönler ve mülakatta doğrulanacaklar', b: [['Ürünü keşfet', '/skillmatch'], ['Uygulamaya git', SKILL_APP]] },
      estatematch: { ad: 'EstateMatch', p: 'Akıllı gayrimenkul eşleştirme ve portföy yönetimi.', alt: 'EstateMatch’te bir müşteri için önerilen mülkler ve nedenleri', b: [['Ürünü keşfet', '/estatematch'], ['Uygulamaya git', ESTATE_APP]] },
      memories: { ad: 'Memories', p: 'Sanal davetiye, fotoğraflı davetiye, dijital anı defteri ve kişiselleştirilmiş tasarım.', alt: 'Memories davetiye tasarım ekranı: koleksiyon seçimi', b: [['Ürünü keşfet', MEMORY_URL + '/'], ['Davetiye tasarla', MEMORY_URL + '/davetiye/tasarla'], ['Anı defteri tasarla', MEMORY_URL + '/tasarla']] },
      metraj: { ad: 'Metraj AI', p: 'Teknik çizim analizi ve mühendislik hesaplama sistemleri.', durum: 'Geliştirme aşamasında', alt: 'Metraj AI’ın örnek çizimden çıkardığı iki kolon ve bir perde', b: [['Projeyi incele', '/metraj'], ['Erken erişim iste', '#contact']] },
    },
    not: 'Ürün ekranları gerçektir; içlerindeki aday, müşteri ve ilan kayıtları kurgusaldır. Mülk fotoğrafı temsilidir. Eserler: Eutyches adlı çocuk, MS 100–150; Quarenghi, Aleksandr Sarayı planı. The Met, CC0.',
  },
  tek: {
    baslik: 'Teknoloji ve mühendislik', giris: 'Dört disiplin, tek bir soru: dağınık ve belirsiz olan nasıl hesaplanabilir, sonra da kullanılabilir hâle gelir?',
    anlam: {
      d: 'Yapay zekâ', h: 'Aynı anlam, başka kelimeler.',
      p: 'Bir dil modeli her cümleyi yüzlerce sayıdan oluşan bir vektöre çevirir. Anlamı yakın cümlelerin vektörleri de yakın durur. İş gereklilikleriyle özgeçmişteki ifadeler böyle buluşur.',
      kip: 'Karşılaştırma yöntemi', kel: 'Kelimeyle', anl: 'Anlamla', sol: 'Pozisyonun istediği', sag: 'Adayın yazdığı',
      kelSon: 'Ortak kelime yok. Kelime araması bu adayı bulamaz.', anlSon: 'Her gereklilik, özgeçmişteki karşılığıyla en yüksek benzerliği alır.',
      not: 'Benzerlikler ve vektör şeritleri gerçek hesaplamadır: açık kaynaklı all-MiniLM-L6-v2 modeli, İngilizce örnek ifadeler, 384 boyutun ilk 48’i. SkillMatch’in canlı çıktısı değildir.',
    },
    veri: { d: 'Veri ve mühendislik', h: 'Çizgi, hacme dönüşür.', p: 'Teknik çizimdeki kapalı çizgiler tanınır, yükseklikle birleşir ve hesaplanabilir bir modele çevrilir. Metraj AI bunu kolon, perde ve donatı için yapıyor.', a: 'Çizim', b: 'Model' },
    akis: {
      d: 'Dijital dönüşüm', h: 'Dağınık işler, tek bir akış.', p: 'Dönüşüm yazılım kurmakla değil, işin gerçekte nasıl yürüdüğünü görmekle başlar. Önce gözlemler, sonra modelleriz. Otomasyon en son gelir.', a: 'Dağınık', b: 'Bütünleşik',
      n: [['Telefon', 'Kadro ihtiyacı'], ['E-posta zinciri', 'Onay'], ['Kâğıt form', 'Başvuru'], ['Excel dosyası', 'Değerlendirme'], ['Ajanda', 'Mülakat'], ['Dosya dolabı', 'İşe giriş']],
      not: 'Şematik anlatım. Örnek olarak işe alım süreci kullanıldı.', git: 'Kurumsal metodolojimiz',
    },
    kat: {
      d: 'Yaratıcı teknoloji', h: 'Katmanlar, bir deneyime dönüşür.', p: 'Bir davetiye tek bir resim değildir. Kâğıt, süsleme, yazı ve davranış ayrı katmanlarda tasarlanır; üst üste geldiklerinde dokunabildiğiniz bir şeye dönüşürler.', a: 'Katmanlar', b: 'Deneyim',
      l: ['Kâğıt', 'Süsleme', 'Yazı', 'Etkileşim'], kart: ['Davetlisiniz', 'Bir yaz akşamı, uzun bir masa'], dugme: 'Geliyorum', basildi: 'Görüşmek üzere', not: 'Memories’in Burgundy Heirloom tasarım dosyalarından. Düğme örnektir, yanıt göndermez.',
    },
    surgu: 'Dönüşümü elle ilerletin',
  },
  aras: {
    baslik: 'Araştırma ve geliştirme', h: 'Ürünlerimiz bir araştırma sorusuyla başlar.',
    p: 'Aynı yetkinliği başka kelimelerle anlatan biri neden gözden kaçar? Bir çizimdeki çizgi, ne zaman hesaplanabilir bir kolona dönüşür? Önce soruyu kurar, sonra yöntemi dener, işe yarayanı ürüne taşırız.',
    git: 'Araştırmayı incele', alt: 'Parthenon’un sütunları, sağa doğru hesaplanmış bir nokta ağına dönüşüyor', kunye: 'Félix Bonfils, Parthenon, 1870’ler. The Met, CC0. Nokta ağı, fotoğrafın ışığından hesaplandı.',
  },
  arasSayfa: {
    h: 'Soruyu kur, yöntemi dene, ürüne taşı.', giris: 'SRYVERSE’te araştırma ayrı bir bölüm değil, her ürünün ilk aşaması. Şu anda iki soru üzerinde çalışıyoruz.',
    anlam: { d: 'Yapay zekâ', h: 'Farklı kelimeler aynı anlamı nasıl bulur?', p: ['İşe alımda aday ile pozisyon çoğu zaman kelimelerle karşılaştırılır. Aynı yetkinliği başka türlü anlatan kişi bu yüzden listeye giremez.', 'Biz cümleleri anlamlarına göre karşılaştırıyoruz. Aşağıda iki yöntem arasında geçiş yapıp farkı kendiniz görebilirsiniz.'], git: 'SkillMatch AI’ı keşfet' },
    veri: { d: 'Mühendislik', h: 'Bir çizgi ne zaman kolon olur?', p: 'Teknik çizim insan için açıktır, bilgisayar için yalnızca çizgidir. Metraj AI bu çizgilerden elemanı tanımayı, kesit ve yükseklikten miktarını hesaplamayı araştırıyor.', git: 'Metraj AI’ı incele' },
    ilkeB: 'Nasıl çalışıyoruz?', ilke: [['Gerekçe, puandan önce gelir', 'Bir sonuç neden öyle çıktığını gösteremiyorsa işe yaramaz.'], ['Karar insanda kalır', 'Sistem hazırlar, karşılaştırır, önerir. Son sözü kişi söyler.'], ['Sınırlar açıkça yazılır', 'Prototipi ürün, senaryoyu sonuç gibi göstermeyiz.']],
    acikB: 'Henüz yanıtlamadıklarımız', acik: ['Eşleştirme, gerçek işe alım sonuçlarıyla ne kadar örtüşüyor?', 'Türkçe metinlerde anlam, İngilizcedeki kadar iyi yakalanabilir mi?', 'Farklı büroların çizim alışkanlıkları tek bir motorla okunabilir mi?'],
    yaz: 'Bu sorulardan biri üzerinde çalışıyorsanız tanışalım.', git: 'Araştırma için yazın',
  },
  dusunce: {
    q1: 'Her şey bir soruyla başlar.', q2: 'Ya daha farklı olabilseydi?',
    p: 'Ürünlerimizin arkasında aynı düşünce var: önce insanı ve onun gerçek ihtiyacını anlamak, sonra ona yakışan biçimi bulmak, en son teknolojiyi seçmek. Beş yüz yıllık bir çizimle bugünün algoritması aynı şeyi arar: karmaşık olanın içindeki düzeni.',
    git: 'Manifestoyu okuyun', alt: 'Leonardo’nun bir kadın başı çizimi, sağa doğru hesaplanmış noktalara dönüşüyor', kunye: 'Leonardo da Vinci, Meryem’in Başı, 1510–13. The Met, CC0. Nokta ağı, çizimin ışığından hesaplandı.',
  },
  felsefe: {
    baslik: 'Felsefe',
    adim: [
      { h: 'Doğa çizer.', p: 'Bir yaprak, kendi düzenini kimseye anlatmadan taşır.', k: 'William Henry Fox Talbot, Yaprak, yaklaşık 1839. Işığın kâğıda bıraktığı ilk izlerden.' },
      { h: 'İnsan düzen arar.', p: 'Aynı damarlar bir gün koridora, odaya, avluya dönüşür.', k: 'Giacomo Quarenghi, Aleksandr Sarayı planı, 1792–96.' },
      { h: 'Teknoloji yaşatır.', p: 'Plan, içinde insanların gezindiği bir ürüne açılır.', k: 'EstateMatch, portföy ekranı. Demo verisi.' },
    ],
    beyan: 'Teknolojiyi yalnızca işleri kolaylaştırmak için değil, insan deneyimini zenginleştirmek için tasarlıyoruz.',
  },
  metraj: {
    ad: 'Metraj AI', soz: 'Karmaşık olanın içindeki düzen.', durum: 'Geliştirme aşamasında',
    p: 'Bir çizim, içinde binlerce ölçü saklar. Metraj AI bu çizgileri okur; kolonu, perdeyi ve donatıyı tanır, fiziksel planı hesaplanabilir bir modele çevirir. Henüz satışta değil, üzerinde çalışıyoruz.',
    adim: ['Çizgi', 'Hacim', 'Hesap'], sutun: ['Eleman', 'Kesit', 'Yükseklik', 'Beton'], el: ['Kolon 1', 'Kolon 2', 'Perde'], top: 'Toplam',
    not: 'Projenin kendi örnek DXF çiziminden, Metraj AI’ın hesap motoruyla alınmış gerçek çıktı.',
    alt: 'İki kolon ve bir perdenin plan çiziminden üç boyutlu modele dönüşümü', haber: 'Erken erişim için yazın',
  },
  surec: {
    baslik: 'Bir ürün nasıl doğar?', giris: 'Bir davetiyenin yolculuğu üzerinden.',
    a: [
      ['Merak', 'Bir soru, cevabından önce gelir.'],
      ['Gözlem', 'Önce insanlara bakarız, ekrana sonra.'],
      ['Araştırma', 'Renk, kumaş, kâğıt. Her malzemenin bir hafızası vardır.'],
      ['Tasarım', 'Fikir ilk kez bir çizgiye dönüşür.'],
      ['Mühendislik', 'Çizgi, davranış kazanır. Bu, ana sayfadaki katmanları birleştiren kodun kendisi.'],
      ['Deneyim', 'Ve biri, telefonunda bir davetiye açar.'],
    ],
    soru: 'O gece söylenenler, ertesi sabah nereye gider?',
    not: ['Fotoğraflar telefonlarda kalıyor.', 'Kâğıt defter masada unutuluyor.', 'Davetiye bir mesajın içinde kayboluyor.'],
    renk: ['Heritage Burgundy', 'Deep Wine', 'Antique Gold', 'Antique Ivory'],
    kart: ['Davetlisiniz', 'Mührü siz açın'], kurumsal: 'Kurumsal projelerdeki metodolojimiz',
  },
  manifesto: {
    baslik: 'Manifesto',
    m: ['Teknoloji insan için vardır.', 'Estetik, işlevin karşıtı değildir.', 'Yapay zekâ bir amaç değil, bir araçtır.', 'Karmaşıklık anlamlı sistemlere dönüşebilir.', 'İyi ürünler yalnızca çalışmaz; bir şey hissettirir.'],
    alt: 'Leonardo da Vinci’nin aşağı bakan bir kadın başı çizimi', kunye: 'Leonardo da Vinci, Meryem’in Başı, 1510–13. The Met, CC0.',
  },
  eser: { baslik: 'Eserler ve kaynakları', p: 'Bu sitede klasik sanat süs olarak durmaz. Her eser bir ürünün ya da bir yöntemin çıkış noktasıdır.', rayAd: 'Eserler galerisi' },
  studyo: {
    baslik: 'Stüdyo', h: 'Bağımsız bir teknoloji ve dijital ürün stüdyosu.',
    p: 'SRYVERSE; yapay zekâ, mühendislik, veri bilimi, yaratıcı teknoloji ve insan odaklı tasarımı aynı masada birleştirir. Araştırma yapar, teknoloji geliştirir ve kendi ürünlerini üretir. Aynı yöntemle kurumların süreçleri için de çalışır.',
    k: 'Kurucu: Şule Sıray. Endüstri mühendisliğinden gelir; stüdyonun araştırmalarını ve ürünlerin teknik geliştirmesini yürütür.',
    l: [['Kurumsal çözümler', 'corporate'], ['Araştırma ve geliştirme', 'research'], ['Felsefe ve manifesto', 'vision']],
  },
  lab: {
    baslik: 'SRYVERSE LAB', giris: 'Yapay zekâ araştırmaları, hesaplamalı tasarım, etkileşim deneyleri ve mühendislik prototipleri.', git: 'Lab’e gir', ac: 'Aç', surgu: 'Mermerden nokta bulutuna',
    aciklama: 'Burada her iş gerçek durumuyla durur. Yayında olan, prototip olan ve henüz araştırılan birbirine karışmaz.',
    g: [
      { b: 'Yayında', p: 'Bugün kullanabileceğiniz ya da bu sitede çalışan işler.', i: [
        { t: 'Düşünen form', s: 'Hesaplamalı tasarım', p: 'İki bin dört yüz yıllık bir mermerin yüksekliği hesaplanır; yüzey önce tel kafese, sonra otuz altı bin noktalık bir buluta çözülür. Ana sayfanın açılışı bu çalışmadır.', canli: true },
        { t: 'Anlam köprüsü', s: 'Yapay zekâ', p: 'Cümlelerin vektöre dönüşmesini ve anlamca yakın olanların buluşmasını gösteren etkileşimli anlatım. Sayıları açık kaynaklı bir modelle hesaplandı.', anlam: true, href: '#technology' },
        { t: 'Hesaplanmış ışık', s: 'Hesaplamalı tasarım', p: 'Memories’teki kapak, kâğıt ve gölgeler gerçek tasarım dosyalarından ışın izlemeyle üretilir.', img: ['/studio/mb-heritage.webp', 700, 900, 'Işın izlemeyle üretilmiş bordo anı defteri kapağı'], href: MEMORY_URL },
      ] },
      { b: 'Prototip', p: 'Çalışıyor, ama henüz ürün değil.', i: [
        { t: 'Metraj motoru', s: 'Mühendislik prototipi', p: 'DXF çizimini okuyup beton, kalıp ve donatı metrajına çeviren hesap motoru. Örnek çizimlerle çalışıyor, gerçek projelerin farklı katman düzenleri için geliştiriliyor.', img: ['/studio/quarenghi.webp', 1400, 996, 'Quarenghi’nin saray planı ve cephesi'], href: '/metraj' },
        { t: 'İZ', s: 'Etkileşim deneyi', p: 'Bir ev arayışını, içinden geçilen bir şehre dönüştüren WebGL anlatısı. EstateMatch için yapıldı. İçindeki ilanlar ve sayılar senaryodur.', img: ['/studio/lab-iz.webp', 1280, 720, 'İZ prototipinden bir kare: sisli bir bina alanı'], href: '/prototip/iz.html' },
      ] },
      { b: 'Araştırma aşamasında', p: 'Soru var, yöntem var, cevap henüz kesin değil.', i: [
        { t: 'Anlam tabanlı eşleştirme', s: 'Yapay zekâ araştırması', p: 'Aynı yetkinliği başka kelimelerle anlatan insanlar nasıl gözden kaçmaz? SkillMatch AI’ın arkasındaki soru. Gerçek işe alım sonuçlarıyla sınanması sıradaki adım.', img: ['/studio/sm-kriter.webp', 556, 607, 'SkillMatch eşleştirme ölçütleri ve ağırlıkları'], href: '/research' },
        { t: 'Kâğıt düzenleyici', s: 'Konsept', p: 'Davetiyenin arka planını, süsünü, fotoğrafını ve yazısını ayrı katmanlarda düzenleyip baskıya hazırlayan bir araç. Henüz yapılmadı.' },
      ] },
    ],
  },
  iletisim: {
    baslik: 'Henüz var olmayan bir şeyi birlikte hayal edelim.', konu: 'Ne hakkında konuşalım?',
    konular: ['İş birliği', 'Kurumsal ürün demosu', 'Proje geliştirme', 'Yaratıcı teknoloji', 'Metraj AI erken erişim', 'Araştırma'],
    ad: 'Adınız', eposta: 'E-posta', sirket: 'Şirket (varsa)', onay: 'Bilgilerimin bu mesaja dönüş yapılması amacıyla işlenmesini kabul ediyorum.', mesaj: 'Aklınızdaki şey', gonder: 'Gönder', gidiyor: 'Gönderiliyor',
    hata: { ad: 'Size nasıl hitap edelim? Adınızı yazın.', eposta: 'Geçerli bir e-posta yazın, örneğin ad@alan.com.', mesaj: 'Birkaç kelime de olsa yazın.', onay: 'Size dönebilmemiz için onayınız gerekli.' },
    ok: 'Mesajınız bize ulaştı. Teşekkürler.',
    err: 'Gönderilemedi. Yazdıklarınız duruyor; yeniden deneyin ya da WhatsApp’tan iletin.', direkt: 'Doğrudan yazmak isterseniz', selam: 'Merhaba SRYVERSE,', el: 'Auguste Rodin, El etüdü, yaklaşık 1895. The Met, CC0.',
  },
  kurumsal: {
    baslik: 'Karmaşıklıktan ölçekte netliğe.', p: 'Ürünlerimizin arkasındaki mühendislik, kurumların kendi süreçleri için de çalışır. Önce gözlemler, sonra modelleriz; otomasyon en son gelir.',
    mBaslik: 'Metodoloji', kBaslik: 'Kimler için', cta: 'Sürecinizi anlatın',
    m: [['Gözlemle', 'İş akışlarını ve operasyonel darboğazları tespit et. Süreç, veri olmadan görünmez.'], ['Modelle', 'Süreci veri yapılarına ve ölçülebilir modellere dönüştür. Ölçemediğini yönetemezsin.'], ['Optimize et', 'Kritik karar noktalarını ve verimsizlikleri belirle.'], ['Otomatize et', 'Tekrarlayan, yüksek hacimli görevleri yapay zekâ ile devral. İnsan stratejiye odaklansın.'], ['Ölçeklendir', 'Çözümü bir platform olarak yayına al ve büyüt.']],
    k: [['İşe alım ekipleri', 'Doğru yeteneği daha tutarlı ölçütlerle işe alın.'], ['Gayrimenkul acenteleri', 'Mülkleri, müşterileri ve fırsatları eşleştirin.'], ['İnsan kaynakları', 'İnsan verilerini stratejik içgörülere dönüştürün.'], ['Operasyon ekipleri', 'İş akışlarını otomatize edin, sürtüşmeyi azaltın.'], ['İş analistleri', 'Veriyi, yapay zekâ yardımıyla kararlara dönüştürün.'], ['Dönüşüm liderleri', 'Geleceğin organizasyonunu inşa edin.']],
  },
  metrajSayfa: { okur: 'Bugün ne yapıyor?', l: ['DXF çizimindeki kolon, perde ve tarama geometrisini okur.', 'Beton hacmini ve kalıp alanını kesit ve yükseklikten hesaplar.', 'Donatı etiketlerini çözer; çapa göre ağırlık döker.', 'Sonucu Excel metraj cetveli olarak verir.'], durum: 'Nerede duruyor?', dp: 'Hesap motoru örnek çizimlerle çalışıyor. Gerçek projelerdeki farklı katman düzenleri ve yazım biçimleri üzerinde geliştirmeye devam ediyoruz. Sonuçlar bugün için mühendis kontrolünün yerine geçmez.' },
  alt: { urun: 'Ürünler', studyo: 'Stüdyo', iletisim: 'İletişim', kurumsal: 'Kurumsal çözümler', felsefe: 'Felsefe ve manifesto', arastirma: 'Araştırma', hak: 'Tüm hakları saklıdır.', sanat: 'Müze eserleri: The Metropolitan Museum of Art, Open Access (CC0).' },
}

const en = {
  dil: 'en', atla: 'Skip to content', menu: 'Menu', kapat: 'Close', yeniSekme: 'opens in a new tab',
  nav: { urunler: 'Products', teknoloji: 'Technology', arastirma: 'Research', lab: 'Lab', studio: 'Studio', contact: 'Contact' },
  ses: { ac: 'Sound on', kapa: 'Sound off' },
  seo: {
    home: ['SRYVERSE | AI, engineering and digital product studio', 'SRYVERSE is an independent technology studio building AI systems, intelligent business solutions and human-centred digital products: SkillMatch AI, EstateMatch, Memories and Metraj AI.'],
    research: ['Research and Development | SRYVERSE', 'The research questions SRYVERSE works on: meaning-based matching, the path from drawing to calculation, and AI that leaves the decision to people.'],
    lab: ['SRYVERSE LAB | AI, computational design and prototypes', 'SRYVERSE LAB: released work, prototypes and ongoing research, each labelled with its real status.'],
    corporate: ['Corporate Solutions | SRYVERSE', 'SRYVERSE corporate solutions: a five-step methodology that observes, models and turns processes into scalable products.'],
    vision: ['Philosophy and Manifesto | SRYVERSE', 'The SRYVERSE philosophy: technology exists for people, beauty is not the opposite of function, and AI is a tool rather than a goal.'],
    metraj: ['Metraj AI | In development | SRYVERSE', 'Metraj AI: a SRYVERSE product in development that reads architectural and structural drawings and computes quantities.'],
  },
  hero: {
    h: ['Technology with purpose.', 'Design with soul.'], p: 'We build AI systems, intelligent business solutions and human-centred digital products.',
    urun: 'Explore products', tek: 'Explore our technology',
    alt: 'Marble grave marker of a veiled woman, seated in thought with her hand to her face',
    kunye: 'Marble stele of a woman, mid-4th century BC. The Met, CC0. The mesh is computed from the height of its surface.',
  },
  urunler: {
    baslik: 'We research, design and build our own products.',
    l: {
      skillmatch: { ad: 'SkillMatch AI', p: 'AI-assisted recruitment and talent management.', alt: 'Why a candidate matches in SkillMatch: strengths and points to verify in the interview', b: [['Explore product', '/skillmatch'], ['Open the app', SKILL_APP]] },
      estatematch: { ad: 'EstateMatch', p: 'Intelligent property matching and portfolio management.', alt: 'Properties suggested to a client in EstateMatch, with the reasons', b: [['Explore (Turkish)', '/estatematch'], ['Open the app', ESTATE_APP]] },
      memories: { ad: 'Memories', p: 'Virtual and photo invitations, digital memory books, personalised design.', alt: 'Memories invitation designer: choosing a collection', b: [['Explore product', MEMORY_URL + '/'], ['Design an invitation', MEMORY_URL + '/davetiye/tasarla'], ['Design a memory book', MEMORY_URL + '/tasarla']] },
      metraj: { ad: 'Metraj AI', p: 'Technical drawing analysis and engineering calculation systems.', durum: 'In development', alt: 'Two columns and a wall that Metraj AI extracted from a sample drawing', b: [['View the project', '/metraj'], ['Ask for early access', '#contact']] },
    },
    not: 'The product screens are real; the candidates, clients and listings in them are fictional. The property photograph is representative. Artworks: The Boy Eutyches, AD 100–150; Quarenghi, plan of the Alexander Palace. The Met, CC0.',
  },
  tek: {
    baslik: 'Technology and engineering', giris: 'Four disciplines and one question: how does something scattered and uncertain become computable, and then usable?',
    anlam: {
      d: 'Artificial intelligence', h: 'Same meaning, different words.',
      p: 'A language model turns each sentence into a vector of hundreds of numbers. Sentences with close meanings have vectors that sit close together. This is how job requirements meet the phrases in a CV.',
      kip: 'Comparison method', kel: 'By word', anl: 'By meaning', sol: 'What the position asks', sag: 'What the candidate wrote',
      kelSon: 'No words in common. A keyword search cannot find this candidate.', anlSon: 'Each requirement scores highest with its counterpart in the CV.',
      not: 'Similarities and vector strips are real computations: the open-source all-MiniLM-L6-v2 model, sample phrases, the first 48 of 384 dimensions. This is not live SkillMatch output.',
    },
    veri: { d: 'Data and engineering', h: 'Lines turn into volume.', p: 'Closed lines in a technical drawing are recognised, combined with height, and turned into a model that can be calculated. Metraj AI does this for columns, walls and reinforcement.', a: 'Drawing', b: 'Model' },
    akis: {
      d: 'Digital transformation', h: 'Scattered work, one flow.', p: 'Transformation does not start with installing software. It starts with seeing how work really happens. We observe first, then model. Automation comes last.', a: 'Scattered', b: 'Integrated',
      n: [['Phone call', 'Staffing need'], ['Email chain', 'Approval'], ['Paper form', 'Application'], ['Spreadsheet', 'Evaluation'], ['Diary', 'Interview'], ['Filing cabinet', 'Onboarding']],
      not: 'A schematic, using recruitment as the example.', git: 'Our corporate methodology',
    },
    kat: {
      d: 'Creative technology', h: 'Layers turn into an experience.', p: 'An invitation is not a single picture. Paper, ornament, type and behaviour are designed as separate layers. Placed together, they become something you can touch.', a: 'Layers', b: 'Experience',
      l: ['Paper', 'Ornament', 'Type', 'Interaction'], kart: ['You are invited', 'A summer evening, a long table'], dugme: 'I will be there', basildi: 'See you soon', not: 'From the design files of the Memories Burgundy Heirloom collection. The button is an example and sends nothing.',
    },
    surgu: 'Move the transformation by hand',
  },
  aras: {
    baslik: 'Research and development', h: 'Our products begin with a research question.',
    p: 'Why is someone who describes the same skill in other words overlooked? When does a line in a drawing become a column that can be calculated? We frame the question, try the method, and carry what works into a product.',
    git: 'See the research', alt: 'The columns of the Parthenon turning into a computed mesh of points towards the right', kunye: 'Félix Bonfils, The Parthenon, 1870s. The Met, CC0. The mesh of points is computed from the light in the photograph.',
  },
  arasSayfa: {
    h: 'Frame the question, try the method, build the product.', giris: 'At SRYVERSE, research is not a separate department but the first stage of every product. We are working on two questions now.',
    anlam: { d: 'Artificial intelligence', h: 'How do different words find the same meaning?', p: ['In recruitment, candidates and positions are often compared word by word. Someone who describes the same skill differently never makes the list.', 'We compare sentences by what they mean. Switch between the two methods below and see the difference yourself.'], git: 'Explore SkillMatch AI' },
    veri: { d: 'Engineering', h: 'When does a line become a column?', p: 'A technical drawing is clear to a person; to a computer it is only lines. Metraj AI explores how to recognise the element in those lines and calculate its quantity from section and height.', git: 'View Metraj AI' },
    ilkeB: 'How do we work?', ilke: [['Reasons come before scores', 'A result that cannot show why it came out that way is of no use.'], ['People make the decision', 'The system prepares, compares and suggests. A person has the last word.'], ['Limits are written down', 'We do not present a prototype as a product, or a scenario as a result.']],
    acikB: 'What we have not answered yet', acik: ['How closely does matching agree with real hiring outcomes?', 'Can meaning be captured in Turkish as well as it is in English?', 'Can one engine read the drawing habits of different offices?'],
    yaz: 'If you are working on one of these questions, let’s meet.', git: 'Write to us about research',
  },
  dusunce: {
    q1: 'Everything begins with a question.', q2: 'What if it could be different?',
    p: 'The same thinking sits behind all our products: understand people and what they really need, find the form that suits it, and choose the technology last. A five-hundred-year-old drawing and a present-day algorithm look for the same thing: order within complexity.',
    git: 'Read the manifesto', alt: 'A drawing of a woman’s head by Leonardo, turning into computed points towards the right', kunye: 'Leonardo da Vinci, The Head of the Virgin, 1510–13. The Met, CC0. The mesh of points is computed from the light in the drawing.',
  },
  felsefe: {
    baslik: 'Philosophy',
    adim: [
      { h: 'Nature draws.', p: 'A leaf carries its own order and explains it to no one.', k: 'William Henry Fox Talbot, Leaf, ca. 1839. Among the first marks light left on paper.' },
      { h: 'People look for order.', p: 'One day the same veins become corridors, rooms, a courtyard.', k: 'Giacomo Quarenghi, plan of the Alexander Palace, 1792–96.' },
      { h: 'Technology brings it to life.', p: 'The plan opens into a product people can walk through.', k: 'EstateMatch, portfolio screen. Demo data.' },
    ],
    beyan: 'We design technology not only to make work easier, but to make human experience richer.',
  },
  metraj: {
    ad: 'Metraj AI', soz: 'The order within complexity.', durum: 'In development',
    p: 'A drawing hides thousands of measurements. Metraj AI reads those lines, recognises columns, walls and reinforcement, and turns a physical plan into a model that can be calculated. It is not on sale yet; we are still building it.',
    adim: ['Line', 'Volume', 'Calculation'], sutun: ['Element', 'Section', 'Height', 'Concrete'], el: ['Column 1', 'Column 2', 'Wall'], top: 'Total',
    not: 'Actual output of the Metraj AI engine, run on the project’s own sample DXF drawing.',
    alt: 'Two columns and a wall changing from plan drawing to three-dimensional model', haber: 'Write to us for early access',
  },
  surec: {
    baslik: 'How is a product born?', giris: 'Told through the making of an invitation.',
    a: [['Curiosity', 'A question comes before its answer.'], ['Observation', 'We look at people first, and at screens later.'], ['Research', 'Colour, cloth, paper. Every material has a memory.'], ['Design', 'The idea becomes a line for the first time.'], ['Engineering', 'The line learns to behave. This is the very code that joins the layers on the home page.'], ['Experience', 'And someone opens an invitation on their phone.']],
    soru: 'Where do the words of that night go the next morning?', not: ['Photos stay on phones.', 'The paper book is forgotten on the table.', 'The invitation gets lost in a chat.'],
    renk: tr.surec.renk, kart: ['You are invited', 'The seal is yours to open'], kurumsal: 'Our methodology for corporate projects',
  },
  manifesto: {
    baslik: 'Manifesto',
    m: ['Technology exists for people.', 'Beauty is not the opposite of function.', 'Artificial intelligence is a tool, not a goal.', 'Complexity can become a meaningful system.', 'Good products do more than work; they make you feel something.'],
    alt: 'Leonardo da Vinci’s drawing of a woman’s head, looking down', kunye: 'Leonardo da Vinci, The Head of the Virgin, 1510–13. The Met, CC0.',
  },
  eser: { baslik: 'The works and their sources', p: 'Classical art is not decoration on this site. Each work is the starting point of a product or a method.', rayAd: 'Gallery of works' },
  studyo: {
    baslik: 'Studio', h: 'An independent technology and digital product studio.',
    p: 'SRYVERSE brings artificial intelligence, engineering, data science, creative technology and human-centred design to the same table. It does research, develops technology and makes its own products. It applies the same method to the processes of organisations.',
    k: 'Founder: Şule Sıray, whose background is in industrial engineering, leads the studio’s research and the technical development of the products.',
    l: [['Corporate solutions', 'corporate'], ['Research and development', 'research'], ['Philosophy and manifesto', 'vision']],
  },
  lab: {
    baslik: 'SRYVERSE LAB', giris: 'AI research, computational design, interaction experiments and engineering prototypes.', git: 'Enter the Lab', ac: 'Open', surgu: 'From marble to point cloud',
    aciklama: 'Every piece here carries its real status. Released work, prototypes and open research are kept apart.',
    g: [
      { b: 'Released', p: 'Work you can use today, or that runs on this site.', i: [
        { t: 'Thinking form', s: 'Computational design', p: 'The height of a 2,400-year-old marble is computed; its surface dissolves into a wireframe, then into a cloud of thirty-six thousand points. It opens our home page.', canli: true },
        { t: 'Bridge of meaning', s: 'Artificial intelligence', p: 'An interactive explanation of how sentences become vectors and how close meanings find each other. Its numbers were computed with an open-source model.', anlam: true, href: '#technology' },
        { t: 'Computed light', s: 'Computational design', p: 'The covers, paper and shadows in Memories are ray traced from the real design files.', img: ['/studio/mb-heritage.webp', 700, 900, 'Ray-traced cover of a burgundy memory book'], href: MEMORY_URL },
      ] },
      { b: 'Prototypes', p: 'They work, but they are not products yet.', i: [
        { t: 'Quantity engine', s: 'Engineering prototype', p: 'An engine that reads a DXF drawing and turns it into concrete, formwork and reinforcement quantities. It runs on sample drawings and is being developed for the varied layer structures of real projects.', img: ['/studio/quarenghi.webp', 1400, 996, 'Quarenghi’s palace plan and elevation'], href: '/metraj' },
        { t: 'İZ', s: 'Interaction experiment', p: 'A WebGL story that turns the search for a home into a city you travel through. Made for EstateMatch. Its listings and numbers are a scenario.', img: ['/studio/lab-iz.webp', 1280, 720, 'A frame from the İZ prototype: a misty field of buildings'], href: '/prototip/iz.html' },
      ] },
      { b: 'In research', p: 'There is a question and a method; the answer is not settled.', i: [
        { t: 'Meaning-based matching', s: 'AI research', p: 'How do people who describe the same skill in other words avoid being overlooked? The question behind SkillMatch AI. Testing it against real hiring outcomes is the next step.', img: ['/studio/sm-kriter.webp', 556, 607, 'SkillMatch matching criteria and their weights'], href: '/research' },
        { t: 'Paper editor', s: 'Concept', p: 'A tool for editing the background, ornament, photo and type of an invitation as separate layers, ready for print. Not built yet.' },
      ] },
    ],
  },
  iletisim: {
    baslik: 'Let’s imagine something that does not exist yet.', konu: 'What shall we talk about?',
    konular: ['Collaboration', 'Corporate product demo', 'Project development', 'Creative technology', 'Metraj AI early access', 'Research'],
    ad: 'Your name', eposta: 'Email', sirket: 'Company (if any)', onay: 'I agree to my details being processed so you can reply to this message.', mesaj: 'What you have in mind', gonder: 'Send', gidiyor: 'Sending',
    hata: { ad: 'What should we call you? Please add your name.', eposta: 'Please enter a valid email, such as name@domain.com.', mesaj: 'Please write a few words.', onay: 'We need your consent to get back to you.' },
    ok: 'Your message has reached us. Thank you.',
    err: 'It could not be sent. Your text is still here; try again or use WhatsApp.', direkt: 'Prefer to write directly?', selam: 'Hello SRYVERSE,', el: 'Auguste Rodin, Study of a hand, ca. 1895. The Met, CC0.',
  },
  kurumsal: {
    baslik: 'From complexity to clarity at scale.', p: 'The engineering behind our products also works for an organisation’s own processes. We observe first, then model; automation comes last.',
    mBaslik: 'Methodology', kBaslik: 'Who it is for', cta: 'Tell us about your process',
    m: [['Observe', 'Find the workflows and operational bottlenecks. Without data, a process is invisible.'], ['Model', 'Turn the process into data structures and measurable models.'], ['Optimise', 'Identify critical decision points and inefficiencies.'], ['Automate', 'Let AI take over repetitive, high-volume tasks so people can focus on strategy.'], ['Scale', 'Release the solution as a platform and grow it.']],
    k: [['Recruitment teams', 'Hire the right talent with more consistent criteria.'], ['Real estate agencies', 'Match properties, clients and opportunities.'], ['HR departments', 'Turn people data into strategic insight.'], ['Operations teams', 'Automate workflows and reduce friction.'], ['Business analysts', 'Turn data into decisions with the help of AI.'], ['Transformation leaders', 'Build the organisation of the future.']],
  },
  metrajSayfa: { okur: 'What does it do today?', l: ['Reads column, wall and hatch geometry in a DXF drawing.', 'Computes concrete volume and formwork area from section and height.', 'Parses reinforcement labels and lists weight by diameter.', 'Delivers the result as an Excel quantity sheet.'], durum: 'Where does it stand?', dp: 'The engine works on sample drawings. We are still developing it for the different layer structures and labelling habits of real projects. For now, its results do not replace an engineer’s review.' },
  alt: { urun: 'Products', studyo: 'Studio', iletisim: 'Contact', kurumsal: 'Corporate solutions', felsefe: 'Philosophy and manifesto', arastirma: 'Research', hak: 'All rights reserved.', sanat: 'Museum works: The Metropolitan Museum of Art, Open Access (CC0).' },
}
export default { tr, en }
