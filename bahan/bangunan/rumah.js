// BANGUNAN: rumah Indonesia sederhana (tampak luar) — TANPA tanah, pagar, pohon (itu lapis lain).
// Titik (x, z) = tengah depan teras, di tanah. Rumah memanjang ke belakang (-z), depan menghadap +z.
import { THREE, lam, add, box, cyl, ball, glowBulb } from "../../kartun.js";

export const INFO = { jenis: "bangunan", nama: "rumah", versi: 1 };

/** opsi: dinding, atap, kusen (warna hex), lampu (true = lampu teras menyala) */
export function rumah(x = 0, z = 0, opsi = {}) {
  const cD = opsi.dinding ?? "#f1e2c4", cA = opsi.atap ?? "#c4562f", cK = opsi.kusen ?? "#3f7f6a";
  const mD = lam("rmhD_" + cD, () => ({ color: cD })), mA = lam("rmhA_" + cA, () => ({ color: cA }));
  const mAg = lam("rmhAg_" + cA, () => ({ color: new THREE.Color(cA).multiplyScalar(0.78).getStyle() }));
  const mK = lam("rmhK_" + cK, () => ({ color: cK })), mKer = lam("rumahKeramik", () => ({ color: "#d9c3a0" }));
  const mP = lam("rumahPondasi", () => ({ color: "#9a8f86" })), mKaca = lam("rumahKaca", () => ({ color: "#a9d4ea" }));
  const mPot = lam("rumahPot", () => ({ color: "#b8653a" })), mDaun = lam("rumahDaunPot", () => ({ color: "#4f9a3a" }));
  const W = 7.2, D = 5.6, H = 3.0, TD = 2.6, FZ = z - TD - 0.3, CZ = FZ - D / 2, TY = 0.3, top = TY + H;
  box(W + 0.2, 0.3, D + 0.2, mP, x, 0.15, CZ); box(W, H, D, mD, x, TY + H / 2, CZ);
  // atap pelana + garis genteng + bubungan + dinding segitiga samping
  const naik = 1.9, sep = D / 2 + 0.7, mir = Math.hypot(sep, naik);
  for (const s of [-1, 1]) {
    const r = add(new THREE.Mesh(new THREE.BoxGeometry(W + 1.0, 0.16, mir), s > 0 ? mA : mAg), x, top + naik / 2 - 0.08, CZ + (s * sep) / 2);
    r.rotation.x = s * Math.atan2(naik, sep);
    for (let i = 1; i < 5; i++) { const u = i / 5, g = add(new THREE.Mesh(new THREE.BoxGeometry(W + 1.0, 0.07, 0.09), mAg), x, top + naik * u + 0.04, CZ + s * sep * (1 - u)); g.rotation.x = s * Math.atan2(naik, sep); }
  }
  box(W + 1.1, 0.18, 0.22, mAg, x, top + naik + 0.02, CZ);
  const tri = new THREE.Shape([new THREE.Vector2(-D / 2, 0), new THREE.Vector2(D / 2, 0), new THREE.Vector2(0, naik - 0.05)]);
  for (const s of [-1, 1]) add(new THREE.Mesh(new THREE.ShapeGeometry(tri), mD), x + (s * W) / 2 + s * 0.01, top, CZ, (s * Math.PI) / 2);
  // teras
  box(W + 0.4, TY, TD, mKer, x, TY / 2, FZ + TD / 2); box(1.6, 0.15, 0.5, mKer, x - 1.6, 0.075, FZ + TD + 0.25);
  box(W + 0.6, 0.14, TD + 0.5, mA, x, top - 0.2, FZ + TD / 2 + 0.1); box(W + 0.6, 0.3, 0.12, mK, x, top - 0.4, FZ + TD + 0.32);
  for (const dx of [-W / 2 + 0.1, W / 2 - 0.1]) box(0.22, top - 0.2 - TY, 0.22, mK, x + dx, TY + (top - 0.2 - TY) / 2, FZ + TD + 0.1);
  // pintu, jendela, roster
  const PX = x - 1.6;
  box(1.25, 2.3, 0.08, mK, PX, TY + 1.15, FZ + 0.04); box(1.0, 2.1, 0.06, lam("rumahDaunPintu", () => ({ color: "#8a5a34" })), PX, TY + 1.05, FZ + 0.1); ball(0.06, mP, PX + 0.35, TY + 1.0, FZ + 0.16);
  for (const jx of [x + 0.6, x + 2.5]) {
    box(1.25, 1.35, 0.08, mK, jx, TY + 1.55, FZ + 0.04); box(1.0, 1.1, 0.06, mKaca, jx, TY + 1.55, FZ + 0.08);
    box(0.06, 1.1, 0.07, mK, jx, TY + 1.55, FZ + 0.1); box(1.0, 0.06, 0.07, mK, jx, TY + 1.55, FZ + 0.1);
    for (const s of [-1, 1]) box(0.5, 1.15, 0.06, mK, jx + s * 0.9, TY + 1.55, FZ + 0.12);
  }
  for (const vx of [PX, x + 0.6, x + 2.5]) for (let i = -1; i <= 1; i++) box(0.22, 0.14, 0.06, mP, vx + i * 0.3, TY + 2.55, FZ + 0.05);
  // lampu teras + pot di ujung teras
  cyl(0.06, 0.35, mP, x - 0.4, top - 0.45, FZ + 1.2);
  const bohlam = glowBulb(0.14, x - 0.4, top - 0.7, FZ + 1.2);
  const lampu = (on) => bohlam.color.set(on ? new THREE.Color(3, 2.4, 1.4) : new THREE.Color(0.75, 0.72, 0.65)); lampu(!!opsi.lampu);
  for (const dx of [-W / 2 + 0.6, W / 2 - 0.6]) { cyl(0.28, 0.45, mPot, x + dx, TY + 0.225, FZ + TD - 0.3, 12); ball(0.32, mDaun, x + dx, TY + 0.7, FZ + TD - 0.3); }
  return {
    /** untuk juru kamera: bidik rumah utuh (wide) */
    subjek: { at: [x, 0, CZ + 1], tinggi: top + naik, lebar: W + 1 },
    /** jejak bangunan [xMin, zMin, xMax, zMax] — potongan lain jangan ditaruh di sini */
    jejak: [x - W / 2 - 0.6, CZ - D / 2 - 0.8, x + W / 2 + 0.6, z + 0.4],
    pintu: [PX, FZ + 0.7], teras: [x + 0.2, TY, FZ + 1.3], depanZ: z, lebar: W + 1, lampu,
  };
}
