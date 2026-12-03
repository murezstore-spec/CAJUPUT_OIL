// CERITA: "Kenapa ayam jago berkokok subuh?" — contoh lengkap. Untuk video baru, tulis ulang file ini saja.
import { start, Shot, Caption, humanCard, roosterCard, fxCard, act, chicken, crowAt, peckAt, popIn } from "./kartun.js";
import { kampung, lab } from "./kartun.js";
import { fxSound, fxQuestion, fxSun, fxMoon, fxCrown, fxClockWall } from "./kartun.js";

export const DURATION = 30.03;
const CAPTIONS: Caption[] = [
  [0.0, "Setiap subuh"], [1.08, "Pak Darto selalu"], [2.03, "dibangunkan ayam jagonya"],
  [3.84, "Padahal di luar"], [4.51, "masih gelap gulita"],
  [6.31, "Pak Darto heran"], [7.59, "kok ayam ini tahu"], [8.6, "sudah pagi?"],
  [10.46, "Ternyata"], [11.2, "ayam jago punya"], [12.15, "jam di dalam"], [12.91, "tubuhnya"],
  [14.29, "Ilmuwan di Jepang"], [15.2, "pernah mengurung"], [16.1, "ayam jago di ruangan"], [16.86, "yang lampunya redup"], [17.8, "terus"],
  [18.57, "siang dan malam"], [19.6, "Hasilnya?"],
  [20.72, "Ayam itu tetap"], [21.6, "berkokok"], [22.25, "tepat menjelang pagi"],
  [23.4, "Dan yang paling lucu"], [25.37, "yang berkokok duluan"], [26.35, "biasanya si ayam"], [26.95, "paling berkuasa"],
  [28.23, "Yang lain baru"], [28.85, "ikut setelahnya", 29.75],
];

// lokasi
const K = kampung(0, 0), LB = lab(80, 0);
const FZ = K.fenceZ, RAIL = K.rail + 0.04, LX = 80;
// pemeran & efek
const darto = humanCard(), sci = humanCard();
const jago = roosterCard(), r2 = roosterCard(), r3 = roosterCard();
const fx = [fxCard(), fxCard(), fxCard()];
const moon = fxCard(), sunrise = fxCard();
const sky = (lt: number, night: boolean) => {
  if (night) { moon.draw("moon", (p) => fxMoon(p)); moon.place(-120, 260, -600, { scale: 60, shadow: false }); }
  else { sunrise.draw("sunrise", (p) => { p.ell(300, 300, 150, 150, "#ffe7a0", 0); p.ell(300, 300, 110, 110, "#fff4d0", 0); }); sunrise.place(60, 40, 600, { scale: 70 }); }
};
const sound = (i: number, lt: number, x: number, y: number, z: number, s = 0.6, text = "KUKURUYUK!", dir: 1 | -1 = 1) => {
  fx[i].draw(`snd|${text}|${dir}|${Math.floor(lt * 12)}`, (p) => fxSound(p, lt, text, dir)); fx[i].place(x, y, z, { scale: s });
};

