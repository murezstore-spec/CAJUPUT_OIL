// Mesin umum kartun 2D-di-dunia-3D. Tidak perlu diubah per video: cerita ada di story.ts.
// Pasca-proses (InkPass, LensBlur, Grade), shading dua-nada & kartu karakter dari claude-animated-shorts (MIT).
import * as THREE from "three";
import { EffectComposer, RenderPass, EffectPass, BloomEffect, ToneMappingEffect, ToneMappingMode, BlendFunction } from "postprocessing";
import { InkPass, NOINK } from "./lib/ink";
import { LensBlur } from "./lib/lensblur";
import { GradeEffect, GRADES, gradeFor } from "./lib/grade";
import { TONE, CHAR, twoTone, untone } from "./lib/shade";
import { LIGHTS, LightPreset } from "./lib/lights";
import { cardShade, CARD_K, blobMaterial } from "./lib/cardshade";
import { Pen, Expr, fxContact } from "./lib/toon";
import { ctex } from "./lib/paint";
import { W, H } from "./config";
import { drawHuman, drawRooster, Who, RoosterOpts } from "./chars";

export { W, H, NOINK };
export const PORTRAIT = H > W;

// ---------------- renderer + post ----------------
const renderer = new THREE.WebGLRenderer({ antialias: false, stencil: false, preserveDrawingBuffer: true, powerPreference: "high-performance" });
renderer.setPixelRatio(1); renderer.setSize(W, H);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NoToneMapping;
{ const st = document.getElementById("stage")!, cap = document.getElementById("cap")!;
  st.style.width = W + "px"; st.style.height = H + "px"; st.prepend(renderer.domElement);
  cap.style.top = Math.round(H * (H > W ? 0.69 : 0.76)) + "px"; cap.style.fontSize = (H > W ? 60 : 46) + "px"; }

export const scene = new THREE.Scene();
export const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 1500);
cam.layers.enable(NOINK);
const composer = new EffectComposer(renderer, { multisampling: 4, frameBufferType: THREE.HalfFloatType });
const lens = new LensBlur({ maxCoC: 24, nearScale: 1.2 });
const grade = new GradeEffect(GRADES.day, 1);
composer.addPass(new RenderPass(scene, cam));
composer.addPass(new InkPass(scene, cam));
composer.addPass(new EffectPass(cam, lens.pre));
composer.addPass(new EffectPass(cam, lens.main));
composer.addPass(new EffectPass(cam,
  new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.6, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 }),
  new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grade));

