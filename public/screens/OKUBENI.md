# Ekran Görüntüleri

EstateMatch detay sayfasındaki "Ürün turu" bölümü bu klasördeki görselleri kullanır.

## Mevcut dosyalar

| Dosya | Ekran |
|---|---|
| `dashboard.png` | Panel — metrikler, aktivite trendi, AI öngörüleri |
| `portfolio.png` | Portföy — ilan kartları, AI skorları |
| `import.png` | İlan aktarımı — Sahibinden / Hürriyet Emlak / Emlakjet |
| `listing.png` | İlan detayı — nitelikler + eşleşen müşteriler |
| `match.png` | Müşteri detayı — dönüşüm, risk, AI eşleşme skoru |
| `pipeline.png` | İş akışı — Kanban satış hunisi |
| `calendar.png` | Takvim — randevular ve takip araması |
| `generator.png` | İlan üreteci — AI ile çoklu mecra içeriği |
| `reports.png` | Raporlar — ciro, huni, danışman performansı |

Sıra ve açıklamalar `src/EstateMatchPage.jsx` içindeki `SCREENS` dizisinde tanımlı.

## Görselleri değiştirmek

Aynı dosya adıyla üzerine yaz, sayfayı yenile. Dosya adları birebir eşleşmeli.

Yeni ekran eklemek için `SCREENS` dizisine bir satır ekle ve görseli
`<key>.png` adıyla bu klasöre koy.

## Optimizasyon

Görseller 1600px genişliğe ölçeklenip 200 renkli palete indirildi
(3.2 MB → 939 KB). Yeni görsel eklerken benzer bir optimizasyon iyi olur;
istersen bunu ben yapabilirim.

## Gizlilik notu

Bu görseller yayına gidiyor. Yeni görsel eklerken gerçek müşteri
isim/telefon/e-postalarının demo veri olduğundan emin ol.

Mevcut görsellerde "Demo Gayrimenkul" hesabı kullanılmış; yine de
`match.png` ve `pipeline.png` içinde görünen telefon numaralarını
kontrol etmende fayda var.

## Dosya yoksa ne oluyor?

Sayfa kırılmaz — o sekmede animasyonlu bir yer tutucu görünür.

---

# SkillMatch AI ekranları

SkillMatch sayfasının görselleri artık burada değil, `public/sk/` altında:

| Klasör | İçerik |
|---|---|
| `sk/screens/` | Ürün ekranları (avif + webp, `-760` mobil boyutu) |
| `sk/film/` | Tanıtım filmi, 8 kısa bölüm, posterler, ön görüşme sesi |
| `sk/face/` | Portre yükseklik haritaları (Lee Perry-Smith taraması, CC BY 3.0) |
| `sk/og.jpg` | Sosyal medya paylaşım görseli |

Ekranların adı, alt metni ve "gerçek ekran / temsili gösterim" etiketi
`src/skill/bits.jsx` içindeki `SHOTS` listesindedir. Yeni ekran eklerken yalnızca
demo verisi kullanın; gerçek aday adı, e-posta veya telefon içeren görsel koymayın.
Otomasyonlar ve Setup Center için henüz ekran yok.