const SHOTS: Shot[] = [
  { a: 0, b: 3.84, mood: "malam", cInf: 12, az: 150,
    keys: [[0, [-0.2, 1.25, 0.2], [-1.0, 1.25, -2.4], 42], [1.7, [0.4, 1.35, 0.9], [-0.9, 1.2, -2.4], 40], [2.6, [0.6, 1.5, 1.8], [-1.6, 1.25, -4.9], 36], [3.84, [0.3, 1.5, 1.2], [-1.6, 1.3, -4.9], 34]],
    pose: (lt, T) => {
      const c = crowAt(lt, 0.25, 1.6);
      chicken(jago, lt, T, { at: [-1.0, RAIL, FZ], crow: c, flap: c, big: true });
      if (lt > 0.3 && lt < 1.9) sound(0, lt, -0.95, RAIL + 0.72, FZ + 0.2);
      act(darto, "petani", lt < 2.7 ? "dazed" : "shock", lt, T, { at: [-1.5, -5.0], shockAt: 2.7 });
      sky(lt, true);
    } },
  { a: 3.84, b: 6.31, mood: "malam", cInf: 0, az: 160,
    keys: [[0, [2.8, 0.6, 4.6], [0.2, 1.6, -1.0], 44], [2.47, [3.6, 0.5, 6.4], [0.0, 3.2, -2.5], 48]],
    pose: (lt, T) => {
      act(darto, "petani", "nervous", lt, T, { side: true, walk: { t0: 0, t1: 1.6, from: [-0.9, -2.0], to: [0.2, -0.8] } });
      chicken(jago, lt, T, { at: [-1.0, RAIL, FZ], big: true });
      sky(lt, true);
    } },
  { a: 6.31, b: 10.46, mood: "malam", cInf: 12, az: 120,
    keys: [[0, [0.6, 1.45, 2.6], [-0.3, 1.25, -1.6], 38], [4.15, [0.35, 1.4, 1.5], [-0.3, 1.25, -1.6], 36]],
    pose: (lt, T) => {
      act(darto, "petani", lt < 2.2 ? "nervous" : "shock", lt, T, { at: [-0.6, -1.4], look: 0.5, shockAt: 2.2 });
      chicken(jago, lt, T, { at: [0.15, RAIL, FZ], big: true, flip: true, peck: peckAt(lt, 0.3, 1.2) });
      if (lt > 1.3) { fx[0].draw("q|" + Math.min(10, Math.floor((lt - 1.3) * 20)), (p) => fxQuestion(p, lt - 1.3)); fx[0].place(-0.25, 2.12, -1.3, { scale: 0.5 * popIn(lt, 1.3) }); }
    } },
  { a: 10.46, b: 14.29, mood: "malam", cInf: 14, az: 110,
    keys: [[0, [-0.75, 1.42, -0.7], [-1.0, 1.32, -2.4], 40], [3.83, [-0.82, 1.38, -1.35], [-1.0, 1.32, -2.4], 38]],
    pose: (lt, T) => { chicken(jago, lt, T, { at: [-1.0, RAIL, FZ], big: true, clock: Math.max(0, Math.min(1, (lt - 0.7) / 0.6)), clockT: lt * 2 }); } },
  { a: 14.29, b: 19.54, mood: "ruanganRedup", cInf: 10, az: 40, el: 60,
    keys: [[0, [LX - 1.8, 1.55, 2.6], [LX + 0.1, 1.3, -1.5], 42], [5.25, [LX - 1.2, 1.5, 1.6], [LX + 0.2, 1.3, -1.5], 40]],
    pose: (lt, T) => {
      act(sci, "ilmuwan", lt < 2.8 ? "stern" : "neutral", lt, T, { at: [LX - 0.45, -0.95], look: 0.6 });
      chicken(jago, lt, T, { at: LB.cage, big: true, peck: peckAt(lt, 1.0, 2.2) });
      if (lt > 4.2) { const day = Math.floor((lt - 4.2) / 0.45) % 2 === 0; fx[1].draw(day ? "sun|" + Math.floor(lt * 8) : "moon", (p) => (day ? fxSun(p, lt) : fxMoon(p))); fx[1].place(LX + 0.6, 2.25, -1.4, { scale: 0.55 }); }
      LB.clock.draw("wc|0", (p) => fxClockWall(p, 0)); LB.clock.place(...LB.clockAt, { face: false });
      LB.bulb.color.setRGB(3, 2.4, 1.4).multiplyScalar(0.75 + 0.08 * Math.sin(T * 9));
    } },
  { a: 19.54, b: 23.4, mood: "ruanganRedup", cInf: 12, az: 40, el: 60,
    keys: [[0, [LX + 1.9, 2.3, 0.4], [LX + 2.1, 2.3, -3.0], 40], [1.0, [LX + 1.6, 1.9, 0.9], [LX + 1.6, 1.8, -2.6], 40], [1.9, [LX + 0.1, 1.45, 1.1], [LX + 0.5, 1.25, -1.6], 40], [3.86, [LX + 0.25, 1.4, 0.6], [LX + 0.5, 1.25, -1.6], 38]],
    pose: (lt, T) => {
      LB.clock.draw("wc|" + Math.floor(Math.min(10, lt * 4)), (p) => fxClockWall(p, Math.min(10, lt * 4))); LB.clock.place(...LB.clockAt, { face: false });
      const c = crowAt(lt, 2.05, 1.6);
      chicken(jago, lt, T, { at: LB.cage, big: true, crow: c, flap: c });
      act(sci, "ilmuwan", lt < 2.0 ? "neutral" : lt < 2.9 ? "shock" : "grin", lt, T, { at: [LX - 0.6, -1.25], look: 0.7, shockAt: 2.0 });
      if (lt > 2.1 && lt < 3.6) sound(0, lt, LX + 0.35, 1.8, -1.35);
    } },
  { a: 23.4, b: 28.23, mood: "fajar", cInf: 10, az: 35, el: 9,
    keys: [[0, [-0.2, 0.95, -6.6], [0.0, 1.45, -2.4], 42], [1.9, [-0.1, 1.0, -5.4], [0.0, 1.4, -2.4], 40], [4.83, [-0.05, 1.1, -4.2], [0.0, 1.45, -2.4], 36]],
    pose: (lt, T) => {
      const c = crowAt(lt, 2.0, 1.7);
      chicken(jago, lt, T, { at: [0.0, RAIL, FZ], big: true, crow: c, flap: c });
      chicken(r2, lt, T, { at: [-0.6, RAIL, FZ], peck: peckAt(lt, 0, 1.8), seed: 1 });
      chicken(r3, lt, T, { at: [0.6, RAIL, FZ], flip: true, peck: peckAt(lt, 0.3, 1.8, 1.8), seed: 0.4 });
      if (lt > 2.05 && lt < 3.6) sound(0, lt, 0.05, RAIL + 0.78, FZ - 0.2, 0.55);
      if (lt > 3.5) { fx[2].draw("crown", (p) => fxCrown(p)); fx[2].place(0.0, RAIL + 0.78 + 0.03 * Math.sin(lt * 5), FZ + 0.05, { scale: 0.3 * popIn(lt, 3.5) }); }
      sky(lt, false);
    } },
  { a: 28.23, b: 31, mood: "fajar", cInf: 6, az: 35, el: 9,
    keys: [[0, [-0.1, 1.1, -4.6], [0.0, 1.4, -2.4], 38], [1.8, [-0.9, 1.4, -7.6], [0.4, 1.3, -1.6], 46]],
    pose: (lt, T) => {
      chicken(jago, lt, T, { at: [0.0, RAIL, FZ], big: true });
      const c1 = crowAt(lt, 0.25, 1.4), c2 = crowAt(lt, 0.45, 1.3);
      chicken(r2, lt, T, { at: [-0.6, RAIL, FZ], crow: c1, flap: c1 });
      chicken(r3, lt, T, { at: [0.6, RAIL, FZ], flip: true, crow: c2, flap: c2 });
      if (lt > 0.3 && lt < 1.7) sound(0, lt, 0.0, RAIL + 0.9, FZ - 0.2, 0.5);
      act(darto, "petani", "laugh", lt, T, { at: [-1.0, -0.9], wave: 0.5 + 0.5 * Math.sin(lt * 9) });
      sky(lt, false);
    } },
];

start(DURATION, SHOTS, CAPTIONS);