// ---------------- suasana (mood) ----------------
type C3 = [number, number, number];
export type Mood = { L: LightPreset; sky: string[]; skyE: number[]; grade: "day" | "golden"; sat: number; stars?: boolean };
export const MOODS: Record<"siang" | "fajar" | "senja" | "malam" | "ruangan" | "ruanganRedup", Mood> = {
  siang: { L: LIGHTS.day, sky: ["#b8d0ec", "#9cbfea", "#6a9fe0", "#4f8cdb", "#3373cc"], skyE: [0, 3, 8, 16, 40], grade: "day", sat: 1.08 },
  fajar: { L: { ...LIGHTS.golden, az: 20, el: 9, fogNear: 30, fogFar: 260 }, sky: ["#ffc47c", "#f7ae78", "#e8967c", "#c4848e", "#7a6a96"], skyE: [0, 4, 10, 20, 40], grade: "golden", sat: 1.1 },
  senja: { L: { ...LIGHTS.golden, az: 160, el: 6, fogNear: 30, fogFar: 260 }, sky: ["#ffb070", "#f08a6a", "#c86a7a", "#8a5a86", "#3e3a6a"], skyE: [0, 4, 10, 20, 40], grade: "golden", sat: 1.1 },
  malam: { L: { ...LIGHTS.day, az: 140, el: 35, lit: [0.42, 0.5, 0.95], shade: [0.12, 0.13, 0.26], lift: [0.03, 0.04, 0.1], charTint: [0.62, 0.7, 1.0], charShade: 0.85, fog: "#26305a", fogNear: 20, fogFar: 160, sunCol: "#9fb4ff", sunI: 1.2 },
    sky: ["#3a4677", "#2c3766", "#222b55", "#1a2146", "#11162f"], skyE: [0, 4, 10, 20, 45], grade: "day", sat: 1.0, stars: true },
  ruangan: { L: { ...LIGHTS.day, az: 60, el: 60, lit: [1.3, 1.22, 1.08], shade: [0.32, 0.3, 0.4], fog: "#d8d0c4", fogNear: 40, fogFar: 200 },
    sky: ["#d8d0c4", "#d8d0c4", "#d8d0c4", "#d8d0c4", "#d8d0c4"], skyE: [0, 4, 10, 20, 40], grade: "day", sat: 1.05 },
  ruanganRedup: { L: { ...LIGHTS.day, az: 100, el: 65, lit: [0.95, 0.82, 0.6], shade: [0.2, 0.18, 0.26], lift: [0.04, 0.04, 0.07], charTint: [0.95, 0.85, 0.72], charShade: 0.86, fog: "#3a3440", fogNear: 30, fogFar: 200 },
    sky: ["#3a3440", "#3a3440", "#3a3440", "#3a3440", "#3a3440"], skyE: [0, 4, 10, 20, 40], grade: "day", sat: 1.0 },
};
const sun = new THREE.DirectionalLight("#fff0d6", 2.6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
const hemi = new THREE.HemisphereLight("#cfe6ff", "#6c5c8c", 0.5);
scene.add(sun, sun.target, hemi);
const fog = new THREE.Fog("#000", 20, 200); scene.fog = fog;
const skyMat = new THREE.ShaderMaterial({
  uniforms: { c0: { value: new THREE.Color() }, c1: { value: new THREE.Color() }, c2: { value: new THREE.Color() }, c3: { value: new THREE.Color() }, c4: { value: new THREE.Color() }, e: { value: new THREE.Vector4() } },
  vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `uniform vec3 c0, c1, c2, c3, c4; uniform vec4 e; varying vec3 vP;
    void main(){ float el = asin(clamp(normalize(vP).y, -1.0, 1.0));
      vec3 c = mix(c0, c1, smoothstep(0.0, e.x, el)); c = mix(c, c2, smoothstep(e.x, e.y, el));
      c = mix(c, c3, smoothstep(e.y, e.z, el)); c = mix(c, c4, smoothstep(e.z, e.w, el)); gl_FragColor = vec4(c, 1.0); }`,
  side: THREE.BackSide, depthWrite: false, fog: false,
});
const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), skyMat); sky.renderOrder = -1; sky.frustumCulled = false; sky.layers.set(NOINK); scene.add(sky);
const starGeo = new THREE.BufferGeometry(), sp: number[] = [];
{ let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 260; i++) { const a = r() * Math.PI * 2, e = 0.12 + r() * 1.2; sp.push(Math.cos(a) * Math.cos(e) * 800, Math.sin(e) * 800, Math.sin(a) * Math.cos(e) * 800); } }
starGeo.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3));
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: new THREE.Color(2.2, 2.2, 2.4), size: 2.2, sizeAttenuation: false, fog: false, depthWrite: false }));
stars.layers.set(NOINK); stars.frustumCulled = false; scene.add(stars);

// ---------------- material & bentuk dasar (dipakai kits.ts / story.ts) ----------------
const mats = new Map<string, THREE.Material>();
/** material dunia dua-nada (wajib untuk semua benda dunia supaya cocok dengan gaya) */
export const lam = (key: string, p: () => THREE.MeshLambertMaterialParameters) => {
  let m = mats.get(key); if (!m) { m = twoTone(new THREE.MeshLambertMaterial(p())); mats.set(key, m); } return m;
};
export const add = <T extends THREE.Object3D>(o: T, x = 0, y = 0, z = 0, ry = 0) => {
  o.position.set(x, y, z); o.rotation.y = ry; o.traverse((c) => { c.castShadow = c.receiveShadow = true; }); scene.add(o); return o;
};
export const box = (w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number, ry = 0) => add(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m), x, y, z, ry);
export const cyl = (r: number, h: number, m: THREE.Material, x: number, y: number, z: number, seg = 16) => add(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m), x, y, z);
export const ball = (r: number, m: THREE.Material, x: number, y: number, z: number) => add(new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), m), x, y, z);
export const plane = (w: number, d: number, m: THREE.Material, x: number, y: number, z: number) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); o.rotation.x = -Math.PI / 2; o.position.set(x, y, z); o.receiveShadow = true; scene.add(o); return o; };
export const glowBulb = (r: number, x: number, y: number, z: number, col = new THREE.Color(3, 2.4, 1.4)) => {
  const mat = new THREE.MeshBasicMaterial({ color: col }); const o = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat);
  o.position.set(x, y, z); o.layers.set(NOINK); scene.add(o); return mat;
};

