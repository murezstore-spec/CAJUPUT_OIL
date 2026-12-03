// LOKASI: Rumah mewah klasik — resource MRZ, tampak luar.
import { THREE, add, lam, M } from "../../kartun.js";
export const INFO = { jenis: "lokasi", nama: "rumah_mewah", versi: 1 };

/** Tampak luar. ox/oz = halaman depan; arah dalam radian; skala 0.75–1.4.
 * dinding, atap, kusen, kaca, aksen: warna hex #RRGGBB.
 * pagar, pohon, lampu, tanah: boolean; tanah:false untuk komposisi di lokasi lain.
 * Semua jangkar dan kamera menggunakan koordinat dunia.
 */
export function rumahMewah(ox = 0, oz = 0, opsi = {}) {
  if (!Number.isFinite(ox) || !Number.isFinite(oz)) throw new TypeError("Koordinat rumah harus angka hingga");
  const skala = Math.min(1.4, Math.max(0.75, Number.isFinite(opsi.skala) ? opsi.skala : 1));
  const arah = Number.isFinite(opsi.arah) ? opsi.arah : 0;
  const grup = new THREE.Group();
  const warna = (v, d) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) && !/^#(?:000000|ffffff)$/i.test(v) ? v.toLowerCase() : d;
  const bahan = (nama, c) => lam("mrz_rumah_mewah_" + nama + "_" + c, () => ({ color: c }));
  const dinding = bahan("dinding", warna(opsi.dinding, "#f0e5d0"));
  const atap = bahan("atap", warna(opsi.atap, "#63788b"));
  const kusen = bahan("kusen", warna(opsi.kusen, "#82765f"));
  const kaca = bahan("kaca", warna(opsi.kaca, "#a9d7e5"));
  const aksen = bahan("aksen", warna(opsi.aksen, "#b38e65"));
  const batu = bahan("batu", "#a99f94"), lantai = bahan("lantai", "#d9c6a9");
  const kayu = bahan("kayu", "#90603f"), daun = bahan("daun", "#6aab59"), daun2 = bahan("daun2", "#4e924e");
  const lampuMati = bahan("lampuMati", "#b6a58c"), lampuNyala = lam("mrz_rumah_mewah_lampuNyala", () => ({color:"#ffe19a",emissive:"#ffe19a",emissiveIntensity:1.6}));
  const mesh = (geo, mat, x, y, z, induk = grup) => { const m = new THREE.Mesh(geo, mat); m.position.set(x,y,z); induk.add(m); return m; };
  const kotak = (w,h,d,m,x,y,z) => mesh(new THREE.BoxGeometry(w,h,d),m,x,y,z);
  const bola = (r,m,x,y,z) => mesh(new THREE.IcosahedronGeometry(r,1),m,x,y,z);
  const tabung = (r,h,m,x,y,z) => mesh(new THREE.CylinderGeometry(r,r,h,12),m,x,y,z);
  const bidang = (w,d,m,x,z,y=0) => { const o=mesh(new THREE.PlaneGeometry(w,d),m,x,y,z); o.rotation.x=-Math.PI/2; return o; };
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
  const tanaman = (x,z) => { tabung(0.23,0.37,batu,x,0.185,z); bola(0.29,daun,x,0.52,z); bola(0.15,daun2,x+0.15,0.7,z); };
  const pohon = (x,z,s) => { tabung(0.16*s,2.5*s,kayu,x,1.25*s,z); bola(0.95*s,daun,x,2.85*s,z); bola(0.65*s,daun2,x+0.55*s,2.55*s,z); bola(0.65*s,daun,x-0.5*s,2.55*s,z); };
  const ukuranTanah=40/(Math.abs(Math.cos(arah))+Math.abs(Math.sin(arah)));
  if(opsi.tanah !== false) bidang(ukuranTanah,ukuranTanah,M.grass,0,0);
  const W=10.2, D=7.0, FZ=-3.8, CZ=FZ-D/2, TY=0.36, PX=0, PZ=4.8;
  // Area halaman tetap terbuka, tanpa bangunan menutupi area bermain utama.
  bidang(W+4,9,lantai,0,0.55,0.012);
  for(let z=FZ+2.6;z<PZ;z+=0.72) kotak(1.25,0.08,0.58,batu,PX,0.045,z);
  // Fasad simetris: sayap kiri/kanan, portiko kolom, pedimen segitiga, atap limasan.
  kotak(W+0.3,TY,D+0.3,batu,0,TY/2,CZ);
  kotak(W,3.75,D,dinding,0,TY+1.875,CZ);
  kotak(4.4,4.12,D+0.6,dinding,0,TY+2.06,CZ+0.3);
  // Limasan: piramida terpancung rendah dengan bubungan memanjang; empat sisi memakai prisma tertutup.
  const rw=W/2+0.5,rd=D/2+0.65,ridge=2.25,ry=TY+4.12,rh=1.55;
  const v=[-rw,0,-rd,rw,0,-rd,rw,0,rd,-rw,0,rd,-ridge,rh,0,ridge,rh,0];
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(v,3));g.setIndex([0,4,5,0,5,1,1,5,2,2,5,4,2,4,3,3,4,0,0,1,2,0,2,3]);g.computeVertexNormals();
  mesh(g,atap,0,ry,CZ);
  // Dinding naik ke dasar limasan agar tidak terbentuk celah di kedua sayap.
  kotak(W,0.37,D,dinding,0,TY+3.935,CZ);
  kotak(4.7,TY,2.4,lantai,0,TY/2,FZ+1.2);
  for(const x of [-2.0,2.0]) {kotak(0.57,0.18,0.57,batu,x,TY+0.09,FZ+2.05);tabung(0.21,2.95,dinding,x,TY+1.655,FZ+2.05);kotak(0.53,0.18,0.53,batu,x,TY+3.22,FZ+2.05);}
  kotak(4.9,0.3,2.6,aksen,0,TY+3.45,FZ+1.18);
  // Pedimen menghadap +z.
  const sh=new THREE.Shape();sh.moveTo(-2.45,0);sh.lineTo(2.45,0);sh.lineTo(0,1.1);sh.closePath();
  mesh(new THREE.ExtrudeGeometry(sh,{depth:0.24,bevelEnabled:false}),atap,0,TY+3.6,FZ+2.2);
  pintuModel(0,TY,FZ+0.6,1.65,2.55);
  for(const x of [-3.85,3.85]) {jendela(x,TY+1.95,FZ,1.8,2.1);kotak(2.15,0.18,0.28,aksen,x,TY+3.2,FZ+0.13);}
  for(const x of [-4.92,4.92])kotak(0.24,3.75,0.18,aksen,x,TY+1.875,FZ+0.09);
  kotak(2.5,0.12,0.65,lantai,0,0.06,FZ+2.7);kotak(2.2,0.24,0.48,lantai,0,0.12,FZ+2.38);

  if(opsi.pagar !== false) {
    const edge=W/2+1.7, g0=PX-0.95,g1=PX+0.95;
    for(const [a,b] of [[-edge,g0],[g1,edge]]) {
      const n=Math.max(1,Math.ceil((b-a)/0.75));
      for(let i=0;i<=n;i++) kotak(0.12,0.82,0.12,kusen,a+(b-a)*i/n,0.41,PZ);
      for(const y of [0.25,0.68]) kotak(b-a,0.09,0.09,kusen,(a+b)/2,y,PZ);
    }
    for(const x of [g0,g1]) kotak(0.23,1.02,0.23,batu,x,0.51,PZ);
  }
  if(opsi.pohon !== false) { pohon(-W/2-2.0,-5.5,0.95); pohon(W/2+2.0,-8,1.1); tanaman(-W/2-0.65,1.1); tanaman(W/2+0.65,1.1); }
  const lamp=bola(0.15,lampuMati,PX+0.78,TY+2.15,FZ+0.29);
  const lampu=(on)=>{lamp.material=on?lampuNyala:lampuMati;}; lampu(!!opsi.lampu);
  // add() mengaktifkan bayangan seluruh grup. Tanah tidak perlu membuang bayangan.
  grup.scale.setScalar(skala); add(grup,ox,0,oz,arah);
  grup.traverse(o=>{if(o.geometry?.type === "PlaneGeometry") o.castShadow=false;});
  const dunia=(x,y,z)=>[ox+skala*(Math.cos(arah)*x+Math.sin(arah)*z),skala*y,oz+skala*(-Math.sin(arah)*x+Math.cos(arah)*z)];
  const xz=(x,z)=>{const v=dunia(x,0,z);return [v[0],v[2]];};
  const kamera=(p,l)=>({pos:dunia(...p),lihat:dunia(...l)});
  const jarak=Math.max(16,W*2.15);
  return {grup,pintu:xz(PX,FZ+1.05),teras:dunia(PX,TY,FZ+1.25),halaman:xz(0,1.5),pintuPagar:xz(PX,PZ+0.7),
    pagarZ:dunia(PX,0,PZ)[2], // untuk arah=0; pintuPagar berlaku untuk semua arah
    kamera:{depan:kamera([0,4.8,jarak],[0,2.7,CZ+0.5]),serong:kamera([jarak*0.56,4.8+1.2,jarak*0.91],[0,2.7,CZ+0.5]),teras:kamera([PX+1.4,TY+1.65,FZ+5.8],[PX,TY+1.2,FZ+1.25])},lampu};
}
