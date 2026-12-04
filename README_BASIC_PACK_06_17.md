# MRZ Basic Pack 06–17 V3

Satu paket penambahan untuk repo murezstore-spec/CAJUPUT_OIL branch main. Baseline katalog 154 entri diverifikasi identik byte (Git blob SHA 4cbc1726af66341017912c6867b2746e7684ce14). Tambah 117 entri, total 271. File lama/core/TSX tidak termasuk paket. Jenis katalog tetap `preset`, `potongan`, `efek`, `pemeran`; pemisahan kategori pada nama modul, bukan perubahan schema.

## Cara upload / tes
1. Upload `bahan/` dan `uji/` dahulu ke root repo dengan jalur yang sama, commit.
2. Replace `katalog.json` setelah semua file baru tersedia, commit. Jangan upload harness; harness tidak ada di ZIP.
3. Untuk smoke test, di TSX uji Canvas ubah `await importUrl(BASE + "contoh_ayam.js");` menjadi `await importUrl(BASE + "uji/uji_basic_gabungan.js");`. Durasi 24 detik. Tes ini contoh penggunaan berbagai objek, bukan pengujian AI menyusun proses. Untuk per kategori lihat kolom `uji` pada katalog.
4. Bila cache CDN lama, purge jsDelivr per jalur yang berubah. Pastikan URL dari repo benar. Jangan ganti engine.
5. Tes otomatis aplikasi: ide contoh "Kenapa jagung bisa menjadi popcorn?"; "Apa perbedaan bakteri dan virus?"; "Bagaimana cara paru-paru bekerja?". Periksa pemilihan resource, kamera, durasi, narasi, dan hasil render sendiri. Resource tidak mengunci transformasi jagung jadi popcorn; kemampuan menyusun proses bergantung pada aplikasi aktual.

## Cakupan

### preset (15)

`bahan/preset/hutan_basic.js`
- `preset/hutan_basic` → `hutanBasic`: Hutan tropis dengan pohon rapat di belakang dan jalur terbuka di depan.

`bahan/preset/pegunungan_basic.js`
- `preset/pegunungan_basic` → `pegununganBasic`: Lembah pegunungan dengan puncak rendah-poly, batu dan jalur terbuka.

`bahan/preset/sungai_basic.js`
- `preset/sungai_basic` → `sungaiBasic`: Sungai dengan riak statis, dua tepian dan bebatuan.

`bahan/preset/danau_basic.js`
- `preset/danau_basic` → `danauBasic`: Danau persegi membulat secara visual oleh bebatuan dan tepian hijau; permukaan air statis.

`bahan/preset/pantai_basic.js`
- `preset/pantai_basic` → `pantaiBasic`: Pantai berpasir dengan laut dangkal ilustratif dan pepohonan di belakang.

`bahan/preset/laut_basic.js`
- `preset/laut_basic` → `lautBasic`: Hamparan laut permukaan dan pulau kecil; tempatkan pemeran hanya di pulau.

`bahan/preset/gua_basic.js`
- `preset/gua_basic` → `guaBasic`: Mulut gua berbatu dengan lorong depan yang terbuka.

`bahan/preset/gurun_basic.js`
- `preset/gurun_basic` → `gurunBasic`: Gurun berpasir dengan bukit pasir dan batu, tanpa tumbuhan edukatif.

`bahan/preset/dapur_basic.js`
- `preset/dapur_basic` → `dapurBasic`: Dapur terbuka dengan kabinet, kompor, bak cuci dan meja.

`bahan/preset/kamar_tidur_basic.js`
- `preset/kamar_tidur_basic` → `kamarTidurBasic`: Kamar tidur dengan ranjang, lemari dan meja samping.

`bahan/preset/ruang_tamu_basic.js`
- `preset/ruang_tamu_basic` → `ruangTamuBasic`: Ruang tamu dengan sofa, meja, kursi dan monitor dekoratif.

`bahan/preset/kelas_basic.js`
- `preset/kelas_basic` → `kelasBasic`: Ruang kelas dengan papan tulis, meja dan kursi murid.

`bahan/preset/kantor_basic.js`
- `preset/kantor_basic` → `kantorBasic`: Kantor dengan meja kerja, kursi dan lemari.

