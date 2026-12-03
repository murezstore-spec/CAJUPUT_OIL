// UJI: 3 lapis (dasar + bangunan + potongan lewat preset rumah_lengkap) + juru kamera otomatis.
import { start, humanCard, roosterCard, act, chicken, crowAt, peckAt, kameraOtomatis, subjekAyam, subjekManusia } from "../kartun.js";
import { rumahLengkap } from "../bahan/preset/rumah_lengkap.js";

const R = rumahLengkap(0, 0, { lampu: false });
const [x0, z0, x1, z1] = R.halaman;                     // area bebas
const ayam = subjekAyam([x0 + 6.8, 0, z0 + 1.6]);
const tani = subjekManusia([R.pintuPagar[0], 0, R.pintuPagar[1]]);
const taniAkhir = subjekManusia([x0 + 5.4, 0, z0 + 1.2]);
const kA = roosterCard(), kT = humanCard();
const pose = (lt, T) => {
  const c = crowAt(lt, 6.2, 1.6);
  chicken(kA, lt, T, { at: ayam.at, big: true, crow: c, flap: c, peck: peckAt(lt, 0, 5.5) });
  act(kT, "petani", lt < 6.5 ? "smile" : "shock", lt, T, { side: lt < 6, shockAt: 6.5,
    walk: { t0: 3.0, t1: 6.0, from: [tani.at[0], tani.at[2]], to: [taniAkhir.at[0], taniAkhir.at[2]] } });
};
const SHOTS = [
  ...kameraOtomatis({ a: 0, b: 3, mood: "siang", pose, beats: [{ subjek: R.subjek, jenis: "wide", gerakan: "dorong" }] }),
  ...kameraOtomatis({ a: 3, b: 12, mood: "siang", pose: (lt, T) => pose(lt + 3, T), beats: [
    { subjek: tani, jenis: "full", gerakan: "ikuti", ke: taniAkhir }, { subjek: ayam, jenis: "closeup" }, { subjek: [ayam, taniAkhir], jenis: "full" } ] }),
];
window.__SUBJEK = { ayam, taniAkhir, rumah: R.subjek };
start(12, SHOTS, [[0, "Rumah pak tani"], [3, "Pak tani pulang"], [6, "Ayam berkokok"], [9, "Kaget!", 12]]);
