# MRZ BASIC PACK 02 — V3

**Baseline**: katalog GitHub main 271 entri (blob `800ad7850795b7f6139cba6e02027573467eabb8`). Tambahan 112 entri; total 383. Resource baru saja; tidak ada engine, TSX, atau file lama yang diubah.

## Instalasi
1. Ekstrak ZIP. Upload folder `bahan/` dan `uji/` mengikuti jalur di repo, commit dahulu.
2. Replace `katalog.json` setelah file sudah ada di repo. Jika katalog repo sudah berubah sejak baseline, merge entri baru, jangan timpa entri terbaru.
3. Jalankan `uji/uji_basic_pack_02_gabungan.js` lewat TSX uji seperti biasa. Uji per kategori tersedia di `uji/`.
4. Jika CDN belum update, purge path yang diperlukan, kemudian reload.

## Kontrak
- Efek 600×600, latar transparan, fungsi mandiri `(p,t,o={})`; aplikasi dapat memanggil dengan `{}`. Semua ilustrasi statis.
- Preset `subjek`, `area`, `titik`; tanpa posisi kamera manual; opsi `tanah:false`.
- Potongan 3D menggunakan `lam` dan kontrak rakit yang sama dengan Basic Pack 01.
- Bawah laut berupa ilustrasi lingkungan 3D dengan backdrop biru, `ruangEfek` untuk efek objek. Bukan tempat karakter berjalan; tidak ada mode pencahayaan bawah laut baru.
- Tidak ada animasi khusus proses, pergerakan hewan bebas, simulasi ilmiah, maupun fisika air.

## QA
- Sintaks 55/55, jalur import 146/146, ekspor 112/112.
- 75 kombinasi geometri, max 459 mesh pada konfigurasi uji.
- 87 objek, 348 sampel gambar, determinisme dan margin 40..560 PASS.
- 28 skrip uji lolos timing dan pemanggilan pose dengan harness.
- Render aktual Gemini Canvas dan WebGL: NOT RUN. QA bukan bukti kualitas kamera produksi.

Lihat `QA_BASIC_PACK_02.json` untuk data per kasus.

