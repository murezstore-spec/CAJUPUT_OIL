# MRZ Resource Batch 04A — Preset Luar

Batch ini **mengubah urutan produksi** berdasarkan keputusan user: fokus ke **preset komposisi** lebih dulu, agar Gemini tidak plenger saat menata rumah, lapangan, dan pagar.

## Isi batch
- `preset_ayam_halaman_kampung.js`
- `preset_rumah_lapangan_pagar.js`
- `preset_jalan_depan_rumah.js`
- `uji/uji_preset_luar_batch4.js` (opsional)
- `uji/PROMPT_UJI_GEMINI_PRESET.md` (untuk tes kecerdasan Gemini)
- `katalog.json` kumulatif

## Tujuan
Preset dipakai ketika komposisi sering berulang dan harus tetap rapi. AI tidak perlu menaruh rumah, lapangan, dan pagar satu per satu.

## Catatan penting
- Preset **bukan** pengganti resource mandiri. Ini lapisan bantu agar AI lebih stabil.
- Semua preset punya anchor `zonaAyamUtama`, `zonaAyamCadangan`, `zonaNarator`, `jalurAyam`, dan `kamera`.
- Core `kartun.js` tidak diubah.
- Uji Gemini Canvas **NOT RUN** dari sisi ChatGPT. File prompt disediakan agar user bisa mengetes langsung di Canvas.