`bahan/preset/laboratorium_basic.js`
- `preset/laboratorium_basic` → `laboratoriumBasic`: Laboratorium dengan meja alat gelas, kabinet dan ruang peneliti.

`bahan/preset/rumah_sakit_basic.js`
- `preset/rumah_sakit_basic` → `rumahSakitBasic`: Ruang rawat generik dengan ranjang, meja samping dan lemari.

### potongan (16)

`bahan/potongan/bentang_alam_basic.js`
- `potongan/pohon_hutan` → `pohonHutan`: Pohon tinggi pembentuk hutan, tajuk bertingkat.
- `potongan/batu_alam` → `batuAlam`: Bebatuan low-poly untuk lingkungan.
- `potongan/gunung_alam` → `gunungAlam`: Gunung berbentuk puncak dengan opsi salju.
- `potongan/air_alam` → `airAlam`: Permukaan air statis dengan garis riak; bukan simulasi fluida.
- `potongan/pasir_alam` → `pasirAlam`: Gundukan pasir untuk gurun.
- `potongan/mulut_gua` → `mulutGua`: Formasi batu dengan bukaan gua dan rongga ilustratif.

`bahan/potongan/interior_basic.js`
- `potongan/ruang_terbuka` → `ruangTerbuka`: Rangka ruangan terbuka sisi depan untuk kamera.
- `potongan/meja_interior` → `mejaInterior`: Meja modular.
- `potongan/kursi_interior` → `kursiInterior`: Kursi modular.
- `potongan/lemari_interior` → `lemariInterior`: Lemari dua pintu.
- `potongan/ranjang_interior` → `ranjangInterior`: Ranjang dengan kasur, bantal dan selimut.
- `potongan/sofa_interior` → `sofaInterior`: Sofa tiga dudukan.
- `potongan/kabinet_dapur` → `kabinetDapur`: Kabinet dapur, kompor dan bak cuci.
- `potongan/papan_interior` → `papanInterior`: Papan tulis ruang kelas.
- `potongan/alat_lab_interior` → `alatLabInterior`: Meja laboratorium dengan alat gelas dekoratif.
- `potongan/monitor_interior` → `monitorInterior`: Monitor statis di atas penyangga.

### efek (79)

`bahan/efek/hewan_basic.js`
- `efek/kucing` → `fxKucing`: Kucing domestik untuk cerita hewan peliharaan.
- `efek/anjing` → `fxAnjing`: Anjing peliharaan dengan telinga terkulai.
- `efek/ayam` → `fxAyam`: Ayam jantan sebagai ilustrasi; aktor ayam bawaan tetap tersedia.
- `efek/sapi` → `fxSapi`: Sapi ternak, ilustrasi mandiri.
- `efek/kambing` → `fxKambing`: Kambing ternak dengan tanduk dan janggut.
- `efek/burung` → `fxBurung`: Burung kecil dengan sayap dan paruh.
- `efek/ikan` → `fxIkan`: Ikan bersirip untuk perairan dan anatomi dasar.
- `efek/ular` → `fxUlar`: Ular melingkar dengan kepala, sisik dan lidah bercabang.
- `efek/semut` → `fxSemut`: Semut dengan tiga segmen tubuh, enam kaki dan antena.
- `efek/nyamuk` → `fxNyamuk`: Nyamuk dengan sayap, belalai dan enam kaki.
- `efek/kupu_kupu` → `fxKupuKupu`: Kupu-kupu dengan dua pasang sayap bermotif.

`bahan/efek/tanaman_basic.js`
- `efek/pohon` → `fxPohon`: Pohon berbatang dan tajuk daun.
- `efek/akar` → `fxAkar`: Akar tanaman bercabang, tanpa tanah.
- `efek/batang` → `fxBatang`: Batang tanaman dengan ruas dan cabang.
- `efek/daun` → `fxDaun`: Daun hijau dengan tulang daun.
- `efek/bunga` → `fxBunga`: Bunga dengan kelopak, putik, batang dan daun.
- `efek/biji` → `fxBiji`: Biji tumbuhan dengan kulit dan embrio pada potongan.
- `efek/padi` → `fxPadi`: Rumpun malai padi.
- `efek/jagung` → `fxJagung`: Tongkol jagung dengan biji dan kelobot.
- `efek/kelapa` → `fxKelapa`: Buah kelapa utuh dan potongan melintang.
- `efek/apel` → `fxApel`: Buah apel dengan tangkai dan daun.
- `efek/pisang` → `fxPisang`: Sisir buah pisang dengan ujung tangkai.
- `efek/wortel` → `fxWortel`: Wortel dengan daun hijau dan akar oranye.