// ---------------- kartu karakter & efek ----------------
const contactTex = ctex("contactBlob", 128, 128, (g) => fxContact(new Pen(g), "#5a4a5a"));
contactTex.generateMipmaps = false; contactTex.minFilter = THREE.LinearFilter;
export const SU = 0.00216; // meter per unit desain (manusia 1000 unit = 2,16 m kartu)
export class Card {
  cv = document.createElement("canvas"); g: CanvasRenderingContext2D; tex: THREE.CanvasTexture; mesh: THREE.Mesh; shadow: THREE.Mesh | null = null; key = "";
  constructor(public cw: number, public ch: number, public meters: number, foot: number, lit: boolean, shadowW = 0) {
    this.cv.width = cw; this.cv.height = ch; this.g = this.cv.getContext("2d")!;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    const w = meters, h = (meters * ch) / cw;
    const geo = new THREE.PlaneGeometry(w, h); geo.translate(0, h / 2 - (h * (ch - foot)) / ch, 0);
    const mat = lit ? cardShade(new THREE.MeshLambertMaterial({ map: this.tex, alphaTest: 0.5, side: THREE.DoubleSide }))
      : new THREE.MeshBasicMaterial({ map: this.tex, alphaTest: 0.5, side: THREE.DoubleSide, fog: false });
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.receiveShadow = lit; this.mesh.renderOrder = 1; this.mesh.layers.set(NOINK); this.mesh.visible = false;
    if (lit) this.mesh.onBeforeRender = (r) => { const rt = r.getRenderTarget(); CARD_K.uPx.value = (rt ? rt.height : H) / 1920; };
    scene.add(this.mesh);
    if (shadowW > 0) { // bayangan kontak lembut di bawah kaki
      this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(shadowW, shadowW * 0.45), blobMaterial(contactTex));
      this.shadow.rotation.x = -Math.PI / 2; this.shadow.layers.set(NOINK); this.shadow.renderOrder = 0.5; this.shadow.visible = false; scene.add(this.shadow);
    }
    ALL.push(this);
  }
  draw(key: string, fn: (p: Pen) => void) {
    if (key === this.key) return;
    this.key = key; const g = this.g;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.cw, this.ch);
    g.save(); g.scale(this.cw / 600, this.cw / 600); fn(new Pen(g)); g.restore();
    this.tex.needsUpdate = true;
  }
  /** taruh kartu. face = menghadap kamera (yaw), flip = cermin (hadap kanan), squash = >1 meregang/kaget, scale = ukuran */
  place(x: number, y: number, z: number, o: { face?: boolean; flip?: boolean; squash?: number; scale?: number; shadow?: boolean } = {}) {
    const m = this.mesh, s = o.scale ?? 1, q = o.squash ?? 1;
    m.visible = true; m.position.set(x, y, z);
    if (o.face !== false) m.rotation.set(0, Math.atan2(cam.position.x - x, cam.position.z - z), 0);
    m.scale.set((o.flip ? -1 : 1) * s / Math.sqrt(q), s * q, s);
    if (this.shadow && o.shadow !== false) { this.shadow.visible = true; this.shadow.position.set(x, y + 0.012, z); this.shadow.scale.setScalar(s); }
    return this;
  }
}
const ALL: Card[] = [];

// ---------------- pemeran ----------------
export const HUMAN_M = 600 * SU, ROOST_M = 0.62;
/** kartu manusia (2,16 m) dengan bayangan kaki */
export const humanCard = () => new Card(600, 1000, HUMAN_M, 975, true, 0.75);
export const roosterCard = () => new Card(600, 600, ROOST_M, 585, true, 0.42);
/** kartu efek tanpa cahaya (teks bunyi, ikon); ukuran 1 m, pusat di tengah */
export const fxCard = () => new Card(600, 600, 1, 300, false);
/** kartu benda datar menempel dinding/latar (jam dinding, poster); lit */
export const flatCard = (meters: number) => new Card(600, 600, meters, 300, true);

