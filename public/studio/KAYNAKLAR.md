# Görsellerin kaynağı

Bütün dosyalar `tools/studio/varliklar.py` ile üretilir.

## The Metropolitan Museum of Art, Open Access (CC0)

| Dosya | Eser | Met nesne no |
|---|---|---|
| heykel*, alan-ic | Bir kadının mermer mezar steli, MÖ 4. yüzyıl ortası | 254597 |
| yaprak | William Henry Fox Talbot, Yaprak | 286724 |
| plan | Giacomo Quarenghi, Aleksandr Sarayı planı | 335928 |
| roma | Giovanni Domenico de Rossi, Roma planı | 414811 |
| sutunlar | Parthenon fotoğrafı | 262990 |
| leonardo | Leonardo da Vinci, Meryem'in Başı | 337496 |
| rodin-el | Auguste Rodin, El etüdü | 191852 |
| portre-NNN | Dosya adındaki sayı nesne numarasıdır | 547860, 547951, 437869, 547856, 267426, 437397, 435802, 547768 |

Kayıt: `https://www.metmuseum.org/art/collection/search/<nesne no>`

`alan-ic.png` fotoğraf değildir: heykelin yüksekliğidir, 16 bit değerler iki renk kanalına bölünerek saklanır. Kayıplı biçime çevirmeyin.
`noktalar.bin` felsefe sahnesindeki yaprak, plan ve ekran noktalarıdır.

## SRYVERSE'in kendi malzemesi

- `mb-*`, `kit-*`: Memories'in tasarım dosyaları ve davetiye tasarım ekranı. Kişisel fotoğraf, isim ya da
  nişan hikâyesi içermez; o hikâye yalnız Memories sitesindedir. Misafir içeriği hiçbir zaman eklenmez.
- `sm-*`: SkillMatch ekranları, kurgusal aday verisi.
- `lab-iz`: `/prototip/iz.html` prototipinden bir kare.

## Hesaplanmış ağlar (`ag-*`)

`varliklar.py ... motif` adımı bir görselin ışığından nokta ağı hesaplar ve eseri o ağa çözer.

- `kontur.bin`: heykelin `alan-ic.png` yükseklik alanından hesaplanan eş yükselti çizgileri (`tools/studio/kontur.py`).
- `ag-portre`: Eutyches adlı çocuk (547951).
- `ag-villa`: EstateMatch'in temsili mülk fotoğrafı; gerçek bir ilan değildir.

`src/studio/vektor.json`, `tools/studio/vektor.py` ile açık kaynaklı all-MiniLM-L6-v2 (Apache 2.0) modelinden hesaplanır.

## Işın izlenmiş nesneler (`tools/studio/nesne.py`, Blender)

- `nesne-skillmatch`: "Infinite, 3D Head Scan", Lee Perry-Smith, CC BY 3.0 (www.triplegangers.com). Taramadan yatay kesit çizgileri çıkarıldı, bağ ağı eklendi.
- `nesne-estatematch`, `nesne-memories`, `nesne-metraj`, `duvar-*`: tamamen kodla modellendi, dış kaynak yoktur.
- `masa`: kodla modellendi; kâğıttaki çizgiler `kontur.bin`den gelir (The Met, CC0).
- `gren.png`: hesaplanmış gürültü.
