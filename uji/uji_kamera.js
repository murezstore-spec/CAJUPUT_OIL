// UJI: juru kamera otomatis — subjek kecil (ayam), sedang (manusia), besar (rumah).
import { start, humanCard, roosterCard, act, chicken, crowAt, kameraOtomatis, TINGGI } from "../kartun.js";
import { rumah } from "../bahan/lokasi/rumah.js";

const R = rumah(0, 0);
const [hx, hz] = R.halaman;
const ayam = { at: [hx + 0.9, 0, hz], tinggi: TINGGI.ayam };
const tani = { at: [hx - 0.9, 0, hz - 0.4], tinggi: TINGGI.manusia };
const rmh = { at: [0, 0, -6.2], tinggi: TINGGI.rumah, lebar: 9 };
const kA = roosterCard(), kT = humanCard();
const pose = (lt, T) => {
  R.lampu(false);
  const c = crowAt(lt % 6, 1, 1.5);
  chicken(kA, lt, T, { at: ayam.at, big: true, crow: c, flap: c });
  act(kT, "petani", c > 0.2 ? "shock" : "smile", lt, T, { at: [tani.at[0], tani.at[2]], flip: true });
};
const SHOTS = [
  ...kameraOtomatis({ a: 0, b: 3.5, mood: "fajar", pose, beats: [{ subjek: rmh, jenis: "wide", gerakan: "dorong" }] }),
  ...kameraOtomatis({ a: 3.5, b: 17.5, mood: "fajar", pose, beats: [
    { subjek: ayam, jenis: "closeup" }, { subjek: tani, jenis: "medium" }, { subjek: [ayam, tani], jenis: "full" }, { subjek: ayam, jenis: "medium" } ] }),
];
window.__SUBJEK = { ayam, tani, rmh };
start(17.5, SHOTS, [[0, "Rumah"], [3.5, "Close-up ayam"], [7, "Medium pak tani"], [10.5, "Berdua"], [14, "Medium ayam", 17.5]]);
