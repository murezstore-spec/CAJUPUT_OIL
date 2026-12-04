# MRZ — Full Batch Luar Angkasa (Panduan V3)

Satu paket, tiga set internal: 5 fase Bulan, 10 objek tata surya, 11 fenomena astronomi. 26 ID `efek/*` mandiri, 3 file JS. Setiap varian mempunyai ekspor pertama sendiri dan dapat digambar dengan `(p,t,{})`, tanpa bergantung pada parameter tambahan. Ilustrasi kartun edukasi, bukan skala atau simulasi astronomi. Fase Bulan sabit/separuh/cembung menggunakan orientasi membesar; bukan orientasi geografis tetap. Matahari terbit/terbenam adalah ikon penjelas. Cuaca atmosfer (awan/hujan/petir/pelangi) tidak masuk scope paket luar angkasa ini.

## Instalasi
1. Upload tiga file `bahan/efek/*.js` dan tiga file `uji/*.js` sesuai path repo `murezstore-spec/CAJUPUT_OIL`. Jangan upload folder pembungkus ZIP. Jangan timpa `kartun.js` atau TSX.
2. Setelah resource tersedia, replace `katalog.json` dengan file dalam ZIP. Katalog mempertahankan 14 entri aktual di GitHub saat diperiksa (versi katalog 2); jumlah baru 40. Jika repo sudah berubah setelah snapshot ini, merge 26 entri baru ke katalog terbaru daripada menimpa perubahan orang lain.
3. Refresh aplikasi. Jika cache lama, purge path yang berubah via jsDelivr (terutama katalog).

## Uji opsional
Ganti import cerita pada TSX uji yang kompatibel dengan engine kamera otomatis, satu file per sesi baru:
- `uji/uji_bulan.js` (10 dtk)
- `uji/uji_tata_surya.js` (10 dtk)
- `uji/uji_fenomena_angkasa.js` (11 dtk)
Ketiganya memakai `kameraOtomatis`, `fxCard` dan `start`; label hanya ada pada cerita uji. Tidak perlu membuat TSX baru.

## QA
- PASS: sintaks JS, 26 ID unik, ekspor fungsi dan INFO, 14 entri baseline cocok fingerprint JSON per entri dengan GitHub, pemanggilan 26 fungsi pada tiga waktu, determinisme, 26 shot dengan start/camera mock tanpa gap.
- PASS: 78 raster SVG transparan dengan Pen/ell/blob dari arsip source engine lokal (adaptor SVG, bukan WebGL); area isi tidak memotong batas kanvas (guard 35–565, sisi terpanjang >=410 px), 17 efek berubah terhadap waktu; 9 statis.
- NOT RUN: import bundle produksi aktual, WebGL/Gemini Canvas, pemilihan otomatis AI, ekspor video.
- Catatan: panduan menyebut versi bundle `2.1-lebar`; sumber `sumber/kartun.ts` yang terbaca di GitHub masih menyatakan `2-kamera`. API yang dipakai diverifikasi terhadap source repo, bukan versi runtime bundle; tidak ada perubahan engine.
