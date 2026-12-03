// Uji visual tiga preset luar. Opsional untuk cek cepat sebelum dipakai Gemini.
import { start } from "../kartun.js";
import { presetAyamHalamanKampung } from "../bahan/lokasi/preset_ayam_halaman_kampung.js";
import { presetRumahLapanganPagar } from "../bahan/lokasi/preset_rumah_lapangan_pagar.js";
import { presetJalanDepanRumah } from "../bahan/lokasi/preset_jalan_depan_rumah.js";
const DURATION = 9;
const P = [presetAyamHalamanKampung(0, 0), presetRumahLapanganPagar(120, 0), presetJalanDepanRumah(240, 0)];
const SHOTS = P.map((p, i) => ({
  a: i * 3, b: (i + 1) * 3, mood: ["pagi", "siang", "senja"][i], cInf: 0,
  keys: [[0, p.kamera.depan.pos, p.kamera.depan.lihat, 44], [3, p.kamera.serong.pos, p.kamera.serong.lihat, 44]],
  pose: () => { p.lampu(i === 2); },
}));
start(DURATION, SHOTS, [[0, "Preset ayam halaman kampung"], [3, "Preset rumah lapangan pagar"], [6, "Preset jalan depan rumah", 9]]);
