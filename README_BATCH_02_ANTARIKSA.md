# MRZ — Batch 02 Ekosistem Antariksa (V3)

Melengkapi Batch 01 (26 efek astronomi), bukan menggantinya. Katalog sumber GitHub diverifikasi sama persis dengan katalog Batch 01 (Git blob SHA 995ed6fa4ad88b393c2617aa931c9c25dd67c967, 40 entri). Katalog hasil berisi 62 entri: 40 lama, 22 baru. Jangan menimpa katalog bila sudah ada commit lain sesudah baseline tersebut; gabungkan entri baru dahulu.

## Cara memasang
1. Ekstrak ZIP. Upload isi `bahan/` dan `uji/` ke root repo `murezstore-spec/CAJUPUT_OIL`, branch main, mempertahankan jalur.
2. Setelah file resource ada di repo, ganti `katalog.json` dengan katalog paket ini. Jangan upload folder pembungkus atau README sebagai kebutuhan runtime.
3. Tidak ada perubahan `kartun.js`, `tanah.js` lama, TSX, model AI, atau resource lama. Refresh Canvas; purge CDN katalog apabila masih cache lama.

## Resource baru
- 6 preset: permukaan Bulan, permukaan Mars, orbit Bumi (dek stasiun), ruang angkasa dalam (vakum untuk efek), interior stasiun, landasan roket.
- 9 efek independen: roket, roket menyala, kapsul, satelit, rover, shuttle, teleskop, astronot pria berhelm, astronot wanita berhelm. Semua fungsi pertama pada entri menerima `(p,t,{})`.
- 2 pemeran: awak pria/wanita berkostum kabin, **tanpa helm**. CAST baru tidak menambah mekanisme helm. Gunakan di kabin/Bumi; untuk EVA pakai efek astronot berhelm. Efek memiliki lambaian tangan, bukan sistem jalan manusia.
- 5 komponen rakitan: permukaan antariksa (dasar), latar bintang/globe, medan planet, modul habitat, roket statis.

## Kontrak dan batasan
- Preset mempunyai `subjek`, `area`, `titik`; semua nama sama dengan katalog. Tidak ada angka kamera manual. Enam preset dipaketkan sebagai tiga pasangan uji.
- Alas permukaan planet memanggil `dasar/tanah.js` asli (>=160 m), lalu mengganti material pada mesh tanah yang baru dibuat, bukan material cache atau core. Bergantung pada kontrak tanah yang sudah diperiksa di repo. Orbit dan kabin memakai dek/lantai struktur; ruang hampa sengaja tanpa tanah. `ruangEfek` hanya untuk efek, bukan lintasan karakter. V3 belum menyediakan validasi EVA atau nol gravitasi; instruksi ini bergantung pada pemilihan AI.
- Roket landasan tidak bergerak. Roket menyala adalah ilustrasi efek 2D; tidak ada simulasi lintasan atau fisika kendaraan. Rover statis. Kategori `benda` dan `hewan` tidak ditambah karena belum dibaca V3.
- Langit memakai mood engine yang tersedia (`malam` untuk orbit/Bulan, `senja` untuk Mars), bukan renderer sky ruang angkasa khusus. Kabin terbuka di depan untuk kamera. Globe, kawah dan wahana adalah ilustrasi bergaya kartun, bukan representasi skala/rekayasa nyata.
- Preset merakit lapis dasar/potongan sesuai pengecualian panduan V3; pembungkus permukaan planet mengimpor tanah asli supaya tidak menduplikasi alas.

## QA
PASS: sintaks 19 file JS; 22 entri baru dan ekspor; katalog 40 entri sebelumnya identik; 18 kombinasi geometri preset menggunakan Three.js r169 dari bundle lokal lama (adapter scene/material, bukan engine baru), kontrak area/titik dan overlap AABB terhadap area kosong pada tinggi 0.03–1.95 m; maksimum 107 mesh per preset. PASS: 9 efek × 3 waktu = 27 gambar Canvas 2D di Chromium, fungsi Pen/blob/ell dari bundle lokal lama; ulangan t=0 identik. PASS: 4 skrip uji, cakupan waktu dan pemanggilan pose melalui harness pengganti (gambar/kamera bukan engine). NOT RUN: render WebGL engine 2.1-lebar di Canvas, kamera otomatis aktual, pemilihan resource oleh Gemini, ekspor video. Source `sumber/kartun.ts` repo masih bertuliskan `2-kamera`; API yang digunakan diverifikasi dari source repo, versi bundle aktual belum dikonfirmasi. Preview PNG terpisah adalah hasil gambar resource Canvas 2D, bukan render preset 3D.
