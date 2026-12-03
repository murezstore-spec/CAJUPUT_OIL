// POTONGAN: pagar kayu lurus dari titik A ke titik B, dengan celah pintu pagar opsional.
import { THREE, lam, add, box } from "../../kartun.js";

export const INFO = { jenis: "potongan", nama: "pagar", versi: 1 };

/** dari [x1,z1] ke [x2,z2]. opsi: tinggi (m, default 1.1), warna, celah: [u0,u1] bagian 0..1 yang kosong untuk pintu pagar, daunPintu: true */
export function pagar(a, b, opsi = {}) {
  const warna = opsi.warna ?? "#3f7f6a", tinggi = opsi.tinggi ?? 1.1;
  const m = lam("pagar_" + warna, () => ({ color: warna }));
  const mTiang = lam("pagarTiang", () => ({ color: "#9a8f86" }));
  const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), ry = -Math.atan2(dz, dx);
  const g = new THREE.Group();
  const k = (w, h, d, x, y, mm = m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mm); o.position.set(x, y, 0); g.add(o); };
  const [c0, c1] = opsi.celah ?? [2, 2];
  const ruas = (u0, u1) => { if (u1 - u0 < 0.01) return; for (const y of [0.36 * tinggi, 0.82 * tinggi]) k((u1 - u0) * L, 0.08, 0.07, ((u0 + u1) / 2) * L, y); };
  ruas(0, Math.min(1, c0)); ruas(Math.max(0, c1), 1);
  for (let x = 0; x <= L + 0.01; x += 1.0) { const u = x / L; if (u > c0 + 0.02 && u < c1 - 0.02) continue; k(0.12, tinggi, 0.12, x, tinggi / 2); }
  if (c0 < 1) { k(0.2, tinggi * 1.18, 0.2, c0 * L, tinggi * 0.59, mTiang); k(0.2, tinggi * 1.18, 0.2, c1 * L, tinggi * 0.59, mTiang);
    if (opsi.daunPintu !== false) { const d = new THREE.Group(), w = (c1 - c0) * L * 0.95;
      for (const y of [0.3, 0.85]) { const o = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, 0.06), m); o.position.set(w / 2, y * tinggi, 0); d.add(o); }
      for (let i = 0; i <= 4; i++) { const o = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.78 * tinggi, 0.06), m); o.position.set(0.05 + (i * (w - 0.1)) / 4, 0.58 * tinggi, 0); d.add(o); }
      d.position.set(c0 * L, 0, 0); d.rotation.y = 0.6; g.add(d); } }
  add(g, a[0], 0, a[1], ry);
  const pintu = c0 < 1 ? [a[0] + (dx * (c0 + c1)) / 2, a[1] + (dz * (c0 + c1)) / 2] : null;
  return { grup: g, panjang: L, pintu };
}
