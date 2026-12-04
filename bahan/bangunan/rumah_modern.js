// BANGUNAN V3: adaptasi geometri lokasi lama yang sudah ada di repo. Muka +z, tanpa halaman/pagar/tanah/kamera.
import { THREE, add, lam } from "../../kartun.js";
export const INFO = { jenis: "bangunan", nama: "rumah_modern", versi: 1 };

export function rumahModern(ox = 0, oz = 0, opsi = {}) {
  if (!Number.isFinite(ox) || !Number.isFinite(oz)) throw new TypeError("Koordinat rumah harus angka hingga");
  const skala = Math.min(1.4, Math.max(0.75, Number.isFinite(opsi.skala) ? opsi.skala : 1));
  const arah = 0; // bangunan V3 menghadap +z
  const grup = new THREE.Group();
  const warna = (v, d) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) && !/^#(?:000000|ffffff)$/i.test(v) ? v.toLowerCase() : d;
  const bahan = (nama, c) => lam("mrz_rumah_modern_" + nama + "_" + c, () => ({ color: c }));
  const dinding = bahan("dinding", warna(opsi.dinding, "#e8e2d5"));
  const atap = bahan("atap", warna(opsi.atap, "#596978"));
  const kusen = bahan("kusen", warna(opsi.kusen, "#52625e"));
  const kaca = bahan("kaca", warna(opsi.kaca, "#a9d7e5"));
  const aksen = bahan("aksen", warna(opsi.aksen, "#aa7851"));
  const batu = bahan("batu", "#a99f94"), lantai = bahan("lantai", "#d9c6a9");
  const kayu = bahan("kayu", "#90603f"), daun = bahan("daun", "#6aab59"), daun2 = bahan("daun2", "#4e924e");
  const lampuMati = bahan("lampuMati", "#b6a58c"), lampuNyala = lam("mrz_rumah_modern_lampuNyala", () => ({color:"#ffe19a",emissive:"#ffe19a",emissiveIntensity:1.6}));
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
  const W=7.6, D=5.8, FZ=-3.8, CZ=FZ-D/2, TY=0.24, PX=-2.2, PZ=4.8;
  // Siluet asimetris: dua volume dengan atap datar, portal dan kisi kayu vertikal.
  kotak(W+0.2,TY,D+0.2,batu,0,TY/2,CZ);
  kotak(4.2,3.05,D,dinding,-1.7,TY+1.525,CZ);
  kotak(3.4,3.7,D-0.5,aksen,2.1,TY+1.85,CZ-0.25);
  kotak(4.6,0.26,D+0.5,atap,-1.7,TY+3.18,CZ);
  kotak(3.8,0.29,D,atap,2.1,TY+3.83,CZ-0.25);
  kotak(4.5,TY,2.05,lantai,-1.5,TY/2,FZ+1.025);
  kotak(4.5,0.25,2.25,atap,-1.5,TY+2.82,FZ+1.05);
  kotak(0.24,2.7,0.24,kusen,-3.65,TY+1.35,FZ+1.93);
  pintuModel(PX,TY,FZ);
  jendela(-0.25,TY+1.55,FZ,1.6,1.55);
  jendela(2.08,TY+1.77,FZ-0.5,2.65,2.45);
  for(let i=0;i<5;i++) kotak(0.11,2.8,0.15,kayu,3.12+i*0.13,TY+1.55,FZ-0.26);
  kotak(1.5,0.12,0.55,lantai,PX,0.06,FZ+2.25);

  const lamp=bola(0.15,lampuMati,PX+0.78,TY+2.15,FZ+0.29);
  const lampu=(on)=>{lamp.material=on?lampuNyala:lampuMati;}; lampu(!!opsi.lampu);
  grup.scale.setScalar(skala); add(grup,ox,0,oz-skala*FZ);
  grup.updateMatrixWorld(true);
  const b=new THREE.Box3().setFromObject(grup), lebarBangunan=b.max.x-b.min.x;
  const tinggiBangunan=b.max.y;
  return {grup,subjek:{at:[(b.min.x+b.max.x)/2,0,(b.min.z+b.max.z)/2],tinggi:tinggiBangunan,lebar:Math.max(lebarBangunan,b.max.z-b.min.z)},jejak:[b.min.x,b.min.z,b.max.x,b.max.z],pintu:[ox+skala*PX,oz],teras:[ox+skala*PX,TY*skala,oz+skala*(FZ+1.25-FZ)],depanZ:oz,lebar:lebarBangunan,lampu};
}