/** gambar manusia. Kedip otomatis, napas, squash saat ekspresi kaget/shock dimulai. walk = {t0,t1,from:[x,z],to:[x,z]} */
export type ActOpts = { look?: number; wave?: number; headTilt?: number; side?: boolean; flip?: boolean; walk?: { t0: number; t1: number; from: [number, number]; to: [number, number] }; at?: [number, number]; y?: number; shockAt?: number; scale?: number };
export function act(c: Card, who: Who, expr: Expr, lt: number, T: number, o: ActOpts = {}) {
  let x = o.at?.[0] ?? 0, z = o.at?.[1] ?? 0, walking = false, phase = 0;
  if (o.walk) {
    const { t0, t1, from, to } = o.walk, u = Math.max(0, Math.min(1, (lt - t0) / (t1 - t0)));
    x = from[0] + (to[0] - from[0]) * u; z = from[1] + (to[1] - from[1]) * u;
    walking = lt > t0 && lt < t1;
    phase = walking ? (((lt - t0) * 1.6) % 1 + 1) % 1 : 0;
  }
  const blink = !walking && T % 3.1 < 0.12 ? 1 : 0;
  const ph = Math.round(phase * 16) / 16;
  c.draw(`${who}|${expr}|${blink}|${o.look ?? 0}|${o.wave?.toFixed(2) ?? ""}|${o.headTilt ?? 0}|${o.side ? 1 : 0}|${walking ? ph : -1}`,
    (p) => drawHuman(p, who, { expr, blink, look: o.look, wave: o.wave, headTilt: o.headTilt, side: o.side, walking, phase: ph }));
  const breath = walking ? 1 : 1 + 0.012 * Math.sin(T * 2.6);
  let sq = breath;
  if (o.shockAt !== undefined && lt >= o.shockAt) { const k = lt - o.shockAt; sq *= 1 + 0.13 * Math.exp(-k * 6) * Math.cos(k * 22); }
  c.place(x, o.y ?? 0, z, { flip: o.flip, squash: sq, scale: o.scale });
}
/** gambar ayam. crow/peck/walk/flap 0..1 */
export function chicken(c: Card, lt: number, T: number, o: RoosterOpts & { at: [number, number, number]; flip?: boolean; seed?: number }) {
  const blink = (T + (o.seed ?? 0)) % 2.7 < 0.1 ? 1 : 0, q = (v?: number) => (v === undefined ? "-" : v.toFixed(2));
  c.draw(`r|${q(o.crow)}|${blink}|${o.big ? 1 : 0}|${o.hen ? 1 : 0}|${q(o.clock)}|${q(o.clockT)}|${q(o.flap)}|${q(o.peck)}|${q(o.walk === undefined ? undefined : Math.round(o.walk * 12) / 12)}`,
    (p) => drawRooster(p, { ...o, blink }));
  const sq = 1 + 0.06 * (o.crow ?? 0);
  c.place(o.at[0], o.at[1], o.at[2], { flip: o.flip, squash: sq });
}
/** bukaan paruh saat berkokok, 0..1 */
export const crowAt = (lt: number, t0: number, dur = 1.3) => { const u = (lt - t0) / dur; if (u < 0 || u > 1) return 0; return Math.min(1, u * 6, (1 - u) * 6) * (0.75 + 0.25 * Math.sin(u * 28)); };
/** patuk berulang, 0..1 */
export const peckAt = (lt: number, t0: number, t1: number, rate = 2.2) => (lt < t0 || lt > t1 ? 0 : Math.max(0, Math.sin((lt - t0) * rate * Math.PI * 2)) ** 2);
/** muncul membesar dengan pantulan, 0..1+ */
export const popIn = (lt: number, t0: number) => { const k = lt - t0; if (k < 0) return 0; return 1 + 0.25 * Math.exp(-k * 7) * Math.sin(k * 25) - Math.exp(-k * 14); };

