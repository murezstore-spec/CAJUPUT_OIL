// BANGUNAN V3: adaptasi rumah kayu asli, tanpa halaman, tanah, pagar atau kamera.
import { THREE, add, lam } from "../../kartun.js";
export const INFO = { jenis: "bangunan", nama: "rumah_kayu", versi: 1 };

export function rumahKayu(ox = 0, oz = 0, opsi = {}) {
  if (!Number.isFinite(ox) || !Number.isFinite(oz)) throw new TypeError("Koordinat rumah harus angka hingga");
  const skala = Math.min(1.4, Math.max(0.75, Number.isFinite(opsi.skala) ? opsi.skala : 1));
  const arah = 0;
  const grup = new THREE.Group();
  const warna = (v, d) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) && !/^#(?:000000|ffffff)$/i.test(v) ? v.toLowerCase() : d;
  const bahan = (nama, c) => lam("mrz_rumah_kayu_" + nama + "_" + c, () => ({ color: c }));
  const dinding = bahan("dinding", warna(opsi.dinding, "#c99a69"));
  const atap = bahan("atap", warna(opsi.atap, "#747d63"));
  const kusen = bahan("kusen", warna(opsi.kusen, "#80503b"));
  const kaca = bahan("kaca", warna(opsi.kaca, "#a9d7e5"));
  const aksen = bahan("aksen", warna(opsi.aksen, "#a16a43"));
  const batu = bahan("batu", "#a99f94"), lantai = bahan("lantai", "#d9c6a9");
  const kayu = bahan("kayu", "#90603f"), daun = bahan("daun", "#6aab59"), daun2 = bahan("daun2", "#4e924e");
  const lampuMati = bahan("lampuMati", "#b6a58c"), lampuNyala = lam("mrz_rumah_kayu_lampuNyala", () => ({color:"#ffe19a",emissive:"#ffe19a",emissiveIntensity:1.6}));
  const mesh = (geo, mat, x, y, z, induk = grup) => { const m = new THREE.Mesh(geo, mat); m.position.set(x,y,z); induk.add(m); return m; };
  const kotak = (w,h,d,m,x,y,z) => mesh(new THREE.BoxGeometry(w,h,d),m,x,y,z);
  const bola = (r,m,x,y,z) => mesh(new THREE.IcosahedronGeometry(r,1),m,x,y,z);
  const tabung = (r,h,m,x,y,z) => mesh(new THREE.CylinderGeometry(r,r,h,12),m,x,y,z);
  // Fasad: panel kaca berlapis bingkai, ambang, dan pembagi. Pintu tertutup dekoratif.
  const jendela = (x,y,z,w,h) => {
    kotak(w+0.18,h+0.18,0.12,kusen,x,y,z+0.06);
    kotak(w,h,0.09,kaca,x,y,z+0.14);
    kotak(0.08,h,0.08,kusen,x,y,z+0.22);
    kotak(w,0.08,0.08,kusen,x,y,z+0.22);
    kotak(w+0.28,0.12,0.23,batu,x,y-h/2-0.12,z+0.12);
  };
  const pintuModel = (x,y,z,w=1.05,h=2.1) => {
    kotak(w+0.22,h+0.12,0.14,kusen,x,y+h/2+0.06,z+0.07);
    kotak(w,h,0.09,aksen,x,y+h/2,z+0.17);
    kotak(w*0.68,0.32,0.09,kaca,x,y+h*0.77,z+0.25);
    bola(0.065,batu,x+w*0.34,y+h*0.45,z+0.28);
  };
  const pelana = (x,z,w,d,y,naik,mat=atap) => {
    const half=d/2+0.38, slope=Math.hypot(half,naik), angle=Math.atan2(naik,half);
    for(const s of [-1,1]) {
      kotak(w+0.8,0.16,slope,mat,x,y+naik/2,z+s*half/2).rotation.x=s*angle;
      for(let i=1;i<=3;i++){const u=i/4; kotak(w+0.82,0.09,0.1,kusen,x,y+naik*u+0.095,z+s*half*(1-u)).rotation.x=s*angle;}
    }
    // Prisma penutup sisi atap, tebal 0.14 m; tidak mengandalkan material double-sided.
    const sh=new THREE.Shape(); sh.moveTo(-d/2,0); sh.lineTo(d/2,0); sh.lineTo(0,naik*d/(2*half)); sh.closePath();
    for(const s of [-1,1]) {const o=mesh(new THREE.ExtrudeGeometry(sh,{depth:0.14,bevelEnabled:false}),dinding,x+s*w/2-0.07,y,z);o.rotation.y=Math.PI/2;}
    kotak(w+0.92,0.19,0.24,mat,x,y+naik+0.04,z);
  };
  const W=6.8, D=5.1, FZ=-3.8, CZ=FZ-D/2, TY=0.78, PX=0, PZ=4.8;
  // Area halaman tetap terbuka, tanpa bangunan menutupi area bermain utama.
  // Panggung dengan kolong terbuka, papan horizontal, teras kayu dan tangga tiga tingkat.
  for(const x of [-2.85,0,2.85]) for(const z of [CZ-D/2+0.35,CZ,CZ+D/2-0.35,FZ+1.65]) {kotak(0.33,0.66,0.33,kayu,x,0.33,z);kotak(0.48,0.12,0.48,batu,x,0.06,z);}
  kotak(W+0.24,0.18,D+2.1,kayu,0,TY-0.09,CZ+0.95);
  kotak(W,2.8,D,dinding,0,TY+1.4,CZ);
  for(let y=0.22;y<2.8;y+=0.32) {kotak(W,0.08,0.09,aksen,0,TY+y,FZ+0.045);for(const s of [-1,1])kotak(0.09,0.08,D,aksen,s*W/2,TY+y,CZ);}
  pelana(0,CZ,W,D,TY+2.8,1.72);
  kotak(W+0.45,0.17,2.35,atap,0,TY+2.66,FZ+1.04).rotation.x=0.09;
  for(const x of [-3.1,3.1]) kotak(0.21,2.65,0.21,kusen,x,TY+1.325,FZ+1.72);
  pintuModel(0,TY,FZ,1.05,2.08);for(const x of [-2.12,2.12])jendela(x,TY+1.52,FZ,1.18,1.25);
  for(const x of [-2.1,2.1]) {kotak(2.25,0.12,0.12,kusen,x,TY+0.87,FZ+1.9); for(let i=0;i<5;i++)kotak(0.1,0.83,0.1,kusen,x-1+i*0.5,TY+0.415,FZ+1.9);}
  for(let i=0;i<3;i++){const h=TY*(i+1)/4;kotak(1.55,h,0.44,kayu,0,h/2,FZ+3.15-i*0.43);}
  kotak(1.55,TY,0.45,kayu,0,TY/2,FZ+1.86);

  const lamp=bola(0.15,lampuMati,PX+0.78,TY+2.15,FZ+0.29);
  const lampu=(on)=>{lamp.material=on?lampuNyala:lampuMati;}; lampu(!!opsi.lampu);
  grup.scale.setScalar(skala); add(grup,ox,0,oz-skala*FZ);grup.updateMatrixWorld(true);
  const b=new THREE.Box3().setFromObject(grup),w=b.max.x-b.min.x;
  return {grup,subjek:{at:[(b.min.x+b.max.x)/2,0,(b.min.z+b.max.z)/2],tinggi:b.max.y,lebar:Math.max(w,b.max.z-b.min.z)},jejak:[b.min.x,b.min.z,b.max.x,b.max.z],pintu:[ox,oz],teras:[ox,TY*skala,oz+1.25*skala],depanZ:oz,lebar:w,lampu};
}
