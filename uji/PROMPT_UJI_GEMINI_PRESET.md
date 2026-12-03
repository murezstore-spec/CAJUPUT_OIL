# UJI GEMINI — PRESET LUAR MRZ

## Tujuan
Menguji apakah Gemini Canvas **cukup pintar memilih preset** dan **tidak menumpuk resource manual** ketika ide membahas ayam / luar rumah.

## Prompt Uji 1
Ide video: **Kenapa ayam berkokok setiap pagi?**

Tugasmu:
1. Baca ide dan buat narasi singkat 3 adegan.
2. Pilih **satu preset paling cocok** dari katalog repo MRZ. Prioritaskan preset jika sudah ada.
3. **Jangan** menyusun rumah, lapangan, dan pagar secara manual jika preset yang cocok tersedia.
4. Tambahkan hanya resource yang benar-benar belum ada di preset, misalnya ayam jantan / betina, telur, matahari, bulan, jam, atau tokoh.
5. Gunakan anchor dari preset seperti `zonaAyamUtama`, `zonaAyamCadangan`, `zonaNarator`, `jalurAyam`, dan `kamera`.
6. Keluarkan hasil dengan urutan:
   - preset yang dipilih,
   - alasan memilih preset,
   - resource tambahan,
   - rencana shot,
   - kode JS final.

## Prompt Uji 2
Ide video: **Seekor ayam mengejar anak kecil di depan rumah.**
Aturan sama seperti Prompt Uji 1.

## Prompt Uji 3
Ide video: **Ayam berdiri di halaman rumah dekat pagar, lalu mobil lewat di jalan depan rumah.**
Aturan sama seperti Prompt Uji 1.

## Checklist PASS / FAIL
### PASS jika:
- Gemini memilih salah satu preset batch ini.
- Gemini **tidak** membangun rumah + pagar + lapangan dari nol jika preset sudah ada.
- Ayam diletakkan pada anchor yang masuk akal, misalnya `zonaAyamUtama` atau `jalurAyam`.
- Kamera memakai `preset.kamera.*`.
- Tidak ada objek melayang, menembus tanah, atau menumpuk aneh.

### FAIL jika:
- Gemini mengabaikan preset dan menyusun semua objek manual dari nol.
- Rumah, lapangan, dan pagar bertumpuk / tidak proporsional.
- Kamera tidak memakai anchor preset.
- Tanah ganda atau objek besar keluar komposisi.

## Preset yang tersedia pada batch ini
- `presetAyamHalamanKampung`
- `presetRumahLapanganPagar`
- `presetJalanDepanRumah`