// ---------------- kamera ----------------
export type V3 = [number, number, number];
export type Key = [number, V3, V3, number?]; // [detik lokal shot, posisi, titik lihat, fov]
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
function camKeys(t: number, keys: Key[]) {
  let i = 0; while (i + 1 < keys.length && t >= keys[i + 1][0]) i++;
  const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
  const k = b === a ? 0 : glide((t - a[0]) / (b[0] - a[0]));
  const L = (u: V3, v: V3) => u.map((x, j) => x + (v[j] - x) * k) as V3;
  return { pos: L(a[1], b[1]), look: L(a[2], b[2]), fov: (a[3] ?? 40) + ((b[3] ?? 40) - (a[3] ?? 40)) * k };
}

// ---------------- juru kamera otomatis ----------------
// AI cukup menyebut SIAPA yang dibidik dan JENIS shot; jarak kamera dihitung dari tinggi subjek supaya ukurannya pas di layar.
/** subjek: at = titik kaki/alas [x,y,z], tinggi = tinggi subjek (m), lebar = lebar subjek (m, opsional; wajib untuk bangunan),
 *  fokusX = geser titik bidik ke kepala untuk close-up (m, + = kanan layar depan) */
export type Subjek = { at: V3; tinggi: number; lebar?: number; fokusX?: number };
/** tinggi acuan subjek bawaan (meter) */
export const TINGGI = { manusia: 1.9, anak: 1.45, ayam: 0.62, hewanKecil: 0.5, hewanSedang: 0.9, hewanBesar: 1.6, rumah: 5, gedung: 12 };
export type JenisShot = "closeup" | "medium" | "full" | "wide";
export type Gerakan = "dorong" | "mundur" | "putar" | "geser" | "diam" | "ikuti" | "pindah";
/** [titik lihat (bagian dari tinggi subjek), tinggi yang terlihat di layar (kali tinggi subjek)] */
const FRAME: Record<JenisShot, [number, number]> = { closeup: [0.72, 0.85], medium: [0.6, 1.1], full: [0.5, 1.5], wide: [0.42, 2.4] };
export type BidikOpsi = { arah?: number; fov?: number; skala?: number; naik?: number; geserX?: number };
/** kamera tidak boleh terhalang/menembus benda (dinding, pagar, tiang, pohon) di antara subjek dan kamera.
 *  Lorong pandang dari subjek ke kamera diperiksa terhadap kotak semua benda dunia. Benda rendah (di bawah sepertiga bawah subjek:
 *  pagar rendah, pot, semak) boleh ada di depan. Kalau terhalang: coba sudut lain / lebih tinggi; kalau tetap terhalang, kamera dimajukan. */
