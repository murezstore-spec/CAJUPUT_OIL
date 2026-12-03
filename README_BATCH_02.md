# MRZ Resource Batch 02 — Gedung

Upload **isi** ZIP langsung ke root repo (sejajar dengan `kartun.js`). Jangan upload folder pembungkus. Tambahkan tiga file `bahan/lokasi/gedung_*.js` dan satu file `uji/uji_gedung_batch2.js`. Ganti `katalog.json` hanya jika katalog repo masih berisi lima rumah Batch 01; jika ada entri baru di luar paket, gabungkan berdasarkan ID agar tidak hilang.

Katalog: 8 entri (5 rumah lama dipertahankan, 3 gedung baru). File rumah lama tidak disertakan dan tidak perlu diupload ulang. Core engine, TSX, font dan resource lain tidak diubah.

## Pemakaian
- `gedungKantor(ox,oz,{lantai:4})`: lantai 2–7.
- `gedungSekolah(ox,oz,{lantai:2})`: lantai 1–2.
- `gedungApartemen(ox,oz,{lantai:4,balkon:true})`: lantai 2–6.

Semua mendukung dinding, atap, kusen, kaca, aksen, skala 0.75–1.4, arah radian, pagar/pohon/tanah/lampu. Gunakan `tanah:false` jika digabung dengan lokasi lain. Halaman dan jalan kecil tetap menjadi bagian lokasi. Lampu hanya mengatur lampu pintu. Pintu dan jendela dekoratif tertutup; bukan interior. `pagarZ` hanya cocok untuk arah 0, gunakan `pintuPagar` untuk koordinat dunia pada rotasi lain. Kamera depan/serong dirancang untuk gambar gedung penuh; gunakan kamera teras untuk close-up tokoh. Tidak ada teks bawaan.

Uji JS opsional tersedia, tidak perlu membuat atau mengganti TSX untuk produksi. Pengujian aktual WebGL/Canvas tidak dilakukan untuk batch ini.
