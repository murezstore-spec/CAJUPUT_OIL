// DASAR: alas dunia — tanah luas + bukit horizon. Dipakai SEKALI per lokasi, di bawah semua bangunan/potongan.
// Tanah sengaja luas (default 200 m) supaya kamera jauh pun tidak "keluar" dari tanah.
import { THREE, scene, lam, M, hill } from "../../kartun.js";

export const INFO = { jenis: "dasar", nama: "tanah", versi: 1 };

/** jenis: "rumput" | "tanah" | "pasir" | "sawah". bukit: true = bukit di cakrawala belakang (-z) */
export function tanah(ox = 0, oz = 0, opsi = {}) {
  const luas = Math.max(160, opsi.luas ?? 200);
  const warna = { tanah: "#c9a878", pasir: "#ecd9a6", sawah: "#7fb34a" }[opsi.jenis];
  const mat = warna ? lam("tanah_" + opsi.jenis, () => ({ color: warna })) : M.grass;
  const g = new THREE.Mesh(new THREE.PlaneGeometry(luas, luas), mat);
  g.rotation.x = -Math.PI / 2; g.position.set(ox, 0, oz); g.receiveShadow = true; scene.add(g);
  if (opsi.bukit !== false) for (const [x, z, sx, sy] of [[-35, -70, 40, 11], [28, -80, 50, 15], [0, -95, 60, 18]]) hill(ox + x, oz + z, sx, sy);
  return { pusat: [ox, oz], luas };
}
