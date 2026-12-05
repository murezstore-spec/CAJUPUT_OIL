# MRZ BASIC PACK 03 — Pemeran & Kendaraan (V3)

Tambahan 30 entri: 16 pemeran, 13 kendaraan, 1 efek bayi. Baseline GitHub main saat pemeriksaan berisi 271 entri (`800ad7850795b7f6139cba6e02027573467eabb8`). Basic Pack 02 (112 entri) belum ter-upload. Paket ini menyertakan file Basic Pack 02 asli tanpa perubahan (kecuali katalog yang dibuat kumulatif). Total katalog 413 entri. Tidak ada engine atau TSX di ZIP.

## Instalasi
1. Ekstrak ZIP; upload folder `bahan/` dan `uji/` sesuai path repo, commit terlebih dulu.
2. Replace `katalog.json` setelah file baru tersedia. Bila repo sudah memiliki entri tambahan setelah baseline 271/383, merge, jangan hilangkan entri baru.
3. Di TSX uji yang sudah ada, gunakan `uji/uji_basic_pack_03_gabungan.js` sebagai entry cerita; reload/purge cache CDN jika perlu. Skrip per kelompok tersedia.
4. Gunakan aplikasi Gemini untuk uji integrasi produksi.

## Batasan
- Kendaraan berupa efek statis 2D mandiri, bukan kendaraan 3D bergerak; aplikasi memanggil fungsi ekspor pertama `(p,t,{})`.
- Pemeran menggunakan bentuk tubuh, aksesori, rambut, ekspresi dan animasi bawaan engine. Remaja memakai proporsi adult; tidak ada model rambut panjang atau topi koki tinggi. Rok lebih terbaca dari depan; pose samping mengikuti engine. Bayi bukan CAST karena tidak ada build bayi.
- Motor, sepeda, mobil, bus, truk, ambulans, kapal umum, pesawat umum, traktor, ibu/bapak/petani/ilmuwan bawaan tidak dibuat ulang.
- Tidak ada paket hantu atau makhluk mitos di Pack 03. Tidak ada perubahan source engine.
- QA gambar 2D dari source Pen dan chars yang hash-nya cocok dengan GitHub; skrip diuji dengan harness, render WebGL/Gemini Canvas NOT RUN. Pada transpile source lama ditemukan TS2554 di fxMoon (chars.ts:184); tidak diubah dan bukan bagian resource baru.

## Daftar tambahan
- `pemeran/anak_laki_laki` — Anak laki-laki kasual bertopi dan kaus jingga.
- `pemeran/anak_perempuan` — Anak perempuan dengan gaun merah muda dan rambut cokelat pendek.
- `pemeran/remaja_laki_laki` — Remaja laki-laki berkostum kasual hijau dan celana biru; proporsi adult bawaan.
- `pemeran/remaja_perempuan` — Remaja perempuan dengan pakaian ungu pastel dan rambut pendek; proporsi adult bawaan.
- `pemeran/pelajar_laki_laki` — Pelajar laki-laki berseragam kemeja krem dan celana merah marun.
- `pemeran/pelajar_perempuan` — Pelajar perempuan berseragam kemeja krem dan rok marun; gunakan shot depan untuk rok.
- `pemeran/ibu_kasual` — Wanita dewasa kasual tanpa kerudung; alternatif ibu bawaan.
- `pemeran/ayah_kasual` — Pria dewasa kasual tanpa peci; alternatif bapak bawaan.
- `pemeran/nelayan` — Nelayan dengan topi, pakaian biru laut dan sepatu bot.
- `pemeran/pedagang_wanita` — Pedagang wanita berkostum hangat dan kerudung bawaan.
- `pemeran/montir` — Montir dengan seragam kerja biru, topi dan sepatu kerja.
- `pemeran/koki` — Koki dengan seragam krem dan topi pendek bawaan, bukan toque tinggi.
- `pemeran/tentara` — Tentara generik berseragam hijau zaitun tanpa senjata atau lambang.
- `pemeran/ustaz` — Ustaz berkostum krem dan peci sederhana.
- `pemeran/perawat_pria` — Perawat pria berseragam scrub hijau kebiruan.
- `pemeran/perawat_wanita` — Perawat wanita berseragam scrub biru muda.
- `efek/becak` — Becak tradisional dengan kabin penumpang depan, atap kain, pedal dan roda berjari-jari.
- `efek/bajaj` — Bajaj roda tiga dengan atap kain, kabin penumpang, pintu samping dan satu roda depan.
- `efek/mobil_polisi` — Mobil patroli generik dengan corak biru-krem dan sirene atap, tanpa merek.
- `efek/mobil_pemadam` — Mobil pemadam dengan kabin merah, tangki, kompartemen selang dan tangga di atap.
- `efek/kapal_nelayan` — Kapal nelayan kecil dengan kabin, jaring, gulungan tali dan antena.
- `efek/perahu_dayung` — Perahu dayung kayu dengan dua bangku dan sepasang dayung.
- `efek/kapal_kargo` — Kapal kargo kontainer dengan anjungan dan tumpukan peti kemas, tanpa logo.
- `efek/pesawat_kecil` — Pesawat baling-baling ringan bersayap tinggi, dengan roda pendaratan.
- `efek/kereta_rangkaian` — Lokomotif dan dua gerbong penumpang dalam satu siluet rangkaian kereta.
- `efek/excavator` — Ekskavator berantai dengan kabin, boom, lengan hidraulik dan bucket.
- `efek/bulldozer` — Buldoser berantai dengan kabin, mesin dan bilah pendorong lebar.
- `efek/truk_sampah` — Truk pengangkut sampah dengan kontainer tertutup dan kompartemen belakang.
- `efek/truk_dump` — Truk dump dengan bak terbuka miring rendah untuk material konstruksi.
- `efek/bayi` — Bayi terbungkus selimut, ilustrasi 2D statis untuk cerita kelahiran dan keluarga; bukan pemeran berjalan.
