# MRZ Batch 03 — Animasi astronomi V3

12 efek 2D independen. Tidak ada perubahan kartun.js atau TSX.
Baseline katalog 62 entri (GitHub main, blob 452898558c0ce69b7e2016495b4f8c2db13f131f). Katalog hasil 74 entri. Upload file bahan/ dan uji/ terlebih dahulu, baru timpa katalog.json.

## Kontrak
Semua fungsi pertama ekspor menerima (p,t,{}). t lokal sejak efek muncul. Kanvas transparan 600×600. Proses orbit berulang 3.5 detik (pulsar 2.5 detik), tumbukan, supernova, peluncuran, dan penggabungan memiliki perkembangan utama dalam 3.5 detik dan bertahan di akhir (detail seperti gelombang boleh terus bergerak). Visual diagram disederhanakan, bukan skala/waktu astronomis atau simulasi fisika. Gemini memilih efek, waktu, ukuran, lokasi dan kamera; tidak wajib menampilkan semuanya.

## Isi

### proses_orbit
- `efek/rotasi_bumi` — Bumi berputar pada poros miring dengan panah arah; untuk rotasi dan pergantian siang malam.
- `efek/revolusi_bumi` — Bumi mengitari Matahari pada lintasan diagram; untuk revolusi dan satu tahun.
- `efek/siklus_fase_bulan` — Cakram Bulan berubah dari baru, sabit, separuh, cembung hingga penuh dan kembali; untuk siklus fase bulan.
- `efek/orbit_satelit` — Satelit panel surya mengitari Bumi pada lintasan diagram; untuk satelit buatan dan orbit.

### peristiwa_kosmik
- `efek/tabrakan_asteroid` — Asteroid mendekati planet lalu menabrak, memunculkan kilatan, serpihan dan gelombang benturan; ilustrasi dampak tumbukan.
- `efek/penggabungan_black_hole` — Dua lubang hitam berputar mendekat kemudian menyatu, disertai ilustrasi gelombang gravitasi.
- `efek/gelombang_gravitasi` — Garis gelombang beriak menjalar dari sumber kompak; diagram konseptual gangguan ruang-waktu.
- `efek/supernova` — Bintang terang meledak dan materi mengembang ke luar; untuk penjelasan ledakan bintang.

### sains_antariksa
- `efek/peluncuran_roket` — Roket naik menjauhi landasan dan menara dengan api dan asap; untuk tahap lepas landas, bukan kendaraan 3D.
- `efek/pulsar` — Bintang neutron dengan dua berkas radiasi berputar; diagram ilustratif pulsar.
- `efek/lensa_gravitasi` — Busur cahaya melengkung di sekitar objek masif; diagram konseptual lensa gravitasi.
- `efek/sabuk_asteroid` — Kumpulan asteroid di antara dua lintasan planet yang mengitari Matahari; diagram tata letak sabuk asteroid.

## Uji
Tiga skrip uji menggunakan kameraOtomatis. Masing-masing 14 detik (4 × 3.5 detik) agar perkembangan animasi terlihat utuh. Preview gambar dibuat dengan Canvas 2D Chromium dan Pen dari bundle lama, bukan render WebGL engine terbaru.

QA: 12/12 efek animasi; 540 sampel (45 per efek), determinisme ulang t=0, batas piksel alfa >40 dalam 35..565; 6/6 sintaks JS; katalog 62 entri lama utuh. WebGL/Canvas Gemini NOT RUN.
