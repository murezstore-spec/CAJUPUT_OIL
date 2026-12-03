// LOKASI: rumah Indonesia sederhana (tampak luar) — dinding, atap genteng pelana, teras bertiang,
// pintu, 2 jendela berdaun, pagar + pintu pagar, halaman, jalan setapak, pot bunga, pohon.
// Depan rumah menghadap +z. Titik asal (ox, oz) = tengah halaman depan. Rumah di belakang, pagar di depan.
import { THREE, scene, lam, add, box, cyl, ball, plane, glowBulb, tree, hill, M } from "../../kartun.js";

export const INFO = { jenis: "lokasi", nama: "rumah", versi: 1 };

/**
 * opsi:
 *  dinding  warna dinding (default krem)        atap  warna genteng (default terakota)
 *  kusen    warna pintu/jendela/pagar           pagar true/false (default true)
 *  pohon    true/false (default true)           lampu true/false lampu teras menyala (default false)
 */
export function rumah(ox = 0, oz = 0, opsi = {}) {
  const warnaDinding = opsi.dinding ?? "#f1e2c4";
  const warnaAtap = opsi.atap ?? "#c4562f";
  const warnaKusen = opsi.kusen ?? "#3f7f6a";
  const pakaiPagar = opsi.pagar !== false, pakaiPohon = opsi.pohon !== false;

  const mDinding = lam("rumahDinding_" + warnaDinding, () => ({ color: warnaDinding }));
  const mAtap = lam("rumahAtap_" + warnaAtap, () => ({ color: warnaAtap }));
  const mAtapGelap = lam("rumahAtapG_" + warnaAtap, () => ({ color: new THREE.Color(warnaAtap).multiplyScalar(0.78).getStyle() }));
  const mKusen = lam("rumahKusen_" + warnaKusen, () => ({ color: warnaKusen }));
  const mKeramik = lam("rumahKeramik", () => ({ color: "#d9c3a0" }));
  const mPondasi = lam("rumahPondasi", () => ({ color: "#9a8f86" }));
  const mKaca = lam("rumahKaca", () => ({ color: "#a9d4ea" }));
  const mPaving = lam("rumahPaving", () => ({ color: "#c9b48e" }));
  const mHalaman = lam("rumahHalaman", () => ({ color: "#cfae7e" }));
  const mPot = lam("rumahPot", () => ({ color: "#b8653a" }));
  const mDaun = lam("rumahDaunPot", () => ({ color: "#4f9a3a" }));
  const mBunga = [lam("rumahBungaM", () => ({ color: "#e2453c" })), lam("rumahBungaK", () => ({ color: "#f2c230" })), lam("rumahBungaP", () => ({ color: "#e87ab0" }))];

  // ---- tanah ----
  const rumput = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), M.grass);
  rumput.rotation.x = -Math.PI / 2; rumput.position.set(ox, 0, oz); rumput.receiveShadow = true; scene.add(rumput);
  plane(13, 9, mHalaman, ox, 0.01, oz - 1);

  // ---- badan rumah ----
  const W = 7.2, D = 5.6, H = 3.0, FZ = oz - 3.4, CZ = FZ - D / 2; // FZ = muka depan dinding
  box(W + 0.2, 0.3, D + 0.2, mPondasi, ox, 0.15, CZ);
  box(W, H, D, mDinding, ox, 0.3 + H / 2, CZ);
  const top = 0.3 + H;

  // ---- atap pelana (bubungan sejajar sumbu x) ----
  const naik = 1.9, separuh = D / 2 + 0.7, miring = Math.hypot(separuh, naik);
  for (const s of [-1, 1]) {
    const r = new THREE.Mesh(new THREE.BoxGeometry(W + 1.0, 0.16, miring), s > 0 ? mAtap : mAtapGelap);
    add(r, ox, top + naik / 2 - 0.08, CZ + (s * separuh) / 2);
    r.rotation.x = s * Math.atan2(naik, separuh);
    // garis genteng (u = 0 di tepi bawah, 1 di bubungan)
    for (let i = 1; i < 5; i++) {
      const u = i / 5;
      const g = new THREE.Mesh(new THREE.BoxGeometry(W + 1.0, 0.07, 0.09), mAtapGelap);
      add(g, ox, top + naik * u + 0.04, CZ + s * separuh * (1 - u));
      g.rotation.x = s * Math.atan2(naik, separuh);
    }
  }
  box(W + 1.1, 0.18, 0.22, mAtapGelap, ox, top + naik + 0.02, CZ); // bubungan
  const segitiga = new THREE.Shape([new THREE.Vector2(-D / 2, 0), new THREE.Vector2(D / 2, 0), new THREE.Vector2(0, naik - 0.05)]);
  for (const s of [-1, 1]) {
    const gm = new THREE.Mesh(new THREE.ShapeGeometry(segitiga), mDinding);
    add(gm, ox + (s * W) / 2 + s * 0.01, top, CZ, (s * Math.PI) / 2);
  }

  // ---- teras ----
  const TD = 2.6, TZ = FZ + TD / 2, TY = 0.3;
  box(W + 0.4, TY, TD, mKeramik, ox, TY / 2, TZ);
  box(1.6, 0.15, 0.5, mKeramik, ox - 1.6, 0.075, FZ + TD + 0.25);          // anak tangga
  box(W + 0.6, 0.14, TD + 0.5, mAtap, ox, top - 0.2, TZ + 0.1);           // atap teras datar
  box(W + 0.6, 0.3, 0.12, mKusen, ox, top - 0.4, FZ + TD + 0.32);          // lisplang depan
  for (const x of [-W / 2 + 0.1, W / 2 - 0.1]) box(0.22, top - 0.2 - TY, 0.22, mKusen, ox + x, TY + (top - 0.2 - TY) / 2, FZ + TD + 0.1); // tiang

  // ---- pintu ----
  const PX = ox - 1.6;
  box(1.25, 2.3, 0.08, mKusen, PX, TY + 1.15, FZ + 0.04);
  box(1.0, 2.1, 0.06, lam("rumahDaunPintu", () => ({ color: "#8a5a34" })), PX, TY + 1.05, FZ + 0.1);
  ball(0.06, mPondasi, PX + 0.35, TY + 1.0, FZ + 0.16);

  // ---- jendela (kaca + kusen + daun jendela terbuka) ----
  for (const jx of [ox + 0.6, ox + 2.5]) {
    box(1.25, 1.35, 0.08, mKusen, jx, TY + 1.55, FZ + 0.04);
    box(1.0, 1.1, 0.06, mKaca, jx, TY + 1.55, FZ + 0.08);
    box(0.06, 1.1, 0.07, mKusen, jx, TY + 1.55, FZ + 0.1);
    box(1.0, 0.06, 0.07, mKusen, jx, TY + 1.55, FZ + 0.1);
    for (const s of [-1, 1]) box(0.5, 1.15, 0.06, mKusen, jx + s * 0.9, TY + 1.55, FZ + 0.12);
  }
  // roster ventilasi di atas pintu & jendela
  for (const vx of [PX, ox + 0.6, ox + 2.5]) for (let i = -1; i <= 1; i++) box(0.22, 0.14, 0.06, mPondasi, vx + i * 0.3, TY + 2.55, FZ + 0.05);

  // ---- lampu teras ----
  cyl(0.06, 0.35, mPondasi, ox - 0.4, top - 0.45, FZ + 1.2);
  const lampu = glowBulb(0.14, ox - 0.4, top - 0.7, FZ + 1.2, new THREE.Color(3, 2.4, 1.4));
  const nyalakan = (on) => lampu.color.set(on ? new THREE.Color(3, 2.4, 1.4) : new THREE.Color(0.75, 0.72, 0.65));
  nyalakan(!!opsi.lampu);

  // ---- pot bunga di tepi teras ----
  for (const x of [-W / 2 + 0.6, W / 2 - 0.6]) {
    cyl(0.28, 0.45, mPot, ox + x, TY + 0.225, FZ + TD - 0.3, 12);
    ball(0.32, mDaun, ox + x, TY + 0.7, FZ + TD - 0.3);
    ball(0.1, mBunga[Math.abs(Math.round(x * 3)) % 3], ox + x + 0.12, TY + 0.95, FZ + TD - 0.15);
  }

  // ---- jalan setapak dari pagar ke teras ----
  const PZ = oz + 3.8; // garis pagar
  for (let z = FZ + TD + 0.7, i = 0; z < PZ; z += 0.75, i++) box(1.1, 0.05, 0.6, mPaving, ox - 1.6 + (i % 2 ? 0.08 : -0.08), 0.025, z);

  // ---- pagar + pintu pagar (celah di x = ox-1.6) ----
  if (pakaiPagar) {
    const kiri = ox - 7, kanan = ox + 7, gate0 = ox - 2.6, gate1 = ox - 0.6;
    for (let x = kiri; x <= kanan + 0.01; x += 1.0) {
      if (x > gate0 + 0.05 && x < gate1 - 0.05) continue;
      box(0.12, 1.1, 0.12, mKusen, x, 0.55, PZ);
    }
    for (const y of [0.4, 0.9]) {
      box(gate0 - kiri, 0.08, 0.07, mKusen, (kiri + gate0) / 2, y, PZ);
      box(kanan - gate1, 0.08, 0.07, mKusen, (kanan + gate1) / 2, y, PZ);
    }
    // daun pintu pagar sedikit terbuka
    const daun = new THREE.Group();
    const k = (w, h, d, x, y) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mKusen); o.position.set(x, y, 0); daun.add(o); };
    k(0.95, 0.08, 0.06, 0.475, 0.35); k(0.95, 0.08, 0.06, 0.475, 0.95);
    for (let i = 0; i <= 4; i++) k(0.07, 0.85, 0.06, 0.05 + i * 0.22, 0.65);
    add(daun, gate0, 0, PZ, -0.6);
    for (const x of [gate0, gate1]) box(0.2, 1.3, 0.2, mPondasi, x, 0.65, PZ);
  }

  // ---- pohon, semak, bukit ----
  if (pakaiPohon) { tree(ox + 6.2, oz - 4.5, 1.3); tree(ox - 6.8, oz - 7.5, 1.15); }
  for (const [x, z, r] of [[-4.6, 3.2, 0.45], [4.2, 3.2, 0.5], [5.6, 3.1, 0.4]]) ball(r, M.leaf2, ox + x, r * 0.8, oz + z);
  for (const [x, z, sx, sy] of [[-30, -60, 40, 11], [25, -70, 50, 15], [0, -85, 60, 18]]) hill(ox + x, oz + z, sx, sy);

  return {
    /** berdiri tepat di depan pintu (di lantai teras, pakai y = teras[1]) */
    pintu: [PX, FZ + 0.7],
    /** tengah teras [x, y lantai, z] */
    teras: [ox + 0.2, TY, FZ + 1.3],
    /** tengah halaman depan */
    halaman: [ox, oz + 1.2],
    /** pintu pagar (di luar pagar) */
    pintuPagar: [ox - 1.6, PZ + 0.8],
    /** z garis pagar dan sudut kamera yang enak */
    pagarZ: PZ,
    kamera: {
      /** dari luar pagar, lurus ke pintu (cocok 9:16) */
      depan: { pos: [PX + 0.8, 2.0, oz + 12], lihat: [PX + 0.2, 1.5, FZ] },
      /** serong 3/4, rumah terlihat utuh dengan atap & sisi */
      serong: { pos: [ox + 11, 4.2, oz + 13], lihat: [ox, 2.0, CZ + 1] },
      /** dekat teras, untuk tokoh yang berdiri di teras */
      teras: { pos: [ox + 1.4, 1.6, FZ + 5.6], lihat: [ox - 0.2, 1.3, FZ + 1.2] },
    },
    /** nyalakan/matikan lampu teras: lampu(true) */
    lampu: nyalakan,
  };
}
