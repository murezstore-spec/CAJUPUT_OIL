# MRZ — Batch 04 Perkotaan (Panduan V3)

## Isi paket
41 entri baru (10 preset, 9 bangunan, 14 potongan, 8 efek); katalog kumulatif 115 entri. Baseline katalog 74 entri, SHA blob GitHub `06906e9ab49308d27f86a25ff124975fdbb8278a`. Seluruh entri lama dipertahankan. Enam bangunan mengadaptasi geometri sumber lokasi lama yang SHA-nya cocok dengan GitHub; file lama tidak ditimpa. Mesin dan TSX tidak disertakan atau diubah.

### Upload
1. Ekstrak ZIP. Upload file `bahan/` dan `uji/` ke folder yang sama di repo `murezstore-spec/CAJUPUT_OIL`.
2. Setelah file resource tersedia, timpa `katalog.json`. Jika katalog di repo telah berubah setelah baseline ini, gabungkan entri baru ke versi terakhir, jangan hilangkan penambahan pihak lain.
3. Untuk uji, ganti `contoh_ayam.js` pada TSX pengujian menjadi salah satu `uji/uji_perkotaan_01.js` s.d. `05.js` atau `uji/uji_transportasi_kota_01.js` / `02.js`. Muat mesin. Purge cache CDN file baru/berubah jika diperlukan.

### Batasan
- Area berjalan adalah permukaan rata, bukan trotoar bertingkat. Bangunan tampak luar, pintu dekoratif, bukan interior.
- Kendaraan di preset statis. Efek kendaraan animasi roda / lampu, bukan navigasi fisik kendaraan 3D. Air mancur adalah geometri statis. Lampu lalu lintas ilustratif, bukan simulasi pengaturan lalu lintas aktual.
- Pagar/pohon/tanah bawaan repo tetap dipakai; file `preset_jalan_depan_rumah.js` lama dan dependensi hilang tidak diperbaiki (di luar scope).
- Tes lokal: Three.js dari bundle lama dengan material/scene dan kamera uji pengganti, dimensi pohon mengikuti source repo. 99 konfigurasi geometri (3 per 33 entri), 40 frame efek (5 per 8), determinisme, sintaks 31 JS, 7 skrip uji dengan simulasi jadwal PASS. Maksimum 695 mesh pada sampel. Browser lokal gagal membuat WebGL context: preview 3D dan runtime Gemini Canvas NOT RUN. Pen untuk efek diuji dengan Chromium offline. Tidak ada klaim kamera atau video final telah lolos.

## Preset & titik
- `preset/pusat_kota` — area: plaza, trotoar; titik: kantor, apartemen, toko, lampuJalan, bangku, mobil; uji: `uji/uji_perkotaan_01.js`.
- `preset/komplek_perumahan` — area: halamanModern, halamanDuaLantai, halamanMewah, trotoar; titik: rumahModern, rumahDuaLantai, rumahMewah, pintuModern, pintuDuaLantai, pintuMewah, mobil; uji: `uji/uji_perkotaan_01.js`.
- `preset/jalan_perkotaan` — area: trotoar, depanToko, depanHalte; titik: toko, tokoDua, tokoTiga, halte, bus, mobil, lampuJalan; uji: `uji/uji_perkotaan_02.js`.
- `preset/persimpangan_perkotaan` — area: trotoarKiri, trotoarKanan, trotoarDepan, penyeberangan; titik: lampuMerah, lampuHijau, zebra, mobilKiri, mobilKanan, tokoKiri, tokoKanan; uji: `uji/uji_perkotaan_02.js`.
- `preset/pasar_tradisional` — area: lorongPasar, jalurMasuk; titik: lapakBuah, lapakSayur, lapakKain, lapakSeberang, pintuPasar; uji: `uji/uji_perkotaan_03.js`.
- `preset/taman_kota` — area: jalurDepan, jalurBelakang, jalurKiri, jalurKanan, depanKolam; titik: airMancur, bangku, bangkuBelakang, pohon, lampu; uji: `uji/uji_perkotaan_03.js`.
- `preset/kawasan_industri` — area: halamanPabrik, pintuMasuk; titik: pabrikKiri, pabrikKanan, pintuPabrik, cerobong, mobil; uji: `uji/uji_perkotaan_04.js`.
- `preset/stasiun_kereta` — area: plaza, peronKiri, peronKanan; titik: gedungStasiun, pintuStasiun, peron, kereta, bangku; uji: `uji/uji_perkotaan_04.js`.
- `preset/lingkungan_sekolah` — area: halaman, lapangan, gerbang; titik: sekolah, pintuSekolah, lapangan, bangku, gerbang; uji: `uji/uji_perkotaan_05.js`.
- `preset/kawasan_pertokoan` — area: plazaBelanja, trotoar; titik: tokoSatu, tokoDua, tokoTiga, tokoEmpat, tokoLima, parkir, bangku; uji: `uji/uji_perkotaan_05.js`.

