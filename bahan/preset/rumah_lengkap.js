// PRESET (lokasi jadi): tanah + rumah + halaman + jalan setapak + pagar ber-pintu + pohon + semak.
// Disusun dari lapis dasar/bangunan/potongan. Titik asal (ox, oz) = tengah halaman depan.
import { lam, box, ball, plane, tree, M } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
import { rumah } from "../bangunan/rumah.js";
import { pagar } from "../potongan/pagar.js";

export const INFO = { jenis: "preset", nama: "rumah_lengkap", versi: 1 };

/** opsi: dinding, atap, kusen, lampu (diteruskan ke rumah), pagar (true), pohon (true), tanah (true; false bila lokasi lain sudah memberi tanah) */
export function rumahLengkap(ox = 0, oz = 0, opsi = {}) {
  if (opsi.tanah !== false) tanah(ox, oz);
  plane(13, 9, lam("rumahHalaman", () => ({ color: "#cfae7e" })), ox, 0.01, oz - 1);
  const R = rumah(ox, oz - 0.5, opsi);
  const PZ = oz + 3.8, mPav = lam("rumahPaving", () => ({ color: "#c9b48e" }));
  for (let z = oz + 0.2, i = 0; z < PZ; z += 0.75, i++) box(1.1, 0.05, 0.6, mPav, R.pintu[0] + (i % 2 ? 0.08 : -0.08), 0.025, z);
  let P = null;
  if (opsi.pagar !== false) { const a = [ox - 7, PZ], b = [ox + 7, PZ], gx = R.pintu[0]; P = pagar(a, b, { warna: opsi.kusen, celah: [(gx - 1 - a[0]) / 14, (gx + 1 - a[0]) / 14] }); }
  if (opsi.pohon !== false) { tree(ox + 6.2, oz - 4.5, 1.3); tree(ox - 6.8, oz - 7.5, 1.15); }
  for (const [x, z, r] of [[-4.6, 3.2, 0.45], [4.2, 3.2, 0.5], [5.6, 3.1, 0.4]]) ball(r, M.leaf2, ox + x, r * 0.8, oz + z);
  const pp = P?.pintu ? [P.pintu[0], P.pintu[1] + 0.8] : [R.pintu[0], PZ + 0.8];
  const halaman = [ox - 5.5, oz + 0.6, ox + 5.5, oz + 3.2];
  return {
    ...R,
    /** area kosong untuk tokoh/hewan: [xMin, zMin, xMax, zMax] (bebas taruh di mana saja di dalamnya) */
    halaman,
    pintuPagar: pp,
    pagarZ: PZ,
    // ---- KONTRAK PRESET v2 (dibaca sutradara AI) ----
    /** area bernama: kotak [xMin, zMin, xMax, zMax] tempat tokoh boleh berdiri/berjalan */
    area: { halaman, luarPagar: [ox - 6, PZ + 0.6, ox + 6, PZ + 3] },
    /** titik bernama yang bisa dibidik kamera / dituju tokoh: { at:[x,y,z], tinggi, lebar? } */
    titik: {
      rumah: R.subjek,
      pintu: { at: [R.pintu[0], 0.3, R.pintu[1]], tinggi: 2.4, lebar: 1.4 },
      teras: { at: R.teras, tinggi: 1.9, lebar: 3 },
      pintuPagar: { at: [pp[0], 0, pp[1] - 0.8], tinggi: 1.3, lebar: 2 },
    },
  };
}
