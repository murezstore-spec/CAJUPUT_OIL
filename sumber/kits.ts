// Set lokasi siap pakai. Tiap set dibangun di titik asal (ox, oz) masing-masing supaya tidak bertabrakan.
// Tambah set baru dengan pola yang sama: material lam(...) + box/cyl/ball/plane dari engine.
import * as THREE from "three";
import { scene, lam, box, cyl, ball, plane, add, glowBulb, flatCard } from "./engine";
import { twoTone } from "./lib/shade";
import { planksHD, roofHD, grassHD, stoneHD, facadeHD, rep, ctex } from "./lib/paint";

const dirt = ctex("dirtYard", 1024, 1024, (g, r) => {
  g.fillStyle = "#c9a878"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 2600; i++) { const v = r(); g.fillStyle = v < 0.5 ? "rgba(150,110,70,0.25)" : "rgba(235,210,170,0.3)"; g.beginPath(); g.ellipse(r() * 1024, r() * 1024, 2 + r() * 9, 1.5 + r() * 5, r() * 3, 0, 7); g.fill(); }
});
const tiles = ctex("labTiles", 512, 512, (g) => {
  g.fillStyle = "#d9dcd2"; g.fillRect(0, 0, 512, 512); g.strokeStyle = "rgba(60,60,70,0.55)"; g.lineWidth = 5;
  for (let i = 0; i <= 512; i += 128) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke(); }
});
export const M = {
  grass: lam("grass", () => ({ map: rep(grassHD(), 40, 40) })),
  dirt: lam("dirt", () => ({ map: rep(dirt, 4, 3) })),
  wood: lam("wood", () => ({ map: rep(planksHD(), 1, 1), color: "#d8b892" })),
  floor: lam("floor", () => ({ map: rep(planksHD(), 3, 3), color: "#c89a6a" })),
  post: lam("post", () => ({ color: "#8a5a34" })),
  roof: lam("roof", () => ({ map: rep(roofHD("#c4562f"), 3, 2) })),
  wall: lam("wall", () => ({ color: "#efe3c8" })),
  wallIn: lam("wallIn", () => ({ color: "#f0d9b0" })),
  trunk: lam("trunk", () => ({ color: "#7a5236" })),
  leaf: lam("leaf", () => ({ color: "#4f9a3a" })),
  leaf2: lam("leaf2", () => ({ color: "#6bb444" })),
  hill: lam("hill", () => ({ color: "#5f9a4c" })),
  tile: lam("tile", () => ({ map: rep(tiles, 6, 6) })),
  labWall: lam("labWall", () => ({ color: "#a9cdb9" })),
  table: lam("table", () => ({ color: "#9a6b45" })),
  metal: lam("metal", () => ({ color: "#5d6470" })),
  stone: lam("stone", () => ({ map: rep(stoneHD(), 2, 1) })),
  cloth: lam("cloth", () => ({ color: "#d9534f" })),
  glass: lam("glass", () => ({ color: "#bfe3f2" })),
};

export const tree = (x: number, z: number, s = 1) => {
  box(0.35 * s, 2.6 * s, 0.35 * s, M.trunk, x, 1.3 * s, z);
  for (const [dx, dy, r, m] of [[0, 3.1, 1.5, M.leaf], [0.7, 2.6, 1.0, M.leaf2], [-0.7, 2.7, 1.1, M.leaf2]] as [number, number, number, THREE.Material][]) ball(r * s, m, x + dx * s, dy * s, z);
};
export const hill = (x: number, z: number, sx: number, sy: number) => { const h = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), M.hill); h.scale.set(sx, sy, 14); h.position.set(x, -2, z); h.receiveShadow = true; scene.add(h); };

