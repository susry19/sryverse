# Memories reklam seti

Videoları ve görselleri Memories sitesinin gerçek ekranlarından üretir. İsimler (Ayşe & Mehmet), tarih ve mekân kurgusaldır;
kurucunun nişan hikâyesi, fotoğrafları ve misafir notları kullanılmaz. Çıktılar depoya konmaz.

Bir malzeme klasörü (`M`) açın, komutları `M` içinde çalıştırın (Playwright ve ffmpeg gerekir):

1. `M/src`: `https://memories.sryverse.com/vitrin/heirloom/<koleksiyon>-1024.webp`, dosya adı `heir-<koleksiyon>-1024.webp`
2. `M/fonts`: `npm i @fontsource/{eb-garamond,pinyon-script,great-vibes,bodoni-moda}`
3. `node kayit.cjs <sıra> <ad>`: zarf açılışı, 10 kat yavaşlatılarak kare kare (`0 burgundy`, `1 olive`, `2 ivory`, `3 midnight`, `4 garden`, `5 film`)
4. `node kapak.cjs yaz burgundy-heirloom`, `node kapak.cjs k <koleksiyonlar>`, `node detay.cjs burgundy-heirloom`: anı defteri ekranları.
   `kapak.cjs yaz` kapakları kaydettikten sonra iç sayfa adımında durur; iç sayfa, masa kartı ve misafir ekranını `detay.cjs` alır.
5. `python3 muzik.py M/ses`: özgün müzikler (hazır kayıt yok)
6. `node cek.cjs M <çıktı> <zarf|kumas|yaz|defter> <1080x1920|1080x1350|1920x1080> [önizleme saniyeleri]`
7. `node gorsel.cjs M <çıktı>`: gönderi, kaydırmalı, hikâye ve Google görselleri

`sahne.html` video zaman çizelgesidir; dikeyde yazılar Reels güvenli alanında durur (üst %14, alt %35, yan %6).
`metinler.js` bütün reklam metinleridir; `sayfa.html` hepsini gösteren sayfadır (videolar `v/`, görseller `g/` altında).
