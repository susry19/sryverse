/* Etkileşimli sahnelerin ortak kurgusal verisi. Tüm sahneler aynı kaynaktan hesaplar;
   hiçbir yerde canlı sisteme istek atılmaz. */
export const REQ = {
  haccp: ['HACCP', 'HACCP'], makine: ['Bulaşık makinesi', 'Dish machine'], kimyasal: ['Kimyasal dozajlama', 'Chemical dosing'], gece: ['Gece vardiyası', 'Night shift'],
  servis: ['Servis hazırlığı', 'Service prep'], misafir: ['Misafir iletişimi', 'Guest communication'], hijyen: ['Hijyen', 'Hygiene'], vardiya: ['Vardiyalı çalışma', 'Shift work'], tepsi: ['Tepsi taşıma', 'Tray service'],
  kat: ['Kat hizmetleri', 'Housekeeping'], temizlik: ['Oda temizliği', 'Room cleaning'], detay: ['Detay odaklılık', 'Attention to detail'],
}
export const POS = [
  { id: 'steward', ad: 'Steward', dep: 'Culinary', yil: 2, req: ['haccp', 'makine', 'kimyasal', 'gece'] },
  { id: 'komi', ad: 'Commis Waiter', trAd: 'Komi', dep: 'F&B Service', yil: 1, req: ['servis', 'misafir', 'hijyen', 'vardiya', 'tepsi'] },
  { id: 'room', ad: 'Room Attendant', dep: 'Housekeeping', yil: 2, req: ['kat', 'temizlik', 'detay'] },
]
export const ADAY = [
  { id: 'emre', ad: 'Emre D.', bas: 'ED', rol: ['Bulaşıkhane görevlisi', 'Dishwashing steward'], yil: { steward: 8 },
    cv: [
      [['Steward, otel mutfağı, 8 yıl', 'Steward, hotel kitchen, 8 years'], ['@steward']],
      [['HACCP kurallarına göre hijyen ve sanitasyon', 'Hygiene and sanitation to HACCP rules'], ['haccp', 'hijyen']],
      [['Endüstriyel bulaşık makinesi kullanımı ve bakımı', 'Industrial dish machine operation and care'], ['makine']],
      [['Son iki yıl gece ekibinde vardiya planlama', 'Shift planning on the night team, last two years'], ['gece', 'vardiya']],
    ] },
  { id: 'kerem', ad: 'Kerem A.', bas: 'KA', rol: ['Mutfak yardımcısı', 'Kitchen assistant'], yil: { steward: 1 },
    cv: [
      [['Mutfak yardımcısı, restoran, 1 yıl', 'Kitchen assistant, restaurant, 1 year'], ['@steward']],
      [['HACCP ve hijyen eğitimi', 'HACCP and hygiene training'], ['haccp', 'hijyen']],
      [['Bulaşık makinesi ve ekipman temizliği', 'Dish machine and equipment cleaning'], ['makine']],
      [['Kimyasal dozajlama ve stok takibi', 'Chemical dosing and stock tracking'], ['kimyasal']],
    ] },
  { id: 'murat', ad: 'Murat D.', bas: 'MD', rol: ['Servis elemanı', 'Service assistant'], yil: { komi: 2 },
    cv: [
      [['Servis elemanı, restoran, 2 yıl', 'Service assistant, restaurant, 2 years'], ['@komi']],
      [['Masa ve servis hazırlığı', 'Table setting and service prep'], ['servis']],
      [['Misafir karşılama ve sipariş alma', 'Greeting guests and taking orders'], ['misafir']],
      [['Hijyen eğitimi, akşam ve hafta sonu vardiyaları', 'Hygiene training, evening and weekend shifts'], ['hijyen', 'vardiya']],
    ] },
  { id: 'selin', ad: 'Selin A.', bas: 'SA', rol: ['Kat görevlisi', 'Room attendant'], yil: { room: 3 },
    cv: [
      [['Kat hizmetleri, şehir oteli, 3 yıl', 'Housekeeping, city hotel, 3 years'], ['@room', 'kat']],
      [['Günlük oda ve genel alan temizliği', 'Daily room and public area cleaning'], ['temizlik', 'hijyen']],
      [['Zemin bakımı ve kimyasal dozajlama', 'Floor care and chemical dosing'], ['kimyasal']],
      [['HACCP farkındalık eğitimi', 'HACCP awareness training'], ['haccp']],
    ] },
]
export const AGIRLIK = { deneyim: 35, yetkinlik: 65 }
export function eslestir(a, p) {
  const kanit = {}
  a.cv.forEach(([, k], i) => k.forEach(x => { if (!(x in kanit)) kanit[x] = i }))
  const var_ = p.req.filter(r => r in kanit), yok = p.req.filter(r => !(r in kanit))
  const yil = a.yil[p.id] || 0, den = Math.min(1, yil / p.yil), yet = var_.length / p.req.length
  return { skor: Math.round(den * AGIRLIK.deneyim + yet * AGIRLIK.yetkinlik), den, yet, yil, kanit, var_, yok }
}
/* Kadro tablosu: filmdeki demo ortamı ekranındaki satırlar */
export const KADRO = [['Room Attendant', 2.9], ['Steward', 2.0], ['Waiter', 1.9], ['Demi Chef de Partie', 1.1], ['Sous Chef', 1.0], ['Commis', 1.0]]