## Daftar entri baru
- `bangunan/rumah_modern` — Rumah modern minimalis tanpa tanah, pagar, atau halaman.
- `bangunan/rumah_dua_lantai` — Rumah dua lantai dengan balkon tanpa tanah, pagar, atau halaman.
- `bangunan/rumah_mewah` — Rumah mewah berportiko tanpa tanah, pagar, atau halaman.
- `bangunan/gedung_kantor` — Gedung kantor dengan menara kaca tanpa tanah, pagar, atau halaman.
- `bangunan/gedung_sekolah` — Gedung sekolah dengan jam fasad tanpa tanah, pagar, atau halaman.
- `bangunan/gedung_apartemen` — Gedung apartemen dengan balkon tanpa tanah, pagar, atau halaman.
- `potongan/jalan_kota` — Jalan aspal dua arah dengan marka dan trotoar rata tanah.
- `potongan/persimpangan_kota` — Persimpangan empat arah dengan zebra cross.
- `potongan/lampu_jalan` — Tiang lampu jalan, lampu dapat dinyalakan.
- `potongan/lampu_lalu_lintas` — Lampu lalu lintas merah kuning hijau, warna dapat dipilih.
- `potongan/bangku_kota` — Bangku taman kayu dengan rangka logam.
- `potongan/tempat_sampah_kota` — Tempat sampah perkotaan.
- `potongan/halte_kota` — Halte bus beratap dengan bangku dan panel kaca bergaya kartun.
- `potongan/air_mancur` — Kolam air mancur statis untuk taman kota.
- `potongan/lapak_pasar` — Lapak beratap kain dengan keranjang buah dan sayuran.
- `potongan/rel_kereta` — Rel lurus dengan bantalan dan alas kerikil.
- `potongan/peron_kereta` — Peron beratap dengan marka batas aman.
- `potongan/mobil_statis` — Mobil statis 3D untuk parkir atau dekorasi jalan.
- `potongan/bus_statis` — Bus statis 3D untuk halte dan terminal.
- `potongan/kereta_statis` — Dua gerbong kereta statis untuk peron.
- `bangunan/ruko` — Ruko dua lantai dengan etalase dan kanopi.
- `bangunan/pabrik` — Gedung industri dengan atap bergerigi dan cerobong.
- `bangunan/stasiun` — Gedung stasiun dengan pintu lebar, jam dan atap kanopi.
- `preset/pusat_kota` — Pusat kota dengan kantor, apartemen, ruko, jalan dua arah dan plaza.
- `preset/komplek_perumahan` — Kompleks tiga rumah berbeda dengan halaman, pagar, pohon dan jalan lingkungan.
- `preset/jalan_perkotaan` — Jalan kota dengan trotoar, deretan ruko, halte, lampu, mobil dan bus statis.
- `preset/persimpangan_perkotaan` — Persimpangan empat arah, zebra cross, lampu lalu lintas, dan bangunan di sudut.
- `preset/pasar_tradisional` — Pasar terbuka dengan dua baris lapak buah dan sayur serta lorong pembeli.
- `preset/taman_kota` — Taman kota dengan kolam air mancur, jalur pejalan kaki, bangku, dan pepohonan.
- `preset/kawasan_industri` — Kawasan industri dengan dua pabrik, halaman bongkar muat, jalan akses dan pagar.
- `preset/stasiun_kereta` — Stasiun kereta dengan gedung, peron beratap, rel, dan kereta berhenti.
- `preset/lingkungan_sekolah` — Sekolah dengan halaman upacara, lapangan olahraga, jalan dan pintu pagar.
- `preset/kawasan_pertokoan` — Deretan ruko dengan etalase, plaza belanja, bangku dan tempat parkir.
- `efek/mobil` — Mobil pribadi tampak samping, roda berputar.
- `efek/bus` — Bus kota dengan jendela dan roda berputar.
- `efek/truk` — Truk pengangkut barang, roda berputar.
- `efek/motor` — Sepeda motor tampak samping, roda berputar.
- `efek/sepeda` — Sepeda dengan pedal dan roda berputar.
- `efek/kereta` — Kereta penumpang tampak samping, roda berputar.
- `efek/ambulans` — Ambulans generik dengan lampu berkedip.
- `efek/lampu_lalu_lintas` — Ilustrasi siklus merah, kuning, hijau (bukan durasi lalu lintas nyata).
