# MRZ Batch 05 — Pedesaan V3 (REVISI LINGKUNGAN)

Gunakan ZIP revisi ini, bukan ZIP Batch 05 sebelumnya. Paket berisi 25 entri: 9 preset, 5 bangunan, 11 potongan. Katalog dasar GitHub 129 entri (blob `7ff23f452b862bd943531c8e25129c505eceebeb`); total setelah upload 154. Core dan TSX tidak berubah.

## Scope
Hanya lingkungan pedesaan dan komponen fisik pembentuknya. Sawah, kebun, ladang jagung, kelapa, perahu statis, kandang, lumbung, sumur, pagar dan utilitas tetap ada sebagai bagian lingkungan. Tidak ada efek tanaman, hewan, kendaraan atau pemeran baru. Objek edukasi mandiri dibuat pada kategori masing-masing nanti. Proses perubahan objek disusun AI sesuai narasi, bukan diproduksi massal sebagai animasi proses pada batch ini.

## Instalasi
1. Upload `bahan/` dan `uji/` sesuai jalur. Uji menggunakan petani bawaan engine.
2. Upload `katalog.json` setelah file resource ada. Bila katalog repo sudah berubah dari baseline, merge tanpa menghapus entri lain.
3. Uji di Canvas melalui `uji/uji_pedesaan_01.js` hingga `05.js`.
4. README dan QA JSON opsional. Tidak perlu menghapus apa pun di GitHub karena Batch 05 awal belum diunggah.

## Resource baru
- `bangunan/rumah_kayu` — Rumah kayu panggung tradisional dengan teras dan tangga.
- `potongan/jalan_desa` — Jalan tanah dengan dua jejak roda.
- `potongan/petak_sawah` — Sawah berair dengan rumpun padi dan pematang, opsi panen.
- `potongan/kebun_sayur` — Bedengan tanah dan barisan sayuran.
- `potongan/kebun_buah` — Kebun sembilan pohon buah dengan lorong.
- `potongan/ladang_jagung` — Barisan jagung dan tanah ladang.
- `potongan/sumur_desa` — Sumur batu dengan timba dan rangka kayu.
- `potongan/pagar_bambu` — Pagar bambu modular, arah dan panjang bisa diatur.
- `potongan/pohon_kelapa` — Pohon kelapa dengan pelepah dan buah.
- `potongan/perahu_nelayan` — Perahu kayu bercadik statis.
- `potongan/dermaga_kayu` — Dermaga papan kayu statis sebagai target kamera.
- `potongan/tumpukan_jerami` — Tumpukan jerami kering.
- `bangunan/gubuk_sawah` — Gubuk kayu terbuka beratap pelana.
- `bangunan/kandang_ternak` — Kandang beratap dengan pagar, pintu terbuka dan palung pakan.
- `bangunan/lumbung_padi` — Bangunan kayu tertutup untuk menyimpan hasil panen.
- `bangunan/warung_desa` — Warung kayu dengan konter terbuka.
- `preset/perkampungan_desa` — Kampung rumah panggung, sumur, warung dan jalan tanah dengan jaringan listrik.
- `preset/persawahan_desa` — Hamparan sawah berpematang, gubuk dan jalur petani.
- `preset/perkebunan_desa` — Kebun buah dan sayur berdampingan dengan gubuk dan jalan kebun.
- `preset/peternakan_desa` — Kandang, lumbung, palung pakan dan halaman peternakan tanpa hewan bawaan.
- `preset/jalan_pedesaan` — Jalan desa, rumah kayu, kebun kecil, tiang listrik dan pagar bambu.
- `preset/desa_pesisir` — Permukiman pesisir, pantai, dermaga kayu dan perahu nelayan statis.
- `preset/desa_pegunungan` — Desa kayu di kaki bukit lokal, kebun, jalan dan pepohonan.
- `preset/ladang_pertanian` — Ladang jagung dan sayur dengan lumbung, gubuk dan sumur.
- `preset/pasar_desa` — Pasar desa dengan lapak hasil kebun, warung, lorong pembeli dan sumur.

## QA revisi
- 18 file JS lulus node --check; 67 import relatif diperiksa terhadap manifest baseline dan file paket; 25 entri baru memiliki ekspor yang sesuai.
- 129 entri lama identik; tidak ada efek atau pemeran baru dalam paket ini.
- Geometri tidak berubah (hanya komentar satu preset). 75 kombinasi geometri lulus pada paket awal; tidak diuji ulang pada revisi ini. Skrip uji diganti menggunakan petani bawaan; eksekusi harness revisi, WebGL, dan Gemini Canvas NOT RUN.