/** rumah kampung: dinding, fasad depan (pintu & jendela), atap pelana genteng. Depan menghadap +z. */
export function house(x: number, z: number, w = 6, d = 4.4, h = 2.9, wall = "#efe3c8", shutter = "#3f7f6a") {
  box(w, h, d, M.wall, x, h / 2, z);
  const fm = twoTone(new THREE.MeshLambertMaterial({ map: facadeHD(`rumah_${x}_${z}`, w, h, { wall, shutter, door: true }) }));
  const fac = new THREE.Mesh(new THREE.PlaneGeometry(w, h), fm); fac.position.set(x, h / 2, z + d / 2 + 0.01); fac.receiveShadow = true; scene.add(fac);
  const rise = 1.6, half = d / 2 + 0.45, slope = Math.hypot(half, rise);
  for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.BoxGeometry(w + 0.8, 0.12, slope), M.roof); r.position.set(x, h + rise / 2, z + (s * half) / 2); r.rotation.x = s * Math.atan2(rise, half); r.castShadow = r.receiveShadow = true; scene.add(r); }
  const gab = new THREE.Shape([new THREE.Vector2(-d / 2, 0), new THREE.Vector2(d / 2, 0), new THREE.Vector2(0, rise)]);
  for (const s of [-1, 1]) { const gm = new THREE.Mesh(new THREE.ShapeGeometry(gab), M.wall); gm.position.set(x + (s * w) / 2, h, z); gm.rotation.y = Math.PI / 2; gm.castShadow = true; scene.add(gm); }
}

/** KAMPUNG di (ox, oz): halaman tanah, rumah (pintu di x=ox-1.5, z=oz-5.3), kandang ayam, pagar (rel atas y=1.06, z=oz-2.4),
 *  pohon & bukit di depan dan belakang. Kamera dari +z melihat rumah; dari -z (di balik pagar) melihat padang & langit. */
export function kampung(ox = 0, oz = 0) {
  const g = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), M.grass); g.rotation.x = -Math.PI / 2; g.position.set(ox, 0, oz); g.receiveShadow = true; scene.add(g);
  plane(16, 11, M.dirt, ox, 0.01, oz - 2.5);
  house(ox - 1.5, oz - 7.5);
  const cx = ox + 4.6, cz = oz - 4.6;
  box(2.2, 1.3, 1.7, M.wood, cx, 0.95, cz);
  for (const [x, z] of [[-1, -0.75], [1, -0.75], [-1, 0.75], [1, 0.75]]) box(0.12, 0.6, 0.12, M.post, cx + x, 0.3, cz + z);
  box(2.7, 0.1, 2.2, M.roof, cx, 1.78, cz).rotation.x = 0.18;
  box(0.5, 0.6, 0.04, M.post, cx - 0.4, 0.95, cz + 0.87);
  const FZ = oz - 2.4;
  for (let x = -6; x <= 6.01; x += 1.2) box(0.14, 1.2, 0.14, M.post, ox + x, 0.6, FZ);
  for (const y of [0.55, 1.0]) box(12.2, 0.1, 0.08, M.post, ox, y, FZ);
  for (const [x, z, s] of [[-7.5, -6, 1.1], [8, -9, 1.3], [-11, -14, 1.5], [11.5, -16, 1.4], [3, -16, 1.2], [-9, 9, 1.2], [10, 12, 1.4], [-14, 18, 1.5]]) tree(ox + x, oz + z, s);
  for (const [x, z, sx, sy] of [[-30, -70, 40, 12], [25, -80, 50, 16], [0, -95, 60, 20], [-35, 75, 45, 13], [30, 85, 55, 15]]) hill(ox + x, oz + z, sx, sy);
  return { door: [ox - 1.5, oz - 5.3] as [number, number], fenceZ: FZ, rail: 1.06, coop: [cx, cz] as [number, number] };
}

/** LAB di (ox, oz): lantai keramik, 3 dinding, meja + kandang kawat (alas y=0.86, di ox+0.6, oz-1.6), lampu gantung redup,
 *  jam dinding (gunakan .clock untuk menggambar). */
