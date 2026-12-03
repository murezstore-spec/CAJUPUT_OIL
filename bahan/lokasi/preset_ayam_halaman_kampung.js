// PRESET LUAR: ayam + rumah kayu + lapangan + pagar kampung.
// Tujuan: AI tidak perlu menyusun rumah, lapangan, dan pagar satu per satu.
import { THREE, scene, lam, M } from "../../kartun.js";
import { rumahKayu } from "./rumah_kayu.js";
export const INFO = { jenis: "lokasi", nama: "preset_ayam_halaman_kampung", versi: 1 };

export function presetAyamHalamanKampung(ox = 0, oz = 0, opsi = {}) {
  if (!Number.isFinite(ox) || !Number.isFinite(oz)) throw new TypeError("Koordinat preset harus angka hingga");
  const warna = (v, d) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) && !/^#(?:000000|ffffff)$/i.test(v) ? v.toLowerCase() : d;
  const mat = (n, c) => lam("mrz_preset_ayam_halaman_kampung_" + n + "_" + c, () => ({ color: c }));
  const mRumput = mat("rumput", warna(opsi.rumput, "#7eaf62"));
  const mLapang = mat("lapang", warna(opsi.lapangan, "#97be69"));
  const mTanah = mat("tanah", warna(opsi.tanahWarna, "#caa26c"));
  const mPagar = mat("pagar", warna(opsi.pagarWarna, "#876447"));
  const mBatu = mat("batu", "#aca091");
  const mJerami = mat("jerami", "#d2b15a");
  const mDaun = mat("daun", warna(opsi.daun, "#5d9850"));
  const mDaun2 = mat("daun2", "#7aae5d");

  const grup = new THREE.Group();
  scene.add(grup);
  const mesh = (geo, mat, x, y, z) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); grup.add(o); return o; };
  const box = (w, h, d, mat, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
  const cyl = (r, h, mat, x, y, z) => mesh(new THREE.CylinderGeometry(r, r, h, 12), mat, x, y, z);
  const ball = (r, mat, x, y, z) => mesh(new THREE.IcosahedronGeometry(r, 1), mat, x, y, z);
  const plane = (w, d, mat, x, z, y = 0) => { const o = mesh(new THREE.PlaneGeometry(w, d), mat, x, y, z); o.rotation.x = -Math.PI / 2; return o; };
  const pohon = (x, z, s = 1) => { cyl(.14 * s, 2.1 * s, mPagar, x, 1.05 * s, z); ball(.78 * s, mDaun, x, 2.45 * s, z); ball(.45 * s, mDaun2, x + .4 * s, 2.2 * s, z); ball(.42 * s, mDaun, x - .35 * s, 2.15 * s, z); };
  const pagarH = (x0, x1, z) => {
    const len = Math.abs(x1 - x0); const cx = (x0 + x1) / 2;
    for (let x = x0; x <= x1 + 0.01; x += 0.9) box(0.12, 0.9, 0.12, mPagar, x, 0.45, z);
    for (const y of [0.28, 0.68]) box(len, 0.08, 0.08, mPagar, cx, y, z);
  };
  const pagarV = (x, z0, z1) => {
    const len = Math.abs(z1 - z0); const cz = (z0 + z1) / 2;
    for (let z = z0; z <= z1 + 0.01; z += 0.9) box(0.12, 0.9, 0.12, mPagar, x, 0.45, z);
    for (const y of [0.28, 0.68]) box(0.08, 0.08, len, mPagar, x, y, cz);
  };

  if (opsi.tanah !== false) plane(36, 30, M.grass, ox + 1.5, oz + 1.5, 0);
  plane(22, 12, mLapang, ox + 5, oz + 3, 0.012);
  plane(8, 5, mTanah, ox - 2, oz + 4.2, 0.015);

  const RK = rumahKayu(ox - 7, oz - 2, {
    dinding: warna(opsi.dinding, "#c79a68"), atap: warna(opsi.atap, "#7b8469"), kusen: warna(opsi.kusen, "#845236"),
    skala: 1, arah: 0, pagar: false, pohon: opsi.pohon !== false, tanah: false, lampu: !!opsi.lampu,
  });

  pagarH(ox - 13, ox - 8.3, oz + 9.8); pagarH(ox - 5.4, ox + 13.6, oz + 9.8); // celah gerbang kecil di depan rumah
  pagarV(ox + 13.6, oz - 6.8, oz + 9.8); pagarV(ox - 13, oz - 3.6, oz + 9.8);
  box(0.2, 1.15, 0.2, mBatu, ox - 8.3, 0.575, oz + 9.8); box(0.2, 1.15, 0.2, mBatu, ox - 5.4, 0.575, oz + 9.8);
  for (let z = oz + 6.5; z < oz + 9.6; z += 0.7) box(1.05, 0.05, 0.52, mTanah, ox - 6.8, 0.03, z);
  box(1.3, 0.28, 1.0, mJerami, ox + 7.5, 0.14, oz + 5.5); box(0.95, 0.22, 0.7, mJerami, ox + 5.9, 0.11, oz + 5.9);
  pohon(ox + 11.2, oz - 2.4, 1.05); pohon(ox + 10.5, oz + 8.0, 0.95);

  grup.traverse(o => { if (o.geometry?.type === "PlaneGeometry") o.castShadow = false; });
  const kamera = {
    depan: { pos: [ox + 1.2, 3.2, oz + 18.5], lihat: [ox + 0.5, 1.4, oz + 2.2] },
    serong: { pos: [ox + 16, 4.9, oz + 15.5], lihat: [ox + 0.7, 1.4, oz + 2.0] },
    dekatAyam: { pos: [ox + 8.8, 1.7, oz + 9.3], lihat: [ox + 5.3, 0.8, oz + 4.5] },
  };
  return {
    grup,
    anak: { rumah: RK },
    pusat: [ox, oz],
    zonaAyamUtama: [ox + 5.2, 0.02, oz + 3.8],
    zonaAyamCadangan: [ox + 7.8, 0.02, oz + 1.0],
    zonaNarator: [ox - 1.8, 0.02, oz + 7.2],
    jalurAyam: [[ox + 2.8, 0.02, oz + 4.2], [ox + 5.2, 0.02, oz + 3.8], [ox + 7.9, 0.02, oz + 4.8]],
    pagarDepanZ: oz + 9.8,
    kamera,
    lampu: (on) => RK.lampu(!!on),
  };
}
