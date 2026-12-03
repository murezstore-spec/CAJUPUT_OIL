// PRESET LUAR: rumah dua lantai + lapangan samping + pagar rapi.
// Cocok untuk adegan narator luar rumah dengan ruang gerak ayam/manusia yang luas.
import { THREE, scene, lam, M } from "../../kartun.js";
import { rumahDuaLantai } from "./rumah_dua_lantai.js";
export const INFO = { jenis: "lokasi", nama: "preset_rumah_lapangan_pagar", versi: 1 };

export function presetRumahLapanganPagar(ox = 0, oz = 0, opsi = {}) {
  if (!Number.isFinite(ox) || !Number.isFinite(oz)) throw new TypeError("Koordinat preset harus angka hingga");
  const warna = (v, d) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) && !/^#(?:000000|ffffff)$/i.test(v) ? v.toLowerCase() : d;
  const mat = (n, c) => lam("mrz_preset_rumah_lapangan_pagar_" + n + "_" + c, () => ({ color: c }));
  const mLapang = mat("lapang", warna(opsi.lapangan, "#94bb6c"));
  const mTanah = mat("tanah", warna(opsi.tanahWarna, "#ccb08b"));
  const mPagar = mat("pagar", warna(opsi.pagarWarna, "#6e7a86"));
  const mBatu = mat("batu", "#ada79f");
  const mBangku = mat("bangku", "#9c6f4c");
  const mDaun = mat("daun", "#6aa95d");
  const grup = new THREE.Group(); scene.add(grup);
  const mesh = (geo, mat, x, y, z) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); grup.add(o); return o; };
  const box = (w, h, d, mat, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
  const cyl = (r, h, mat, x, y, z) => mesh(new THREE.CylinderGeometry(r, r, h, 12), mat, x, y, z);
  const ball = (r, mat, x, y, z) => mesh(new THREE.IcosahedronGeometry(r, 1), mat, x, y, z);
  const plane = (w, d, mat, x, z, y = 0) => { const o = mesh(new THREE.PlaneGeometry(w, d), mat, x, y, z); o.rotation.x = -Math.PI / 2; return o; };
  const pagarH = (x0, x1, z) => { const len = Math.abs(x1 - x0), cx = (x0 + x1) / 2; for (let x = x0; x <= x1 + .01; x += 1) box(.12, 1, .12, mPagar, x, .5, z); for (const y of [.3, .76]) box(len, .08, .08, mPagar, cx, y, z); };
  const pagarV = (x, z0, z1) => { const len = Math.abs(z1 - z0), cz = (z0 + z1) / 2; for (let z = z0; z <= z1 + .01; z += 1) box(.12, 1, .12, mPagar, x, .5, z); for (const y of [.3, .76]) box(.08, .08, len, mPagar, x, y, cz); };
  const pohon = (x, z, s = 1) => { cyl(.14 * s, 2.1 * s, mBangku, x, 1.05 * s, z); ball(.8 * s, mDaun, x, 2.35 * s, z); ball(.42 * s, mDaun, x + .36 * s, 2.08 * s, z); };

  if (opsi.tanah !== false) plane(38, 30, M.grass, ox + 1.5, oz + 1, 0);
  const R = rumahDuaLantai(ox - 6.8, oz - 2.4, {
    dinding: warna(opsi.dinding, "#edd5b6"), atap: warna(opsi.atap, "#ab6254"), kusen: warna(opsi.kusen, "#546d75"), kaca: warna(opsi.kaca, "#add8e7"), aksen: warna(opsi.aksen, "#b07c56"),
    skala: 1, arah: 0, pagar: false, pohon: false, tanah: false, lampu: !!opsi.lampu,
  });
  plane(23, 15, mLapang, ox + 5.8, oz + 2.2, 0.012);
  plane(6.2, 3.8, mTanah, ox - 2.0, oz + 7.0, 0.016);
  pagarH(ox - 13.5, ox + 13.5, oz + 10.2); pagarV(ox + 13.5, oz - 6.6, oz + 10.2); pagarV(ox - 13.5, oz - 4.6, oz + 10.2);
  box(2.1, .12, .38, mBangku, ox + 9.7, .44, oz + 7.6); box(2.1, .12, .38, mBangku, ox + 9.7, .78, oz + 7.6);
  box(.16, .72, .16, mBangku, ox + 9.0, .36, oz + 7.6); box(.16, .72, .16, mBangku, ox + 10.4, .36, oz + 7.6);
  box(.16, .72, .16, mBangku, ox + 9.0, .36, oz + 7.2); box(.16, .72, .16, mBangku, ox + 10.4, .36, oz + 7.2);
  pohon(ox + 11.1, oz - 2.8, 1.02); pohon(ox + 10.4, oz + 1.6, .9); box(.2, 1.1, .2, mBatu, ox - 1.5, .55, oz + 10.2);
  grup.traverse(o => { if (o.geometry?.type === "PlaneGeometry") o.castShadow = false; });
  return {
    grup,
    anak: { rumah: R },
    pusat: [ox, oz],
    zonaAyamUtama: [ox + 5.2, 0.02, oz + 2.2],
    zonaAyamCadangan: [ox + 8.8, 0.02, oz + 4.7],
    zonaNarator: [ox - 0.8, 0.02, oz + 7.0],
    jalurAyam: [[ox + 2.7, 0.02, oz + 1.0], [ox + 5.2, 0.02, oz + 2.2], [ox + 9.0, 0.02, oz + 4.2]],
    kamera: {
      depan: { pos: [ox + 0.8, 3.8, oz + 18.0], lihat: [ox + 0.3, 1.6, oz + 2.0] },
      serong: { pos: [ox + 15.8, 5.2, oz + 16.0], lihat: [ox - 0.6, 1.8, oz + 1.6] },
      dekatAyam: { pos: [ox + 8.4, 1.7, oz + 8.2], lihat: [ox + 5.2, 0.8, oz + 2.2] },
    },
    lampu: (on) => R.lampu(!!on),
  };
}