## Daftar entri
- `efek/harimau` — `bahan/efek/hewan_darat_basic_02.js` — `fxHarimau`
- `efek/singa` — `bahan/efek/hewan_darat_basic_02.js` — `fxSinga`
- `efek/gajah` — `bahan/efek/hewan_darat_basic_02.js` — `fxGajah`
- `efek/monyet` — `bahan/efek/hewan_darat_basic_02.js` — `fxMonyet`
- `efek/kelinci` — `bahan/efek/hewan_darat_basic_02.js` — `fxKelinci`
- `efek/kuda` — `bahan/efek/hewan_darat_basic_02.js` — `fxKuda`
- `efek/tikus` — `bahan/efek/hewan_darat_basic_02.js` — `fxTikus`
- `efek/rusa` — `bahan/efek/hewan_darat_basic_02.js` — `fxRusa`
- `efek/hiu` — `bahan/efek/hewan_laut_basic_02.js` — `fxHiu`
- `efek/paus` — `bahan/efek/hewan_laut_basic_02.js` — `fxPaus`
- `efek/lumba_lumba` — `bahan/efek/hewan_laut_basic_02.js` — `fxLumbaLumba`
- `efek/gurita` — `bahan/efek/hewan_laut_basic_02.js` — `fxGurita`
- `efek/kepiting` — `bahan/efek/hewan_laut_basic_02.js` — `fxKepiting`
- `efek/ubur_ubur` — `bahan/efek/hewan_laut_basic_02.js` — `fxUburUbur`
- `efek/penyu` — `bahan/efek/hewan_laut_basic_02.js` — `fxPenyu`
- `efek/lebah` — `bahan/efek/arthropoda_basic_02.js` — `fxLebah`
- `efek/lalat` — `bahan/efek/arthropoda_basic_02.js` — `fxLalat`
- `efek/kecoa` — `bahan/efek/arthropoda_basic_02.js` — `fxKecoa`
- `efek/laba_laba` — `bahan/efek/arthropoda_basic_02.js` — `fxLabaLaba`
- `efek/ulat` — `bahan/efek/arthropoda_basic_02.js` — `fxUlat`
- `efek/capung` — `bahan/efek/arthropoda_basic_02.js` — `fxCapung`
- `efek/bambu` — `bahan/efek/tanaman_basic_02.js` — `fxBambu`
- `efek/kaktus` — `bahan/efek/tanaman_basic_02.js` — `fxKaktus`
- `efek/rumput` — `bahan/efek/tanaman_basic_02.js` — `fxRumput`
- `efek/durian` — `bahan/efek/tanaman_basic_02.js` — `fxDurian`
- `efek/mangga` — `bahan/efek/tanaman_basic_02.js` — `fxMangga`
- `efek/jeruk` — `bahan/efek/tanaman_basic_02.js` — `fxJeruk`
- `efek/semangka` — `bahan/efek/tanaman_basic_02.js` — `fxSemangka`
- `efek/jamur` — `bahan/efek/fungi_basic_02.js` — `fxJamur`
- `efek/ginjal` — `bahan/efek/anatomi_basic_02.js` — `fxGinjal`
- `efek/hati` — `bahan/efek/anatomi_basic_02.js` — `fxHati`
- `efek/kulit` — `bahan/efek/anatomi_basic_02.js` — `fxKulit`
- `efek/rambut` — `bahan/efek/anatomi_basic_02.js` — `fxRambut`
- `efek/hidung` — `bahan/efek/anatomi_basic_02.js` — `fxHidung`
- `efek/lidah` — `bahan/efek/anatomi_basic_02.js` — `fxLidah`
- `efek/pembuluh_darah` — `bahan/efek/anatomi_basic_02.js` — `fxPembuluhDarah`
- `efek/saraf` — `bahan/efek/anatomi_basic_02.js` — `fxSaraf`
- `efek/dna` — `bahan/efek/anatomi_basic_02.js` — `fxDna`
- `efek/sel_hewan` — `bahan/efek/sel_basic_02.js` — `fxSelHewan`
- `efek/sel_tumbuhan` — `bahan/efek/sel_basic_02.js` — `fxSelTumbuhan`
- `efek/inti_sel` — `bahan/efek/sel_basic_02.js` — `fxIntiSel`
- `efek/mitokondria` — `bahan/efek/sel_basic_02.js` — `fxMitokondria`
- `efek/sperma` — `bahan/efek/sel_basic_02.js` — `fxSperma`
- `efek/ovum` — `bahan/efek/sel_basic_02.js` — `fxOvum`
- `efek/kayu` — `bahan/efek/material_basic_02.js` — `fxKayu`
- `efek/besi` — `bahan/efek/material_basic_02.js` — `fxBesi`
- `efek/kaca` — `bahan/efek/material_basic_02.js` — `fxKaca`
- `efek/plastik` — `bahan/efek/material_basic_02.js` — `fxPlastik`
- `efek/karet` — `bahan/efek/material_basic_02.js` — `fxKaret`
- `efek/batu` — `bahan/efek/material_basic_02.js` — `fxBatu`
- `efek/pasir` — `bahan/efek/material_basic_02.js` — `fxPasir`
- `efek/kristal` — `bahan/efek/material_basic_02.js` — `fxKristal`
- `efek/es` — `bahan/efek/material_basic_02.js` — `fxEs`
- `efek/magnet` — `bahan/efek/teknologi_basic_02.js` — `fxMagnet`
- `efek/kabel` — `bahan/efek/teknologi_basic_02.js` — `fxKabel`
- `efek/stopkontak` — `bahan/efek/teknologi_basic_02.js` — `fxStopkontak`
- `efek/dinamo` — `bahan/efek/teknologi_basic_02.js` — `fxDinamo`
- `efek/generator` — `bahan/efek/teknologi_basic_02.js` — `fxGenerator`
- `efek/panel_surya` — `bahan/efek/teknologi_basic_02.js` — `fxPanelSurya`
- `efek/kipas` — `bahan/efek/teknologi_basic_02.js` — `fxKipas`
- `efek/mesin` — `bahan/efek/teknologi_basic_02.js` — `fxMesin`
- `efek/serpihan` — `bahan/efek/partikel_visual_basic_02.js` — `fxSerpihan`
- `efek/uap` — `bahan/efek/partikel_visual_basic_02.js` — `fxUap`
- `efek/sinar_cahaya` — `bahan/efek/partikel_visual_basic_02.js` — `fxSinarCahaya`
- `efek/gelombang_suara` — `bahan/efek/partikel_visual_basic_02.js` — `fxGelombangSuara`
- `efek/percikan_listrik` — `bahan/efek/partikel_visual_basic_02.js` — `fxPercikanListrik`
- `efek/kulkas` — `bahan/efek/benda_umum_basic_02.js` — `fxKulkas`
- `efek/ac` — `bahan/efek/benda_umum_basic_02.js` — `fxAc`
- `efek/kompor` — `bahan/efek/benda_umum_basic_02.js` — `fxKompor`
- `efek/panci` — `bahan/efek/benda_umum_basic_02.js` — `fxPanci`
- `efek/pisau` — `bahan/efek/benda_umum_basic_02.js` — `fxPisau`
- `efek/gunting` — `bahan/efek/benda_umum_basic_02.js` — `fxGunting`
- `efek/sikat_gigi` — `bahan/efek/benda_umum_basic_02.js` — `fxSikatGigi`
- `efek/sabun` — `bahan/efek/benda_umum_basic_02.js` — `fxSabun`
- `efek/keju` — `bahan/efek/makanan_basic_02.js` — `fxKeju`
- `efek/cokelat` — `bahan/efek/makanan_basic_02.js` — `fxCokelat`
- `efek/gula` — `bahan/efek/makanan_basic_02.js` — `fxGula`
- `efek/garam` — `bahan/efek/makanan_basic_02.js` — `fxGaram`
- `efek/tepung` — `bahan/efek/makanan_basic_02.js` — `fxTepung`
- `efek/minyak` — `bahan/efek/makanan_basic_02.js` — `fxMinyak`
- `efek/kopi` — `bahan/efek/makanan_basic_02.js` — `fxKopi`
- `efek/teh` — `bahan/efek/makanan_basic_02.js` — `fxTeh`
- `efek/pesawat` — `bahan/efek/transportasi_basic_02.js` — `fxPesawat`
- `efek/helikopter` — `bahan/efek/transportasi_basic_02.js` — `fxHelikopter`
- `efek/kapal_laut` — `bahan/efek/transportasi_basic_02.js` — `fxKapalLaut`
- `efek/kapal_selam` — `bahan/efek/transportasi_basic_02.js` — `fxKapalSelam`
- `efek/traktor` — `bahan/efek/transportasi_basic_02.js` — `fxTraktor`
- `potongan/karang_alam` — `bahan/potongan/alam_lanjutan_basic_02.js` — `karangAlam`
- `potongan/rumput_laut` — `bahan/potongan/alam_lanjutan_basic_02.js` — `rumputLaut`
- `potongan/gunung_berapi_alam` — `bahan/potongan/alam_lanjutan_basic_02.js` — `gunungBerapiAlam`
- `potongan/air_terjun_alam` — `bahan/potongan/alam_lanjutan_basic_02.js` — `airTerjunAlam`
- `potongan/es_bongkah` — `bahan/potongan/alam_lanjutan_basic_02.js` — `esBongkah`
- `potongan/pohon_bakau` — `bahan/potongan/alam_lanjutan_basic_02.js` — `pohonBakau`
- `potongan/rumput_padang` — `bahan/potongan/alam_lanjutan_basic_02.js` — `rumputPadang`
- `potongan/mesin_pabrik_interior` — `bahan/potongan/interior_lanjutan_basic_02.js` — `mesinPabrikInterior`
- `potongan/meja_bengkel` — `bahan/potongan/interior_lanjutan_basic_02.js` — `mejaBengkel`
- `potongan/rak_belanja` — `bahan/potongan/interior_lanjutan_basic_02.js` — `rakBelanja`
- `potongan/kasir_interior` — `bahan/potongan/interior_lanjutan_basic_02.js` — `kasirInterior`
- `potongan/perabot_mandi` — `bahan/potongan/interior_lanjutan_basic_02.js` — `perabotMandi`
- `potongan/rak_buku_interior` — `bahan/potongan/interior_lanjutan_basic_02.js` — `rakBukuInterior`
- `preset/bawah_laut_basic` — `bahan/preset/bawah_laut_basic.js` — `bawahLautBasic`
- `preset/gunung_berapi_basic` — `bahan/preset/gunung_berapi_basic.js` — `gunungBerapiBasic`
- `preset/air_terjun_basic` — `bahan/preset/air_terjun_basic.js` — `airTerjunBasic`
- `preset/kutub_basic` — `bahan/preset/kutub_basic.js` — `kutubBasic`
- `preset/rawa_basic` — `bahan/preset/rawa_basic.js` — `rawaBasic`
- `preset/padang_rumput_basic` — `bahan/preset/padang_rumput_basic.js` — `padangRumputBasic`
- `preset/pabrik_interior_basic` — `bahan/preset/pabrik_interior_basic.js` — `pabrikInteriorBasic`
- `preset/bengkel_basic` — `bahan/preset/bengkel_basic.js` — `bengkelBasic`
- `preset/restoran_basic` — `bahan/preset/restoran_basic.js` — `restoranBasic`
- `preset/supermarket_basic` — `bahan/preset/supermarket_basic.js` — `supermarketBasic`
- `preset/kamar_mandi_basic` — `bahan/preset/kamar_mandi_basic.js` — `kamarMandiBasic`
- `preset/perpustakaan_basic` — `bahan/preset/perpustakaan_basic.js` — `perpustakaanBasic`