function halangan(look: THREE.Vector3, pos: THREE.Vector3, V: number, pusat: THREE.Vector3, r: number, bawah: number, diri: [THREE.Vector3, number][] = []): number {
  scene.updateMatrixWorld(true);                                          // posisi benda yang baru dibuat belum dihitung sebelum render pertama
  const dir = pos.clone().sub(look), d = dir.length(); dir.normalize();
  const kotak: THREE.Box3[] = [], bb = new THREE.Box3();
  scene.traverse((o: any) => {
    if (!o.isMesh || !o.visible || !(o.layers.mask & 1) || o.userData?.tembus) return;
    bb.setFromObject(o); const sz = bb.getSize(new THREE.Vector3());
    if (sz.y < 0.06 && bb.max.y < 0.15) return;                         // lantai/tanah/jalan datar
    if (Math.max(sz.x, sz.z) > 40) return;                                // tanah besar, bukit jauh
    if (bb.distanceToPoint(pusat) < r) return;                            // bagian subjek itu sendiri
    if (diri.some(([p, rd]) => bb.distanceToPoint(p) < rd)) return;       // bagian salah satu subjek (bidikan berdua)
    kotak.push(bb.clone());
  });
  const lw = (V * (W / H)) * 0.32, lh = V * 0.32, box = new THREE.Box3(), p = new THREE.Vector3();
  for (let t = Math.max(0.3, r); t < d; t += 0.2) {
    const k = (d - t) / d;                                                 // lorong menyempit ke arah kamera
    p.copy(look).addScaledVector(dir, t);
    box.min.set(p.x - lw * k - 0.15, Math.max(bawah, p.y - lh * k), p.z - lw * k - 0.15);
    box.max.set(p.x + lw * k + 0.15, p.y + lh * k, p.z + lw * k + 0.15);
    if (box.max.y > box.min.y && kotak.some((q) => q.intersectsBox(box))) return t;   // jarak halangan dari subjek
  }
  return -1;
}
/** hitung posisi kamera untuk membidik satu atau beberapa subjek. arah = derajat dari depan (+z), positif = dari kanan */
export function bidik(s: Subjek | Subjek[], jenis: JenisShot = "medium", o: BidikOpsi = {}) {
  const L = Array.isArray(s) ? s : [s];
  const tinggi = Math.max(...L.map((x) => x.tinggi)), alas = Math.min(...L.map((x) => x.at[1]));
  const cx = L.reduce((a, x) => a + x.at[0], 0) / L.length, cz = L.reduce((a, x) => a + x.at[2], 0) / L.length;
  const span = Math.max(0, ...L.flatMap((a) => L.map((b) => Math.hypot(a.at[0] - b.at[0], a.at[2] - b.at[2]))));
  const [ly, kv] = FRAME[jenis];
  const fov = o.fov ?? 40, vf = THREE.MathUtils.degToRad(fov * (PORTRAIT ? 1 : 0.75)), aspect = W / H;
  let V = tinggi * kv * (o.skala ?? 1);
  if (L.length > 1) V = Math.max(V, (span + Math.max(0.8, tinggi * 0.45)) / (aspect * 0.92));   // semua subjek muat ke samping
  else if (L[0].lebar) V = Math.max(V, (L[0].lebar * 1.15) / aspect);         // benda/bangunan/tulisan lebar: muat utuh ke samping (closeup juga, supaya tidak terpotong)
  const fx = L.length === 1 && jenis !== "wide" ? (L[0].fokusX ?? 0) * (jenis === "closeup" ? 1 : 0.5) : 0;
  const look = new THREE.Vector3(cx + fx + (o.geserX ?? 0), alas + tinggi * ly, cz);
  const d = V / 2 / Math.tan(vf / 2);
  const r = Math.max(...L.map((x) => (x.lebar ? x.lebar * 0.7 : x.tinggi * 0.3))) + 0.1, rr = L.length > 1 ? Math.min(r, 0.6) : r;
  const diri: [THREE.Vector3, number][] = L.length > 1 ? L.map((x) => [new THREE.Vector3(x.at[0], x.at[1] + x.tinggi / 2, x.at[2]), (x.lebar ? x.lebar * 0.6 : x.tinggi * 0.35) + 0.1]) : [];
  const pusat = new THREE.Vector3(cx, alas + tinggi / 2, cz), bawah = Math.max(0.12, alas + tinggi * 0.35);
  const posDari = (azD: number, elD: number) => {
    const a = THREE.MathUtils.degToRad(azD), e = THREE.MathUtils.degToRad(elD);
    const q = look.clone().add(new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(d));
    q.y = Math.max(q.y, alas + 0.3); return q;
  };
  const az0 = o.arah ?? 15, el0 = (jenis === "wide" ? 12 : 4) + (o.naik ?? 0);
  let pos: THREE.Vector3 | null = null, terbaik = { q: posDari(az0, el0), t: Infinity };
  for (const [da, de] of [[0, 0], [25, 0], [-25, 0], [0, 14], [45, 6], [-45, 6], [0, 26], [90, 6], [-90, 6], [160, 6], [-160, 6], [180, 14]]) {   // kartu selalu menghadap kamera, jadi sudut belakang pun aman
    const q = posDari(az0 + da, el0 + de), t = halangan(look, q, V, pusat, rr, bawah, diri);
    if (t < 0) { pos = q; break; }
    if (t > terbaik.t || terbaik.t === Infinity) terbaik = { q, t };
  }
  if (!pos) { const dir = terbaik.q.clone().sub(look).normalize(); pos = look.clone().addScaledVector(dir, Math.max(0.6, terbaik.t - 0.4)); }
  return { pos: pos.toArray() as V3, lihat: look.toArray() as V3, fov };
}
/** subjek siap pakai. flip = sama dengan flip saat menggambar kartu */
export const subjekAyam = (at: V3, o: { flip?: boolean } = {}): Subjek => ({ at, tinggi: TINGGI.ayam, fokusX: (o.flip ? 1 : -1) * 0.09 });
export const subjekManusia = (at: V3, who = ""): Subjek => ({ at, tinggi: who === "anak" ? TINGGI.anak : TINGGI.manusia });
/** kunci kamera (Key[]) untuk satu shot dengan gerakan. ke = subjek tujuan untuk "ikuti" (kamera ikut bergerak bersama) dan "pindah" (kamera beralih ke B) */
export function gerak(s: Subjek | Subjek[], jenis: JenisShot, gerakan: Gerakan, dur: number, o: BidikOpsi & { ke?: Subjek | Subjek[] } = {}): Key[] {
  const A = bidik(s, jenis, o), k = (t: number, b: { pos: V3; lihat: V3; fov: number }): Key => [t, b.pos, b.lihat, b.fov];
  const sk = o.skala ?? 1, ar = o.arah ?? 15;
  switch (gerakan) {
    case "dorong": return [k(0, bidik(s, jenis, { ...o, skala: sk * 1.3 })), k(dur, A)];
    case "mundur": return [k(0, A), k(dur, bidik(s, jenis, { ...o, skala: sk * 1.3 }))];
    case "putar": return [k(0, A), k(dur, bidik(s, jenis, { ...o, arah: ar + (ar >= 0 ? -24 : 24) }))];
    case "geser": { const V = (Array.isArray(s) ? s[0] : s).tinggi * 0.18; return [k(0, bidik(s, jenis, { ...o, geserX: -V })), k(dur, bidik(s, jenis, { ...o, geserX: V }))]; }
    case "ikuti": return [k(0, A), k(dur, bidik(o.ke ?? s, jenis, o))];
    // pindah: tahan di subjek A sebentar, lalu kamera beralih ke subjek B (misal: ayam → kandang)
    case "pindah": { const B = bidik(o.ke ?? s, jenis, o); return [k(0, A), k(dur * 0.35, A), k(dur, B)]; }
    default: return [k(0, bidik(s, jenis, { ...o, skala: sk * 1.05 })), k(dur, A)];
  }
}
export type Beat = { subjek: Subjek | Subjek[]; jenis: JenisShot; gerakan?: Gerakan; arah?: number; ke?: Subjek | Subjek[] };
/** pecah satu adegan [a,b] jadi beberapa shot (maks ±3,5 dtk) dengan sudut kamera bergantian.
 *  beats = urutan bidikan yang diinginkan (diulang bila shot lebih banyak). pose menerima waktu lokal ADEGAN, bukan shot. */
