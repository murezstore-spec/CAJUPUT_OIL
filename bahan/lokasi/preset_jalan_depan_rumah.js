// PRESET LUAR: jalan depan rumah. AI cukup memilih preset tanpa menumpuk jalan, rumah, pagar, dan halaman manual.
import { THREE, scene, lam } from "../../kartun.js";
import { jalanPerumahan } from "./jalan_perumahan.js";
import { rumahModern } from "./rumah_modern.js";
export const INFO = { jenis: "lokasi", nama: "preset_jalan_depan_rumah", versi: 1 };

export function presetJalanDepanRumah(ox = 0, oz = 0, opsi = {}) {
  if (!Number.isFinite(ox) || !Number.isFinite(oz)) throw new TypeError("Koordinat preset harus angka hingga");
  const warna = (v, d) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) && !/^#(?:000000|ffffff)$/i.test(v) ? v.toLowerCase() : d;
  const mat = (n, c) => lam("mrz_preset_jalan_depan_rumah_" + n + "_" + c, () => ({ color: c }));
  const mRumput = mat("rumput", warna(opsi.rumput, "#80ad65"));
  const mPagar = mat("pagar", warna(opsi.pagarWarna, "#756553"));
  const grup = new THREE.Group(); scene.add(grup);
  const mesh = (geo, mat, x, y, z) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); grup.add(o); return o; };
  const box = (w, h, d, mat, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
  const plane = (w, d, mat, x, z, y = 0) => { const o = mesh(new THREE.PlaneGeometry(w, d), mat, x, y, z); o.rotation.x = -Math.PI / 2; return o; };
  const pagarH = (x0, x1, z) => { const len = Math.abs(x1 - x0), cx = (x0 + x1) / 2; for (let x = x0; x <= x1 + .01; x += .95) box(.12, .92, .12, mPagar, x, .46, z); for (const y of [.28, .68]) box(len, .08, .08, mPagar, cx, y, z); };
  const JP = jalanPerumahan(ox, oz + 4.6, { panjang: 28, lebarTrotoar: 1.25, markaTengah: true, pohon: true, tiang: true, lampu: !!opsi.lampu, tanah: false });
  const [hx, hz] = JP.sisiRumah[0].at;
  const HR = rumahModern(hx, hz, {
    dinding: warna(opsi.dinding, "#e8e1d2"), atap: warna(opsi.atap, "#586b7a"), kusen: warna(opsi.kusen, "#4f615d"), kaca: warna(opsi.kaca, "#aed7e8"), aksen: warna(opsi.aksen, "#a97a55"),
    arah: JP.sisiRumah[0].arah, skala: 1, pagar: false, pohon: false, tanah: false, lampu: !!opsi.lampu,
  });
  plane(8.4, 7.0, mRumput, hx + 0.5, hz + 3.8, 0.015);
  pagarH(hx - 3.8, hx + 3.8, hz + 6.9);
  grup.traverse(o => { if (o.geometry?.type === "PlaneGeometry") o.castShadow = false; });
  return {
    grup,
    anak: { jalan: JP, rumah: HR },
    pusat: [ox, oz],
    zonaAyamUtama: [hx + 0.8, 0.02, hz + 3.1],
    zonaAyamCadangan: [hx - 1.2, 0.02, hz + 1.8],
    zonaNarator: [hx + 1.4, 0.02, hz + 5.4],
    jalurAyam: [[hx - 1.2, 0.02, hz + 1.8], [hx + 0.8, 0.02, hz + 3.1], [hx + 2.3, 0.02, hz + 4.6]],
    jalurMobil: JP.jalurMobil,
    kamera: {
      depan: { pos: [hx + 0.8, 3.1, hz + 18.5], lihat: [hx + 0.4, 1.3, hz + 2.5] },
      serong: { pos: [hx + 11.5, 4.1, hz + 13.2], lihat: [hx + 0.2, 1.5, hz + 2.2] },
      dekatAyam: { pos: [hx + 4.6, 1.7, hz + 7.6], lihat: [hx + 0.8, 0.8, hz + 3.1] },
    },
    lampu: (on) => { HR.lampu(!!on); JP.lampu(!!on); },
  };
}
