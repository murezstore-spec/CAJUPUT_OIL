# MRZ Resource Batch 04B — Infrastruktur & Detail Perkotaan (V3)

Tambahan untuk Batch 04, bukan pengganti. Tidak ada perubahan pada kartun.js, TSX, atau file resource lama. Katalog basis 115 entri cocok persis dengan GitHub main (blob fdd52f9586b843d0ef55001ad3aa7c1faa1e2de2). Setelah upload: 129 entri.

## Instalasi
1. Upload hanya isi folder `bahan/` dan `uji/` baru sesuai jalur ke GitHub. Jangan hapus folder lama atau mengganti `kartun.js`.
2. Setelah file baru ada, upload `katalog.json` kumulatif. Jika katalog GitHub berubah sejak baseline, gabungkan entri baru tanpa menimpa perubahan lain.
3. Untuk tes Canvas, ganti sementara `contoh_ayam.js` pada TSX uji menjadi `uji/uji_infrastruktur_kota_01.js` atau `uji/uji_infrastruktur_kota_02.js` (12 detik masing-masing). Gunakan mekanisme cache/purge yang sudah dipakai pada batch sebelumnya.
4. README dan QA JSON opsional untuk dokumentasi, bukan dependency runtime.

## Kontrak
- Potongan dapat dirakit ulang, termasuk tiang listrik dan kabel untuk pedesaan. `tiangListrik` mengembalikan `sambungan` 3 titik dunia; `kabelListrik` berpusat di tengah dua tiang yang berjarak `panjang`, dengan `tinggi` serta `arah` sama. `arah` radian.
- Rambu: `jenis` = `stop`, `dilarang_masuk`, `penyeberangan`, `belok`. Papan arah: `panah` = `kiri` atau `kanan`. Simbol rambu merupakan ilustrasi generik, bukan spesifikasi resmi lalu lintas.
- Drainase: kisi atau saluran dangkal ilustratif; tidak menggali tanah atau mensimulasikan hidrologi. Sungai statis berupa bidang air di atas alas tanah.
- Jembatan dan jalan layang: area bebas di tanah; titik `dek` hanya target visual, belum jalur kendaraan/aktor otomatis di elevasi. SPBU generik, pompa dan kendaraan statis.
- Preset berisi `subjek`, `area`, `titik` dan `lampu(on)`; kamera tetap milik engine. Potongan/bangunan digunakan lewat preset, bukan pilihan langsung aplikasi V3. Preset lama Batch 04 tidak otomatis memperoleh detail baru karena tidak diubah.

## Resource baru
- `potongan/tiang_listrik` — Tiang beton berpalang tiga isolator; titik sambungan kabel tersedia.
- `potongan/kabel_listrik` — Tiga kabel melendut antartiang, titik tengah di x,z; ujung pada x ± panjang/2.
- `potongan/rambu_lalu_lintas` — Rambu jalan generik STOP, larangan masuk, penyeberangan, atau belok.
- `potongan/papan_penunjuk_jalan` — Papan arah hijau dengan panah kiri atau kanan, dua tiang.
- `potongan/hydrant_kota` — Hidran pemadam merah, tiga sambungan dan tutup katup.
- `potongan/drainase_kota` — Saluran drainase dangkal ilustratif, tertutup kisi atau terbuka, memanjang x.
- `potongan/jembatan_kota` — Jembatan jalan statis dengan dek, ramp, pagar dan penyangga.
- `potongan/jalan_layang` — Jalan layang statis dengan ramp, pilar dan ruang jalan di bawah.
- `potongan/pompa_spbu` — Pompa bahan bakar generik dengan layar, selang dan nosel dekoratif.
- `bangunan/kanopi_spbu` — Kanopi SPBU terbuka tanpa pompa atau halaman, lampu bisa diaktifkan.
- `preset/jalan_utilitas_kota` — Jalan kota dengan empat tiang listrik tersambung, rambu, papan arah, hidran, drainase, ruko dan trotoar.
- `preset/jembatan_sungai_kota` — Jembatan jalan melintasi sungai ilustratif dengan ramp, tepian dan akses jalan. Area tokoh di tanah.
- `preset/jalan_layang_kota` — Jalan layang dengan pilar, ramp, jalan bawah, mobil statis dan trotoar di tanah.
- `preset/spbu_kota` — SPBU generik dengan dua pompa, kanopi, kios, mobil dan akses jalan.

## QA
- 10 file JS (8 resource + 2 uji) sintaks PASS.
- 42 kombinasi geometri PASS (3 per entri; beberapa opsi generik tidak memengaruhi bentuk), 28 pengujian detail PASS, 2 skrip uji timing/pose PASS pada harness.
- Tiga konfigurasi sambungan kabel dengan sudut/tinggi/panjang berbeda, semua 18 titik ujung tepat ke isolator (toleransi 0,0001 m).
- Jumlah mesh tertinggi yang diukur 502, tanpa bukit horizon. Katalog 115 entri lama identik, 14 ID baru unik, file lama tidak disertakan sebagai pengganti.
- Harness memakai geometri Three.js dari bundle lokal lama dan pengganti material/kamera/aktor; bukan runtime produksi. WebGL dan Gemini Canvas NOT RUN. Tidak ada klaim hasil visual/kamera final.