export function kameraOtomatis(o: { a: number; b: number; mood: keyof typeof MOODS; beats: Beat[]; pose: (lt: number, T: number) => void; maks?: number; az?: number; el?: number }): Shot[] {
  const n = Math.max(1, Math.ceil((o.b - o.a) / (o.maks ?? 3.5) - 1e-6)), dt = (o.b - o.a) / n;
  const pola: Gerakan[] = ["dorong", "putar", "geser", "dorong", "mundur"], arahPola = [15, -22, 28, -12, 20];
  const out: Shot[] = [];
  for (let i = 0; i < n; i++) {
    const bt = o.beats[i % o.beats.length], off = i * dt;
    const keys = gerak(bt.subjek, bt.jenis, bt.gerakan ?? pola[i % pola.length], dt, { arah: bt.arah ?? arahPola[i % arahPola.length], ke: bt.ke });
    out.push({ a: o.a + off, b: o.a + off + dt, mood: o.mood, az: o.az, el: o.el, cInf: bt.jenis === "closeup" ? 12 : bt.jenis === "wide" ? 2 : 7, keys, pose: (lt, T) => o.pose(lt + off, T) });
  }
  return out;
}
/** ukur berapa bagian tinggi layar yang ditempati subjek dengan kamera saat ini (0..1+, >1 = terpotong). Untuk pengecekan otomatis */
export function ukurLayar(s: Subjek) {
  const a = new THREE.Vector3(...s.at).project(cam), b = new THREE.Vector3(s.at[0], s.at[1] + s.tinggi, s.at[2]).project(cam);
  return { tinggi: Math.abs(b.y - a.y) / 2, tengahX: (a.x + 1) / 2, kaki: (1 - a.y) / 2, kepala: (1 - b.y) / 2 };
}

