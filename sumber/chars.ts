// Karakter 2D bergaris tinta. Manusia: bodyFront/bodySide dari claude-animated-shorts (MIT) + aksesori kita
// (caping, kacamata, peci, kerudung). Hewan & efek: gambar kita sendiri dengan Pen yang sama (garis tebal-tipis + bayangan lembut).
import { Pen, bodyFront, bodySide, INK, Outfit, Expr, mix, thickAngle } from "./lib/toon";

type P2 = [number, number];
const rad = (d: number) => (d * Math.PI) / 180;
const LIGHT = rad(-120), THICK = thickAngle(LIGHT);
export const ell = (cx: number, cy: number, rx: number, ry: number, n = 48, a0 = 0, a1 = 360): P2[] => {
  const o: P2[] = [];
  for (let i = 0; i < n; i++) { const a = rad(a0 + ((a1 - a0) * i) / n); o.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); }
  return o;
};
/** bentuk bergaya repo: isi + bayangan bulan sabit + garis tebal-tipis */
export const blob = (p: Pen, pts: P2[], base: string, R: number, ow = 10) => {
  p.shadedFill(pts, base, mix(base, "#6a5a8a", 0.28), LIGHT, R);
  p.inkRing(pts, ow, THICK);
};

// ---------------- pemeran manusia ----------------
// Tambah pemeran baru dengan pola yang sama: Outfit (warna) + aksesori.
export type Who = "petani" | "ilmuwan" | "ibu" | "anak" | "bapak" | "guru";
export const CAST: Record<Who, { o: Outfit; acc: ("caping" | "kacamata" | "peci" | "kerudung")[]; seed: number }> = {
  petani: { o: { jacket: "#e8782c", pants: "#5b3b6e", boots: "#6b4a2e", skin: "#f2c39a", moustache: "#2c1d16" }, acc: ["caping"], seed: 3 },
  ilmuwan: { o: { jacket: "#f2f1ec", pants: "#39405a", boots: "#2f2620", skin: "#f5d3b0", hat: "hair", hair: "#1c1b22" }, acc: ["kacamata"], seed: 8 },
  ibu: { o: { jacket: "#3f9a7a", pants: "#7a3b5a", boots: "#5a3b2a", skin: "#efc59d", dress: "#3f9a7a" }, acc: ["kerudung"], seed: 5 },
  anak: { o: { jacket: "#e2453c", pants: "#2f5f9a", boots: "#f4f1ea", skin: "#f2c39a", hat: "hair", hair: "#20181a", build: "kid" }, acc: [], seed: 11 },
  bapak: { o: { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#3a2a20", skin: "#d9a477", moustache: "#2a201a" }, acc: ["peci"], seed: 4 },
  guru: { o: { jacket: "#8c3b4a", pants: "#3b3f52", boots: "#2a201a", skin: "#f5d3b0", hat: "hair", hair: "#3a2a20" }, acc: ["kacamata"], seed: 9 },
};

/** ukur puncak kepala (y kanvas 600x1000) supaya aksesori pas di kepala, apa pun proporsinya */
const crownCache = new Map<string, number>();
function crownY(key: string, draw: (p: Pen) => void) {
  let y = crownCache.get(key);
  if (y !== undefined) return y;
  const c = document.createElement("canvas"); c.width = 300; c.height = 500;
  const g = c.getContext("2d")!; g.scale(0.5, 0.5); draw(new Pen(g));
  const d = g.getImageData(0, 0, 300, 500).data; y = 200;
  outer: for (let r = 0; r < 500; r++) for (let x = 90; x < 210; x++) if (d[(r * 300 + x) * 4 + 3] > 200) { y = r * 2; break outer; }
  crownCache.set(key, y); return y;
}

function caping(p: Pen, crown: number) {
  const cx = 300, brimY = crown + 72, apexY = crown - 95, hw = 212;
  const cone: P2[] = [[cx, apexY], [cx + hw, brimY], ...ell(cx, brimY, hw, 26, 24, 0, 180).slice(1), [cx - hw, brimY]];
  p.poly(cone, "#e2b765", 0);
  p.clip(cone, () => {
    for (let i = -10; i <= 10; i++) p.stroke([[cx, apexY], [cx + i * 24, brimY + 30]], 3, "#b98a3e");
    for (let k = 1; k <= 5; k++) { const y = apexY + ((brimY - apexY) * k) / 5.4; p.stroke([[cx - hw, y + 8], [cx + hw, y + 8]], 2.4, "#c99a4c"); }
    p.g.fillStyle = "rgba(90,50,20,0.22)"; p.g.beginPath(); p.g.moveTo(cx, apexY); p.g.lineTo(cx + hw, brimY + 30); p.g.lineTo(cx + 40, brimY + 30); p.g.closePath(); p.g.fill();
  });
  p.inkRing(cone, 11, THICK, 0.35);
}
function peci(p: Pen, crown: number) {
  const top = crown - 8, pts: P2[] = [[205, top + 62], [215, top], [385, top], [395, top + 62]];
  p.poly(pts, "#1d1d24", 10); p.stroke([[222, top + 14], [378, top + 14]], 4, "#3a3a46");
}
function kerudung(p: Pen, crown: number) {
  const cy = crown + 112;
  const hood: P2[] = [...ell(300, cy - 6, 140, 128, 40, 180, 360), [440, cy + 40], [470, cy + 150], [130, cy + 150], [160, cy + 40]];
  p.g.save(); p.g.globalCompositeOperation = "destination-over"; p.poly(hood, "#e9d8f2", 0); p.g.restore();
  p.inkRing([...ell(300, cy - 6, 140, 128, 40, 180, 360), [440, cy + 40], [470, cy + 150], [130, cy + 150], [160, cy + 40]], 9, THICK, 0.35);
}
function kacamata(p: Pen, crown: number, side: boolean) {
  const y = crown + 120;
  if (side) { p.ell(352, y, 28, 24, "rgba(220,240,255,0.25)", 7); p.stroke([[325, y - 2], [270, y - 6]], 6); return; }
  for (const x of [255, 345]) p.ell(x, y, 30, 26, "rgba(220,240,255,0.25)", 7);
  p.stroke([[285, y - 2], [315, y - 2]], 6);
}

export type HumanOpts = { expr: Expr; blink?: number; look?: number; wave?: number; phase?: number; walking?: boolean; side?: boolean; headTilt?: number };
export function drawHuman(p: Pen, who: Who, o: HumanOpts) {
  const c = CAST[who];
  const body = (q: Pen) => o.side
    ? bodySide(q, c.o, { mode: o.walking ? "march" : "stand", phase: o.phase ?? 0, stride: 0.55, stomp: 0.6, expr: o.expr, blink: o.blink ?? 0, seed: c.seed })
    : bodyFront(q, c.o, { mode: o.walking ? "stroll" : "stand", phase: o.phase ?? 0, expr: o.expr, blink: o.blink ?? 0, look: o.look ?? 0, wave: o.wave, headTilt: o.headTilt ?? 0, seed: c.seed });
  const crown = crownY(`${who}|${o.side ? "s" : "f"}`, (q) => body(q));
  if (c.acc.includes("kerudung")) { body(p); p.rot = null; kerudung(p, crown); return; }
  body(p); p.rot = null;
  if (c.acc.includes("caping")) caping(p, crown);
  if (c.acc.includes("peci")) peci(p, crown);
  if (c.acc.includes("kacamata")) kacamata(p, crown, !!o.side);
}

// ---------------- ayam (kanvas 600x600, kaki di y=585, menghadap kiri) ----------------
export type RoosterOpts = { crow?: number; blink?: number; big?: boolean; clock?: number; clockT?: number; flap?: number; peck?: number; walk?: number; hen?: boolean };
export function drawRooster(p: Pen, o: RoosterOpts) {
  const g = p.g, k = o.big ? 1 : 0.9, crow = o.crow ?? 0, hen = !!o.hen;
  g.save(); g.translate(300, 585); g.scale(k, k); g.translate(-300, -585);
  // kaki (jalan: bergantian angkat)
  const wk = o.walk;
  for (const [i, x] of [[0, 270], [1, 330]] as [number, number][]) {
    const lift = wk === undefined ? 0 : Math.max(0, Math.sin((wk + i * 0.5) * Math.PI * 2)) * 34;
    const ky = 568 - lift, kx = x - 6 - (wk === undefined ? 0 : Math.cos((wk + i * 0.5) * Math.PI * 2) * 14);
    p.line([[x, 470], [kx, ky]], "#f2b632", 13);
    p.line([[kx, ky], [kx - 42, ky + 10]], "#f2b632", 10); p.line([[kx, ky], [kx + 28, ky + 10]], "#f2b632", 10);
  }
  // ekor
  if (!hen) {
    const tails: [string, number, number][] = [["#1f5a46", 0, 1], ["#2b2d52", 18, 0.92], ["#1f5a46", 36, 0.85], ["#3a2a5e", 54, 0.75]];
    for (const [c, a, s] of tails) {
      const pts: P2[] = [];
      for (let i = 0; i <= 16; i++) { const t = i / 16, ang = rad(-110 + a + 150 * t); pts.push([400 + Math.cos(ang) * 150 * s, 330 + Math.sin(ang) * 175 * s - 40 * Math.sin(Math.PI * t)]); }
      for (let i = 16; i >= 0; i--) { const t = i / 16, ang = rad(-110 + a + 150 * t); pts.push([400 + Math.cos(ang) * 95 * s, 330 + Math.sin(ang) * 120 * s - 20 * Math.sin(Math.PI * t)]); }
      p.shadedFill(pts, c, mix(c, INK, 0.35), LIGHT, 120); p.inkRing(pts, 8, THICK, 0.4);
    }
  } else {
    const t: P2[] = [[400, 330], [470, 250], [500, 300], [470, 380]]; blob(p, t, "#b8743a", 60, 9);
  }
  // badan
  const bodyC = hen ? "#c98a4a" : "#fffaf0";
  blob(p, ell(300, 380, 155, 112, 64), bodyC, 150, 12);
  // sayap + sisik bulu
  p.rot = [(o.flap ?? 0) * -0.5, 330, 340];
  const wingC = hen ? "#a86a36" : "#f1e6d2";
  blob(p, ell(335, 385, 95, 58, 40), wingC, 90, 9);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) p.arc(300 + i * 26 + r * 13, 375 + r * 22, 15, 11, 10, 170, 4, mix(wingC, INK, 0.3));
  p.rot = null;
  // kepala & leher berputar saat mematuk
  const pk = o.peck ?? 0;
  p.rot = [-pk * 0.9, 260, 330, -pk * 20, pk * 70];
  if (!hen) { const neck: P2[] = [[185, 230], [250, 205], [285, 300], [260, 360], [200, 350], [165, 300]]; blob(p, neck, "#ec8a2a", 70, 10);
    for (let i = 0; i < 4; i++) p.stroke([[190 + i * 18, 300], [200 + i * 18, 345]], 5, "#c5641c"); }
  const hx = 210, hy = 200;
  blob(p, ell(hx, hy, 62, 58, 40), hen ? "#c98a4a" : "#fff3e2", 60, 10);
  const s = hen ? 0.55 : o.big ? 1.35 : 1;
  const comb: P2[] = [];
  for (let i = 0; i <= 30; i++) { const t = i / 30; comb.push([hx - 50 + 100 * t, hy - 45 - s * (22 + 26 * Math.abs(Math.sin(t * Math.PI * 2.5)))]); }
  comb.push([hx + 50, hy - 30], [hx - 50, hy - 30]);
  blob(p, comb.reverse(), "#e2352f", 40, 9);
  const open = 34 * crow;
  p.poly([[hx - 50, hy - 6], [hx - 112 - 10 * crow, hy + 2 - open * 0.6], [hx - 52, hy + 14]], "#f6b928", 8);
  p.poly([[hx - 50, hy + 16], [hx - 100, hy + 22 + open * 0.7], [hx - 48, hy + 30]], "#e5a21a", 8);
  if (crow > 0.15) p.poly([[hx - 52, hy + 12], [hx - 92, hy + 14 + open * 0.15], [hx - 52, hy + 22]], "#6a1e2a", 0);
  blob(p, ell(hx - 40, hy + 60, 17, 28, 24), "#e2352f", 20, 8);
  if ((o.blink ?? 0) > 0.5) p.stroke([[hx - 30, hy - 6], [hx - 6, hy - 6]], 7);
  else { p.ell(hx - 18, hy - 8, 15, 17, "#ffffff", 6); p.dot(hx - 22, hy - 6, 8); }
  if (crow > 0.3) p.stroke([[hx - 40, hy - 32], [hx - 2, hy - 24]], 7);
  p.rot = null;
  // jam biologis
  if ((o.clock ?? 0) > 0.01) {
    const a = o.clock!, cx = 300, cy = 395, r = 78 * (0.6 + 0.4 * a);
    g.save(); g.globalAlpha = Math.min(1, a * 1.4);
    p.ell(cx, cy, r + 14, r + 14, "#ffe9a8", 0); p.ell(cx, cy, r, r, "#ffffff", 10);
    for (let i = 0; i < 12; i++) { const an = (i / 12) * Math.PI * 2; p.stroke([[cx + Math.cos(an) * r * 0.78, cy + Math.sin(an) * r * 0.78], [cx + Math.cos(an) * r * 0.9, cy + Math.sin(an) * r * 0.9]], i % 3 ? 4 : 8); }
    const T = o.clockT ?? 0, hA = -Math.PI / 2 + T * 0.4, mA = -Math.PI / 2 + T * 4.5;
    p.stroke([[cx, cy], [cx + Math.cos(hA) * r * 0.45, cy + Math.sin(hA) * r * 0.45]], 11);
    p.stroke([[cx, cy], [cx + Math.cos(mA) * r * 0.7, cy + Math.sin(mA) * r * 0.7]], 7);
    p.dot(cx, cy, 9);
    g.restore();
  }
  g.restore();
}

// ---------------- efek komik (kanvas 600x600) ----------------
const comicText = (p: Pen, text: string, x: number, y: number, size: number, maxW: number, rot = 0, fill = "#ffd23a") => {
  const g = p.g; g.save(); g.translate(x, y); g.rotate(rot);
  g.font = `800 ${size}px 'Baloo 2', sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  const sc = Math.min(1, maxW / g.measureText(text).width); g.scale(sc, sc);
  g.lineWidth = size * 0.26; g.strokeStyle = INK; g.strokeText(text, 0, 0); g.fillStyle = fill; g.fillText(text, 0, 0); g.restore();
};
/** teks bunyi + gelombang suara. dir 1 = sumber menghadap kiri */
export function fxSound(p: Pen, t: number, text = "KUKURUYUK!", dir: 1 | -1 = 1) {
  for (let i = 0; i < 3; i++) {
    const r = 90 + i * 55 + ((t * 220) % 55), cx = dir === 1 ? 420 : 180, a0 = dir === 1 ? 145 : -35, a1 = dir === 1 ? 215 : 35;
    p.arc(cx, 400, r * 0.6, r * 0.8, a0, a1, 16, INK); p.arc(cx, 400, r * 0.6, r * 0.8, a0, a1, 8, "#fff3b0");
  }
  comicText(p, text, 300, 170, 92, 540, -0.1 * dir + Math.sin(t * 30) * 0.03);
}
export function fxText(p: Pen, t: number, text: string, fill = "#ffd23a") { comicText(p, text, 300, 300, 120, 560, Math.sin(t * 5) * 0.05, fill); }
export function fxQuestion(p: Pen, t: number, ch = "?") {
  const g = p.g, s = 0.8 + 0.2 * Math.min(1, t * 4);
  g.save(); g.translate(300, 330); g.scale(s, s); g.rotate(Math.sin(t * 6) * 0.08);
  g.font = "800 380px 'Baloo 2', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = 34; g.strokeStyle = INK; g.strokeText(ch, 0, 0); g.fillStyle = "#ffd23a"; g.fillText(ch, 0, 0); g.restore();
}
export function fxSun(p: Pen, t: number) {
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2 + t * 0.8; p.line([[300 + Math.cos(a) * 150, 300 + Math.sin(a) * 150], [300 + Math.cos(a) * 225, 300 + Math.sin(a) * 225]], "#ffcf3a", 26); }
  p.ell(300, 300, 125, 125, "#ffd84a", 14); p.arc(300, 312, 52, 38, 20, 160, 12); p.dot(258, 278, 12); p.dot(342, 278, 12);
}
export function fxMoon(p: Pen) {
  const g = p.g; p.ell(300, 300, 165, 165, "#fff1b8", 14);
  g.save(); g.globalCompositeOperation = "destination-out"; g.beginPath(); g.arc(385, 245, 140, 0, Math.PI * 2); g.fill(); g.restore();
  p.arc(385, 245, 140, 105, 215, 14); p.arc(210, 345, 30, 20, 20, 160, 10); p.stroke([[180, 300], [212, 300]], 10);
}
export function fxCrown(p: Pen) {
  p.poly([[130, 420], [160, 210], [235, 330], [300, 170], [365, 330], [440, 210], [470, 420]], "#ffcd2e", 16);
  for (const [x, y] of [[160, 210], [300, 170], [440, 210]] as P2[]) p.ell(x, y - 8, 26, 26, "#ff5a4a", 10);
  p.ell(300, 360, 30, 30, "#4ab3ff", 9);
}
export function fxHeart(p: Pen, t: number) {
  const s = 1 + 0.08 * Math.sin(t * 10), pts: P2[] = [];
  for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2; pts.push([300 + s * 16 * 11 * Math.sin(a) ** 3, 290 - s * 11 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))]); }
  blob(p, pts, "#ff5a6e", 170, 16);
}
export function fxIdea(p: Pen, t: number) {
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; p.line([[300 + Math.cos(a) * 170, 270 + Math.sin(a) * 170], [300 + Math.cos(a) * (215 + 10 * Math.sin(t * 8)), 270 + Math.sin(a) * (215 + 10 * Math.sin(t * 8))]], "#ffe066", 18); }
  blob(p, ell(300, 260, 120, 125, 48), "#fff27a", 120, 14); p.poly([[245, 370], [355, 370], [340, 440], [260, 440]], "#9aa4b4", 12);
}
export function fxClockWall(p: Pen, T: number) {
  const cx = 300, cy = 300, r = 230;
  p.ell(cx, cy, r + 24, r + 24, "#7a4a2a", 14); p.ell(cx, cy, r, r, "#fffaf0", 10);
  for (let i = 0; i < 12; i++) { const an = (i / 12) * Math.PI * 2; p.stroke([[cx + Math.cos(an) * r * 0.8, cy + Math.sin(an) * r * 0.8], [cx + Math.cos(an) * r * 0.93, cy + Math.sin(an) * r * 0.93]], i % 3 ? 7 : 14); }
  const min = 50 + T, hA = -Math.PI / 2 + ((4 + min / 60) / 12) * Math.PI * 2, mA = -Math.PI / 2 + (min / 60) * Math.PI * 2;
  p.stroke([[cx, cy], [cx + Math.cos(hA) * r * 0.5, cy + Math.sin(hA) * r * 0.5]], 22);
  p.stroke([[cx, cy], [cx + Math.cos(mA) * r * 0.78, cy + Math.sin(mA) * r * 0.78]], 13);
  p.dot(cx, cy, 16);
}
export { INK, mix };