export function lab(ox = 80, oz = 0) {
  plane(9, 9, M.tile, ox, 0.02, oz);
  box(9, 4, 0.2, M.labWall, ox, 2, oz - 3.2); box(0.2, 4, 9, M.labWall, ox - 4.5, 2, oz); box(0.2, 4, 9, M.labWall, ox + 4.5, 2, oz); box(9, 0.2, 9, M.labWall, ox, 4.05, oz);
  box(2.2, 0.08, 1.0, M.table, ox + 0.4, 0.82, oz - 1.6);
  for (const [x, z] of [[-1, -0.4], [1, -0.4], [-1, 0.4], [1, 0.4]]) box(0.08, 0.8, 0.08, M.table, ox + 0.4 + x, 0.4, oz - 1.6 + z);
  const cx = ox + 0.6, cz = oz - 1.6, cw = 1.0, ch = 0.95, cd = 0.75, y0 = 0.86;
  for (let i = 0; i <= 8; i++) { const x = cx - cw / 2 + (i * cw) / 8; box(0.025, ch, 0.025, M.metal, x, y0 + ch / 2, cz + cd / 2); box(0.025, ch, 0.025, M.metal, x, y0 + ch / 2, cz - cd / 2); }
  for (const y of [y0 + 0.02, y0 + ch]) { box(cw, 0.04, 0.04, M.metal, cx, y, cz + cd / 2); box(cw, 0.04, 0.04, M.metal, cx, y, cz - cd / 2); box(0.04, 0.04, cd, M.metal, cx - cw / 2, y, cz); box(0.04, 0.04, cd, M.metal, cx + cw / 2, y, cz); }
  box(cw, 0.03, cd, M.metal, cx, y0 + ch, cz);
  box(0.02, 1.2, 0.02, M.metal, ox + 0.6, 3.45, oz - 1.2);
  add(new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.3, 24, 1, true), M.metal), ox + 0.6, 2.75, oz - 1.2);
  const bulb = glowBulb(0.11, ox + 0.6, 2.62, oz - 1.2);
  const clock = flatCard(0.75);
  return { cage: [cx, y0 + 0.02, cz] as [number, number, number], bulb, clock, clockAt: [ox + 2.2, 2.4, oz - 3.08] as [number, number, number] };
}

/** RUANG TAMU di (ox, oz): lantai kayu, dinding krem, jendela, meja + 2 kursi, lampu. Kamera dari +z. */
export function ruang(ox = 160, oz = 0) {
  plane(9, 9, M.floor, ox, 0.02, oz);
  box(9, 3.4, 0.2, M.wallIn, ox, 1.7, oz - 3.2); box(0.2, 3.4, 9, M.wallIn, ox - 4.5, 1.7, oz); box(0.2, 3.4, 9, M.wallIn, ox + 4.5, 1.7, oz);
  box(1.6, 1.1, 0.06, M.glass, ox + 1.8, 1.8, oz - 3.08); box(1.75, 0.08, 0.1, M.post, ox + 1.8, 1.22, oz - 3.05); box(0.06, 1.1, 0.08, M.post, ox + 1.8, 1.8, oz - 3.05);
  box(1.6, 0.07, 0.9, M.table, ox, 0.75, oz - 1.4); for (const [x, z] of [[-0.7, -0.35], [0.7, -0.35], [-0.7, 0.35], [0.7, 0.35]]) box(0.07, 0.72, 0.07, M.table, ox + x, 0.36, oz - 1.4 + z);
  box(1.5, 0.02, 0.85, M.cloth, ox, 0.79, oz - 1.4);
  for (const sx of [-1.2, 1.2]) { box(0.5, 0.06, 0.5, M.post, ox + sx, 0.45, oz - 1.4); box(0.5, 0.6, 0.06, M.post, ox + sx, 0.75, oz - 1.4 - 0.22 * Math.sign(-1)); }
  const bulb = glowBulb(0.1, ox, 2.9, oz - 1.4, new THREE.Color(2.6, 2.3, 1.7));
  return { table: [ox, 0.82, oz - 1.4] as [number, number, number], bulb };
}