`bahan/efek/mikroorganisme_basic.js`
- `efek/bakteri_bulat` → `fxBakteriBulat`: Bakteri kokus berbentuk bulat dalam kelompok.
- `efek/bakteri_batang` → `fxBakteriBatang`: Bakteri basil berbentuk batang dengan flagela.
- `efek/bakteri_spiral` → `fxBakteriSpiral`: Bakteri berbentuk spiral dengan beberapa lilitan.
- `efek/virus` → `fxVirus`: Model virus beramplop dengan tonjolan protein.
- `efek/jamur_mikro` → `fxJamurMikro`: Hifa bercabang dengan spora jamur mikroskopis.
- `efek/amoeba` → `fxAmoeba`: Amoeba dengan pseudopodia, inti dan vakuola.

`bahan/efek/anatomi_basic.js`
- `efek/otak` → `fxOtak`: Ilustrasi otak manusia dengan belahan dan lipatan korteks.
- `efek/jantung` → `fxJantung`: Jantung anatomi sederhana, pembuluh besar dan bilik.
- `efek/paru_paru` → `fxParuParu`: Dua paru-paru dengan trakea dan bronkus.
- `efek/lambung` → `fxLambung`: Lambung dengan esofagus dan bagian keluar ke usus.
- `efek/usus` → `fxUsus`: Usus besar mengelilingi lilitan usus halus.
- `efek/mata` → `fxMata`: Mata manusia tampak depan dengan iris dan pupil.
- `efek/telinga` → `fxTelinga`: Telinga luar manusia dengan lipatan dan liang telinga.
- `efek/gigi` → `fxGigi`: Gigi geraham dengan mahkota dan dua akar.
- `efek/tulang` → `fxTulang`: Tulang panjang dengan dua ujung membulat.
- `efek/otot` → `fxOtot`: Bundel serat otot dengan tendon di kedua ujung.
- `efek/sel_darah_merah` → `fxSelDarahMerah`: Sel darah merah berbentuk cakram bikonkaf.
- `efek/sel_darah_putih` → `fxSelDarahPutih`: Sel darah putih dengan inti berlobus.

`bahan/efek/partikel_ilmiah_basic.js`
- `efek/atom` → `fxAtom`: Model atom skematis dengan inti dan elektron; bukan lintasan fisik sebenarnya.
- `efek/proton` → `fxProton`: Simbol proton bermuatan positif, model pedagogis.
- `efek/neutron` → `fxNeutron`: Simbol neutron tanpa muatan, model pedagogis.
- `efek/elektron` → `fxElektron`: Simbol elektron bermuatan negatif, model pedagogis.
- `efek/molekul_air` → `fxMolekulAir`: Model molekul H2O dengan dua hidrogen dan satu oksigen.
- `efek/ion` → `fxIon`: Ilustrasi kation dan anion berdampingan.
- `efek/molekul_oksigen` → `fxMolekulOksigen`: Model molekul O2 dengan dua atom oksigen.
- `efek/molekul_karbon_dioksida` → `fxMolekulKarbonDioksida`: Model linear CO2 dengan dua oksigen dan satu karbon.

`bahan/efek/partikel_visual_basic.js`
- `efek/api` → `fxApi`: Nyala api mandiri, berkelip ringan.
- `efek/asap` → `fxAsap`: Gumpalan asap mandiri, bergerak perlahan.
- `efek/debu` → `fxDebu`: Kumpulan debu kecil, ilustrasi partikel tersuspensi.
- `efek/gelembung` → `fxGelembung`: Gelembung udara atau sabun dengan highlight.
- `efek/percikan_api` → `fxPercikanApi`: Percikan kecil panas, berkelip deterministik.
- `efek/tetes_air` → `fxTetesAir`: Tetes air berbentuk bulat meruncing dengan highlight.