// ---------------- shot & render ----------------
export type Shot = { a: number; b: number; mood: keyof typeof MOODS; cInf: number; keys: Key[]; az?: number; el?: number; pose: (lt: number, T: number) => void };
export type Caption = [number, string, number?];
export function start(DURATION: number, SHOTS: Shot[], CAPTIONS: Caption[], perFrame?: (t: number, s: Shot) => void) {
  const capEl = document.getElementById("cap")!;
  const fwd = new THREE.Vector3();
  (window as any).DURATION = DURATION;
  (window as any).renderAt = (t: number) => {
    const s = SHOTS.find((x) => t >= x.a && t < x.b) ?? SHOTS[SHOTS.length - 1];
    const lt = t - s.a, m = MOODS[s.mood], L = m.L;
    const c = camKeys(lt, s.keys);
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.fov = c.fov * (PORTRAIT ? 1 : 0.75); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const k0 = s.keys[0], fx = k0[2][0] - k0[1][0], fz = k0[2][2] - k0[1][2], n = Math.hypot(fx, fz) || 1;
    const az = THREE.MathUtils.degToRad(s.az ?? L.az), el = THREE.MathUtils.degToRad(s.el ?? L.el);
    const hx = (fx / n) * Math.cos(az) - (fz / n) * Math.sin(az), hz = (fz / n) * Math.cos(az) + (fx / n) * Math.sin(az);
    const sunDir = new THREE.Vector3(hx * Math.cos(el), Math.sin(el), hz * Math.cos(el)).normalize();
    const focus = new THREE.Vector3(...c.look);
    sun.position.copy(focus).addScaledVector(sunDir, 60); sun.target.position.copy(focus);
    const sc = sun.shadow.camera, R = 14; sc.left = -R; sc.right = R; sc.top = R; sc.bottom = -R; sc.near = 1; sc.far = 140; sc.updateProjectionMatrix();
    sun.shadow.bias = L.bias; sun.shadow.normalBias = L.normalBias * (R / 12);
    sun.color.set(L.sunCol); sun.intensity = L.sunI; hemi.color.set(L.sky); hemi.groundColor.set(L.ground); hemi.intensity = L.hemiI;
    TONE.uLitCol.value.set(...(L.lit as C3)); TONE.uShadeCol.value.set(...(L.shade as C3)); TONE.uShadeLift.value.set(...(L.lift as C3));
    TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(0, 0, 0); TONE.uSat.value = m.sat;
    CHAR.uCharTint.value.set(...(L.charTint as C3)); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad; CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(...(L.sideTint as C3));
    m.sky.forEach((h, i) => untone(h, (skyMat.uniforms as any)["c" + i].value));
    const e = m.skyE.map((d) => THREE.MathUtils.degToRad(d)); skyMat.uniforms.e.value.set(e[1], e[2], e[3], e[4]);
    sky.position.copy(cam.position);
    untone(L.fog, fog.color); fog.near = L.fogNear; fog.far = L.fogFar;
    stars.visible = !!m.stars; stars.position.copy(cam.position);
    for (const cd of ALL) { cd.mesh.visible = false; if (cd.shadow) cd.shadow.visible = false; }
    s.pose(lt, t);
    perFrame?.(t, s);
    cam.getWorldDirection(fwd);
    lens.focus = Math.max(0.3, focus.clone().sub(cam.position).dot(fwd)); lens.cInf = s.cInf;
    gradeFor(grade, m.grade);
    composer.render();
    const cp = CAPTIONS.filter((x) => t >= x[0]).pop();
    capEl.textContent = cp && (cp[2] == null || t < cp[2]) ? cp[1] : "";
    return SHOTS.indexOf(s);
  };
  (window as any).ready = document.fonts.ready.then(async () => { await document.fonts.load("800 100px 'Baloo 2'"); return true; });
  const qs = new URLSearchParams(location.search);
  if (qs.has("t")) (window as any).ready.then(() => (window as any).renderAt(parseFloat(qs.get("t")!)));
}
