// BANGUNAN V3: adaptasi geometri lokasi lama yang sudah ada di repo. Muka +z, tanpa halaman/pagar/tanah/kamera.
import { THREE, add, lam } from "../../kartun.js";
export const INFO = { jenis: "bangunan", nama: "gedung_sekolah", versi: 1 };

export function gedungSekolah(ox = 0, oz = 0, opsi = {}) {
  if (!Number.isFinite(ox) || !Number.isFinite(oz)) throw new TypeError("Koordinat gedung harus angka hingga");
  const skala = Math.min(1.4, Math.max(0.75, Number.isFinite(opsi.skala) ? opsi.skala : 1));
  const arah = 0; // bangunan V3 menghadap +z
  const lantai = Math.min(2, Math.max(1, Number.isFinite(opsi.lantai) ? Math.round(opsi.lantai) : 2));
  const grup = new THREE.Group();
  const warna = (v,d) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) && !/^#(?:000000|ffffff)$/i.test(v) ? v.toLowerCase() : d;
  const bahan = (n,c) => lam("mrz_gedung_sekolah_"+n+"_"+c, () => ({color:c}));
  const dinding = bahan("dinding",warna(opsi.dinding,"#f0ddbd")), atap = bahan("atap",warna(opsi.atap,"#af6851"));
  const kusen = bahan("kusen",warna(opsi.kusen,"#65796c")), kaca = bahan("kaca",warna(opsi.kaca,"#b1d6de")), aksen = bahan("aksen",warna(opsi.aksen,"#c58b54"));
  const batu=bahan("batu","#aca79c"), ubin=bahan("ubin","#d8c9b0"), tanahJalan=bahan("jalan","#a7a4a8"), daun=bahan("daun","#73a95a"), daun2=bahan("daun2","#4c8c58"), batang=bahan("batang","#996c4f");
  const lampuMati=bahan("lampuMati","#c3b293"), lampuNyala=lam("mrz_gedung_sekolah_lampuNyala",()=>({color:"#ffe19a",emissive:"#ffe19a",emissiveIntensity:1.6}));
  const mesh=(geo,mat,x,y,z)=>{const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);grup.add(o);return o;};
  const kotak=(w,h,d,m,x,y,z)=>mesh(new THREE.BoxGeometry(w,h,d),m,x,y,z);
  const tabung=(r,h,m,x,y,z)=>mesh(new THREE.CylinderGeometry(r,r,h,12),m,x,y,z);
  const bola=(r,m,x,y,z)=>mesh(new THREE.IcosahedronGeometry(r,1),m,x,y,z);
  const jendela=(x,y,z,w,h,rot=0)=>{
    const panel=(a,b,c,m,dx,dy,dz)=>{const o=kotak(a,b,c,m,x+Math.cos(rot)*dx+Math.sin(rot)*dz,y+dy,z-Math.sin(rot)*dx+Math.cos(rot)*dz);o.rotation.y=rot;return o;};
    panel(w+0.18,h+0.18,0.12,kusen,0,0,0.07);
    panel(w,h,0.10,kaca,0,0,0.15);
    panel(0.09,h,0.10,kusen,0,0,0.23);
    panel(w,0.09,0.10,kusen,0,0,0.23);
  };
  const pintuModel=(x,y,z,w=2.4,h=2.65)=>{
    kotak(w+0.24,h+0.16,0.16,kusen,x,y+h/2+0.08,z+0.08);
    kotak(w,h,0.11,kaca,x,y+h/2,z+0.18);
    kotak(0.10,h,0.10,kusen,x,y+h/2,z+0.27);
    for(const s of [-1,1]) kotak(0.10,0.45,0.10,aksen,x+s*0.18,y+h*0.48,z+0.31);
  };
  const FZ=-8.6, TY=0.24, PZ=10;
  // Sekolah: sayap horizontal, atap pelana, teras masuk, jam analog tanpa tulisan.
  const lebar=18.0,D=6.2,CZ=FZ-D/2,H=3.05,tinggi=TY+H*lantai+2.05;
  kotak(lebar+0.25,TY,D+0.2,batu,0,TY/2,CZ);
  kotak(lebar,H*lantai,D,dinding,0,TY+H*lantai/2,CZ);
  for(let f=0;f<lantai;f++){
    const y=TY+f*H;
    kotak(lebar+0.1,0.15,0.22,aksen,0,y+0.12,FZ+0.08);
    for(const s of [-1,1]) for(let c=0;c<3;c++)jendela(s*(2.75+c*2.16),y+1.65,FZ,1.65,1.72);
    for(const s of [-1,1])for(let c=0;c<2;c++)jendela(s*lebar/2,y+1.65,CZ+(c-0.5)*2.55,1.7,1.72,s*Math.PI/2);
    for(let c=0;c<7;c++)jendela((c-3)*2.3,y+1.65,CZ-D/2,1.65,1.72,Math.PI);
  }
  const pelana=(x,z,w,d,y,naik)=>{
    const half=d/2+0.30, slope=Math.hypot(half,naik), ang=Math.atan2(naik,half);
    for(const s of [-1,1])kotak(w+0.6,0.18,slope,atap,x,y+naik/2,z+s*half/2).rotation.x=s*ang;
    const sh=new THREE.Shape();sh.moveTo(-d/2,0);sh.lineTo(d/2,0);sh.lineTo(0,naik*d/(2*half));sh.closePath();
    for(const s of [-1,1]){const o=mesh(new THREE.ExtrudeGeometry(sh,{depth:0.16,bevelEnabled:false}),dinding,x+s*w/2-0.08,y,z);o.rotation.y=Math.PI/2;}
    kotak(w+0.65,0.18,0.22,atap,x,y+naik+0.04,z);
  };
  pelana(0,CZ,lebar,D,TY+H*lantai,1.65);
  pintuModel(0,TY,FZ,2.9,2.55);
  kotak(4.8,TY,2.1,ubin,0,TY/2,FZ+1.05);
  kotak(4.9,0.25,2.3,atap,0,TY+2.82,FZ+1.12);
  for(const x of [-2.2,2.2])kotak(0.3,2.70,0.3,aksen,x,TY+1.35,FZ+1.95);
  // Jam fasad dekoratif (posisi jarum tetap, bukan jam waktu nyata).
  const cx=lantai===1?1.98:0, cy=TY+H*(lantai-1)+2.0, cz=FZ+0.31;
  const jam=tabung(0.37,0.10,kusen,cx,cy,cz);jam.rotation.x=Math.PI/2;
  const muka=tabung(0.29,0.10,ubin,cx,cy,cz+0.06);muka.rotation.x=Math.PI/2;
  kotak(0.075,0.20,0.08,kusen,cx,cy+0.07,cz+0.14);
  kotak(0.19,0.075,0.08,kusen,cx+0.065,cy,cz+0.14);

  kotak(0.24,0.24,0.24,kusen,1.85,TY+2.55,FZ+0.12);
  const lamp=bola(0.16,lampuMati,1.85,TY+2.55,FZ+0.27);
  const lampu=(on)=>{lamp.material=on?lampuNyala:lampuMati;};lampu(!!opsi.lampu);
  grup.scale.setScalar(skala); add(grup,ox,0,oz-skala*FZ);
  grup.updateMatrixWorld(true);
  const b=new THREE.Box3().setFromObject(grup), lebarBangunan=b.max.x-b.min.x;
  const tinggiBangunan=b.max.y;
  return {grup,subjek:{at:[(b.min.x+b.max.x)/2,0,(b.min.z+b.max.z)/2],tinggi:tinggiBangunan,lebar:Math.max(lebarBangunan,b.max.z-b.min.z)},jejak:[b.min.x,b.min.z,b.max.x,b.max.z],pintu:[ox+skala*0,oz],teras:[ox+skala*0,TY*skala,oz+skala*(FZ+1.05-FZ)],depanZ:oz,lebar:lebarBangunan,lampu};
}