`bahan/efek/makanan_basic.js`
- `efek/nasi` → `fxNasi`: Semangkuk nasi putih dengan butiran terlihat.
- `efek/roti` → `fxRoti`: Dua irisan roti tawar dengan kerak kecokelatan.
- `efek/telur` → `fxTelur`: Telur ayam utuh dan belahan telur rebus.
- `efek/susu` → `fxSusu`: Susu dalam gelas bening tanpa merek.
- `efek/daging` → `fxDaging`: Potongan daging mentah bertekstur dan lemak.
- `efek/popcorn` → `fxPopcorn`: Wadah popcorn matang dan biji mengembang.
- `efek/mi` → `fxMi`: Semangkuk mi dengan untaian, tanpa merek.

`bahan/efek/benda_umum_basic.js`
- `efek/hp` → `fxHp`: Ponsel pintar tanpa merek.
- `efek/komputer` → `fxKomputer`: Monitor komputer desktop dan keyboard.
- `efek/tv` → `fxTv`: Televisi layar datar dengan kaki penyangga.
- `efek/buku` → `fxBuku`: Buku terbuka dengan halaman dan sampul.
- `efek/gelas` → `fxGelas`: Gelas transparan berisi air.
- `efek/piring` → `fxPiring`: Piring keramik bundar dengan tepi.
- `efek/sendok` → `fxSendok`: Sendok makan dengan cekungan dan gagang.
- `efek/jam` → `fxJam`: Jam analog dinding dengan jarum.
- `efek/baterai` → `fxBaterai`: Baterai silinder generik dengan terminal positif dan negatif.
- `efek/bohlam` → `fxBohlam`: Bohlam lampu dengan filamen dan ulir.

`bahan/efek/cuaca_basic.js`
- `efek/awan` → `fxAwan`: Gumpalan awan cerah mandiri.
- `efek/hujan` → `fxHujan`: Awan hujan dengan tetesan yang bergerak turun.
- `efek/petir` → `fxPetir`: Kilat bercabang berbentuk zig-zag.
- `efek/angin` → `fxAngin`: Garis aliran angin dan daun terbawa.
- `efek/kabut` → `fxKabut`: Lapisan kabut rendah tanpa latar.
- `efek/salju` → `fxSalju`: Keping salju enam cabang, ilustrasi kristal es.
- `efek/pelangi` → `fxPelangi`: Busur pelangi tujuh warna.

### pemeran (7)

`bahan/pemeran/dokter.js`
- `pemeran/dokter` → `dokter`: Dokter dengan jas terang dan kacamata.

`bahan/pemeran/polisi.js`
- `pemeran/polisi` → `polisi`: Petugas polisi generik, tanpa insignia resmi.

`bahan/pemeran/nenek.js`
- `pemeran/nenek` → `nenek`: Nenek dengan kerudung dan pakaian sederhana.

`bahan/pemeran/kakek.js`
- `pemeran/kakek` → `kakek`: Kakek dengan rambut abu dan kacamata.

`bahan/pemeran/pekerja.js`
- `pemeran/pekerja` → `pekerja`: Pekerja umum berpakaian kerja.

`bahan/pemeran/pedagang.js`
- `pemeran/pedagang` → `pedagang`: Pedagang dengan pakaian sehari-hari.

`bahan/pemeran/petani_wanita.js`
- `pemeran/petani_wanita` → `petaniWanita`: Petani wanita berpakaian kerja dan kerudung.

## Batasan
- Hewan baru sebagai ilustrasi efek 2D; tidak menyediakan aktor berjalan bebas. Ayam bawaan engine tetap tersedia.
- Organ, mikroba, model atom dan molekul adalah ilustrasi skematis, bukan gambar diagnostik atau simulasi fisika/biologi. Warna tidak menyatakan warna nyata. Guru menggunakan CAST bawaan, tanpa override.
- Alam dan interior berupa geometri low-poly; air statis, gua berupa mulut/lorong pendek, laut permukaan dengan pulau. Area `pulau` khusus karakter, bukan lautan. Tidak ada simulasi cairan.
- Opsi aplikasi untuk efek selalu `{}` menurut V3. Tidak dijanjikan kemampuan pewarnaan atau morphing melalui aplikasi saat ini.
- Belum diuji WebGL aktual atau aplikasi Gemini; QA di JSON merupakan tes offline, termasuk pengukuran batas area berdasarkan bounding box, bukan verifikasi shot kamera.
- Resource proses khusus tidak ditambah. Efek visual tertentu punya gerakan natural ringan saja. Traktor dan transportasi lanjutan belum termasuk paket dasar ini.
