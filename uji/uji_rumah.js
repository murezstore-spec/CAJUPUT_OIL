// UJI: lokasi rumah — siang (ibu berjalan dari pagar ke teras) lalu malam (lampu teras menyala, bapak di teras).
import { start, humanCard, fxCard, act, popIn, fxIdea } from "../kartun.js";
import { rumah } from "../bahan/lokasi/rumah.js";

const DURATION = 8;
const R = rumah(0, 0, { dinding: "#f1e2c4", atap: "#c4562f", kusen: "#3f7f6a" });
const ibu = humanCard(), bapak = humanCard(), ide = fxCard();
const [px, pz] = R.pintuPagar, [tx, ty, tz] = R.teras;

const SHOTS = [
  { a: 0, b: 1.6, mood: "siang", cInf: 4,
    keys: [[0, R.kamera.serong.pos, R.kamera.serong.lihat, 40], [1.6, [9, 3.8, 11.5], R.kamera.serong.lihat, 38]],
    pose: (lt, T) => { R.lampu(false); } },
  { a: 1.6, b: 4, mood: "siang", cInf: 8,
    keys: [[0, R.kamera.depan.pos, R.kamera.depan.lihat, 40], [2.4, [px + 0.6, 1.8, 8.5], R.kamera.depan.lihat, 38]],
    pose: (lt, T) => {
      R.lampu(false);
      act(ibu, "ibu", "smile", lt, T, { side: true, flip: true, walk: { t0: 0, t1: 2.4, from: [px, pz], to: [px, R.pagarZ - 3.4] } });
    } },
  { a: 4, b: 8, mood: "malam", cInf: 10,
    keys: [[0, R.kamera.teras.pos, R.kamera.teras.lihat, 42], [4, [1.0, 1.6, 0.6], [-0.2, 1.5, -2.2], 40]],
    pose: (lt, T) => {
      R.lampu(true);
      act(bapak, "bapak", lt < 1.5 ? "neutral" : "grin", lt, T, { at: [tx, tz], y: ty, wave: lt > 1.5 ? Math.min(1, (lt - 1.5) * 3) : undefined });
      if (lt > 1.5) { ide.draw("ide|" + Math.floor(lt * 12), (p) => fxIdea(p, lt)); ide.place(tx - 0.55, ty + 2.0, tz + 0.1, { scale: 0.4 * popIn(lt, 1.5) }); }
    } },
];
const CAPTIONS = [[0, "Rumah siang hari"], [4, "Malam, lampu teras", 7.8]];
start(DURATION, SHOTS, CAPTIONS);
