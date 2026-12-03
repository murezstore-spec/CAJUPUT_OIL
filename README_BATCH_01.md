# MRZ Resource – Batch 01: Rumah

Empat lokasi baru: rumah_modern, rumah_dua_lantai, rumah_kayu (panggung), rumah_mewah. Semua tampak luar, bukan interior. `rumah.js` dan `uji/uji_rumah.js` adalah contoh dari ZIP pemilik, disalin tanpa perubahan. Katalog menggabungkan 1 entri asli dan 4 baru. Jika repo sudah mempunyai katalog berbeda/lebih baru, gabungkan berdasarkan `id`, jangan timpa entri lain.

## Pemasangan
Ekstrak di root repo yang telah mempunyai `kartun.js`. Jangan mengganti core. Untuk tes 8 detik, pada TSX uji ganti jalur cerita menjadi `uji/uji_rumah_batch1.js`, lalu muat mesin. Uji contoh asli terpisah melalui `uji/uji_rumah.js`.

## Kontrak rumah baru
- `rumahModern(ox, oz, opsi)`, `rumahDuaLantai`, `rumahKayu`, `rumahMewah`.
- `dinding`, `atap`, `kusen`, `kaca`, `aksen`: hex 6 digit, bukan hitam/putih murni; nilai tidak valid kembali ke default.
- `skala`: 0.75–1.4 (clamp); `arah`: radian, default 0 menghadap +z.
- `pagar`, `pohon`, `tanah`, `lampu`: boolean. Tanah/pagar/pohon default aktif, lampu default mati. Gunakan `tanah:false` ketika lokasi lain sudah memiliki tanah. Halaman paving tetap tersedia.
- `R.pintu`, `R.halaman`, `R.pintuPagar`: [x,z]. `R.teras`: [x,y,z]. `R.kamera.depan/serong/teras`: {pos,lihat}, koordinat dunia. `R.pagarZ` hanya untuk arah 0. `R.lampu(true/false)` mengganti material lampu; bukan lampu penerang seluruh halaman. Pintu/jendela dekoratif tertutup. `R.grup` adalah grup THREE; jangkar dihitung saat pembuatan, jangan menggeser grup tanpa menghitung ulang jangkar.
- `ox/oz` adalah pusat halaman; untuk set mandiri gunakan jarak 100 m sesuai panduan. Arah/ukuran dan warna dapat disesuaikan tanpa menulis ulang geometri.

## Status QA
PASS: sintaks ESM, JSON dan referensi katalog, impor dibanding export bundle `uji-1`, geometri aktual Three.js r169 dari bundle dengan harness material/scene pengganti, 16 kombinasi parameter (4 per rumah), determinisme posisi, batas 60 m, perubahan material, jangkar, mesh default 75/103/143/84, kontinuitas empat shot 8 detik dalam harness. Core asli tidak diubah/dikirim.
NOT RUN: render visual, shader/ink, Gemini Canvas, jsDelivr. Chromium menolak navigasi localhost dan file dengan ERR_BLOCKED_BY_ADMINISTRATOR. Uji geometri bukan bukti render produksi. Contoh asli tidak diperbaiki: tanah 120×120 m dan bukit jauh melampaui batas lokasi baru; uji terpisah sebelum menggabungkan dengan lokasi lain.
