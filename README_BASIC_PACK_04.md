# MRZ BASIC PACK 04 — Hantu & Mitologi (V3)

32 efek ilustrasi statis transparan. 10 folklor Indonesia, 8 folklor/horor Barat, 10 mitologi dunia, 4 mitologi Nusantara. Semua objek berdiri sendiri (bukan animasi cerita atau aktor CAST). Barong merupakan tokoh pelindung tradisi Bali, bukan hantu; Garuda di sini tokoh mitologi, bukan lambang negara. Representasi bersifat stilisasi artistik, bukan klaim keberadaan nyata atau rekonstruksi budaya yang persis.

## Upload
1. Ekstrak ZIP ini. Upload folder `bahan/` dan `uji/` terlebih dahulu.
2. Setelah seluruh file baru tersedia, replace `katalog.json` dengan versi kumulatif 445 entri. Baseline main: 413 entri, SHA katalog `1c2800b66972d48ccaf9db700b30712724c2b81d`. Jika ada penambahan baru di repo setelah baseline, merge, jangan menimpa entri baru.
3. Di TSX uji yang sudah ada, pakai `uji/uji_basic_pack_04_gabungan.js` untuk smoke test 12 detik atau file `uji_hantu_*`/`uji_mitologi_*` per kelompok. Reload/purge cache jsDelivr jika perlu.
4. Tes integrasi dengan ide pengguna melalui aplikasi Gemini. `kartun.js` dan TSX tidak termasuk dalam ZIP.

## Batasan
- Fungsi pertama setiap ekspor dipanggil `(p,t,{})`. Ilustrasi 2D tanpa latar, tidak bergerak internal; AI dapat menyusun posisi, skala, waktu kemunculan dan gerak eksternal sebatas dukungan aplikasi. Tidak ada rig, lip-sync, walk-cycle atau animasi makhluk bebas.
- Tes gambar pada Chromium dengan source Pen/ell/blob yang hash-nya sesuai GitHub; Node harness untuk skrip uji. Render WebGL produksi dan Gemini Canvas NOT RUN.
- Kuyang disajikan dengan sulur mistis simbolis, sundel bolong dengan lubang kain gelap; tanpa gore.

## Daftar resource
- `efek/pocong` — Pocong folklor Indonesia berbalut kain kafan terikat, untuk kisah horor atau tradisi cerita rakyat.
- `efek/kuntilanak` — Kuntilanak folklor Indonesia, sosok perempuan berambut hitam panjang dan gaun putih kusam.
- `efek/tuyul` — Tuyul dalam cerita rakyat, makhluk kecil berkepala botak, telinga lebar dan tubuh kehijauan.
- `efek/genderuwo` — Genderuwo folklor Jawa, raksasa berbulu gelap dengan tubuh besar dan wajah garang.
- `efek/sundel_bolong` — Sundel bolong dari folklor Indonesia; sosok bergaun panjang dilihat dari belakang dengan lubang kain gelap simbolis tanpa gore.
- `efek/wewe_gombel` — Wewe Gombel dalam cerita rakyat, sosok perempuan tinggi berambut kusut dengan pakaian panjang gelap, ilustrasi tidak eksplisit.
- `efek/leak` — Leak folklor Bali, ilustrasi topeng mitologis bergigi taring, rambut menjurai dan hiasan emas, tanpa gore.
- `efek/kuyang` — Kuyang dari folklor Kalimantan; kepala melayang berambut panjang dengan sulur mistis abstrak, tanpa organ atau gore.
- `efek/banaspati` — Banaspati folklor Jawa berupa bola api mistis dengan wajah, bukan api biasa.
- `efek/jelangkung` — Boneka jelangkung dari cerita rakyat Indonesia, rangka bambu bersilang, kepala tempurung dan pakaian kain.
- `efek/vampir` — Vampir folklor Eropa, sosok bertaring dengan mantel dan kerah tinggi.
- `efek/zombie` — Zombie fiksi horor, kulit kehijauan dan pakaian robek sederhana, tanpa luka terbuka.
- `efek/mumi` — Mumi fiksi horor terbungkus perban krem, untuk cerita misteri makam atau Mesir kuno.
- `efek/werewolf` — Werewolf atau manusia serigala folklor Barat, tubuh berbulu dengan moncong serigala dan cakar.
- `efek/banshee` — Banshee folklor Irlandia, arwah perempuan dengan rambut panjang keperakan dan pakaian pucat.
- `efek/grim_reaper` — Grim reaper, personifikasi kematian dalam folklor Barat, jubah gelap bertudung dan sabit simbolis.
- `efek/hantu_berjubah` — Hantu lembar kain klasik dari ilustrasi folklor Barat, melayang dengan bagian bawah bergelombang.
- `efek/tengkorak_hidup` — Kerangka hidup dalam fiksi horor, tengkorak dan tulang tubuh lengkap tanpa gore.
- `efek/naga` — Naga bersayap dari mitologi dunia, bersisik, bertanduk, berekor panjang.
- `efek/unicorn` — Unicorn mitologi, kuda putih krem dengan satu tanduk spiral dan surai warna lembut.
- `efek/griffin` — Griffin dalam mitologi, kepala dan sayap elang dengan badan singa.
- `efek/phoenix` — Phoenix burung api mitologis dengan sayap lebar, jambul dan ekor berlapis merah emas.
- `efek/centaur` — Centaur mitologi Yunani, tubuh manusia menyatu dengan badan kuda.
- `efek/minotaur` — Minotaur mitologi Yunani, manusia bertubuh kuat dengan kepala banteng dan tanduk melengkung.
- `efek/putri_duyung` — Putri duyung mitologi laut, tubuh atas berpakaian kerang bergaya kartun dan ekor ikan bersisik.
- `efek/pegasus` — Pegasus mitologi Yunani, kuda bersayap dengan bulu putih krem.
- `efek/cyclops` — Cyclops mitologi Yunani, raksasa dengan satu mata besar di tengah wajah.
- `efek/kraken` — Kraken mitologi laut, monster sefalopoda raksasa dengan delapan lengan dan mata besar.
- `efek/naga_jawa` — Naga Jawa bergaya ilustrasi folklor dengan tubuh memanjang, mahkota dan sisik hijau emas, bukan naga bersayap Barat.
- `efek/garuda_mitologis` — Garuda mitologis dalam cerita Nusantara, burung besar berkepala berjambul dan hiasan emas; bukan lambang negara.
- `efek/raksasa` — Buto atau raksasa dalam cerita rakyat Nusantara, badan besar, rambut gelap, pakaian tradisional dan taring kecil.
- `efek/barong` — Barong Bali sebagai tokoh pelindung dalam tradisi, ilustrasi kostum berkepala singa, bulu berlapis dan hiasan emas.
