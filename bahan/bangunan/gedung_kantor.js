// BANGUNAN V3: adaptasi geometri lokasi lama yang sudah ada di repo. Muka +z, tanpa halaman/pagar/tanah/kamera.
import { THREE, add, lam } from "../../kartun.js";
export const INFO = { jenis: "bangunan", nama: "gedung_kantor", versi: 1 };

export function gedungKantor(ox = 0, oz = 0, opsi = {}) {
  if (!Number.isFinite(ox) || !Number.isFinite(oz)) throw new TypeError("Koordinat gedung harus angka hingga");
  const skala = Math.min(1.4, Math.max(0.75, Number.isFinite(opsi.skala) ? opsi.skala : 1));
  const arah = 0; // bangunan V3 menghadap +z
  const lantai = Math.min(7, Math.max(2, Number.isFinite(opsi.lantai) ? Math.round(opsi.lantai) : 4));
  const grup = new THREE.Group();
  const warna = (v,d) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) && !/^#(?:000000|ffffff)$/i.test(v) ? v.toLowerCase() : d;
  const bahan = (n,c) => lam("mrz_gedung_kantor_"+n+"_"+c, () => ({color:c}));
  const dinding = bahan("dinding",warna(opsi.dinding,"#d8dfe2")), atap = bahan("atap",warna(opsi.atap,"#5b7186"));
  const kusen = bahan("kusen",warna(opsi.kusen,"#506a79")), kaca = bahan("kaca",warna(opsi.kaca,"#94c7dd")), aksen = bahan("aksen",warna(opsi.aksen,"#779aaa"));
  const batu=bahan("batu","#aca79c"), ubin=bahan("ubin","#d8c9b0"), tanahJalan=bahan("jalan","#a7a4a8"), daun=bahan("daun","#73a95a"), daun2=bahan("daun2","#4c8c58"), batang=bahan("batang","#996c4f");
  const lampuMati=bahan("lampuMati","#c3b293"), lampuNyala=lam("mrz_gedung_kantor_lampuNyala",()=>({color:"#ffe19a",emissive:"#ffe19a",emissiveIntensity:1.6}));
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
  // Menara kaca dengan podium rendah, kisi vertikal, dan inti lift di atap.
  const lebar=12.6, D=8.0, CZ=FZ-D/2, H=3.25, tinggi=TY+H*lantai+1.50;
  kotak(lebar+0.45,TY,D+0.4,batu,0,TY/2,CZ);
  kotak(lebar,3.25,D,dinding,0,TY+1.625,CZ);
  const tw=10.8, td=7.4, tc=FZ-td/2-0.25;
  kotak(tw,H*(lantai-1),td,dinding,0,TY+H+H*(lantai-1)/2,tc);
  for(let f=1;f<lantai;f++) {
    const y=TY+f*H;
    kotak(tw+0.18,0.20,td+0.18,aksen,0,y+0.11,tc);
    for(let c=0;c<5;c++) jendela(-4.1+c*2.05,y+1.75,FZ-0.25,1.72,2.43);
    for(const s of [-1,1]) for(let c=0;c<3;c++)jendela(s*tw/2,y+1.75,tc+(c-1)*2.05,1.65,2.43,s*Math.PI/2);
    for(let c=0;c<5;c++) jendela(4.1-c*2.05,y+1.75,tc-td/2,1.72,2.43,Math.PI);
  }
  for(const x of [-5.22,5.22]) kotak(0.25,H*(lantai-1),0.28,aksen,x,TY+H+H*(lantai-1)/2,FZ-0.1);
  for(const x of [-4.5,4.5]) jendela(x,TY+1.65,FZ,2.65,2.15);
  pintuModel(0,TY,FZ,3.15,2.6);
  kotak(5.9,TY,2.15,ubin,0,TY/2,FZ+1.075);
  kotak(6.0,0.30,2.6,atap,0,TY+2.95,FZ+1.25);
  for(const x of [-2.65,2.65]) kotak(0.29,2.8,0.29,kusen,x,TY+1.4,FZ+2.15);
  kotak(tw+0.45,0.32,td+0.45,atap,0,TY+H*lantai+0.16,tc);
  kotak(3.3,1.05,2.7,aksen,1.9,TY+H*lantai+0.845,tc-1.0);
  kotak(3.5,0.18,2.9,atap,1.9,TY+H*lantai+1.4,tc-1.0);

  kotak(0.24,0.24,0.24,kusen,1.85,TY+2.55,FZ+0.12);
  const lamp=bola(0.16,lampuMati,1.85,TY+2.55,FZ+0.27);
  const lampu=(on)=>{lamp.material=on?lampuNyala:lampuMati;};lampu(!!opsi.lampu);
  grup.scale.setScalar(skala); add(grup,ox,0,oz-skala*FZ);
  grup.updateMatrixWorld(true);
  const b=new THREE.Box3().setFromObject(grup), lebarBangunan=b.max.x-b.min.x;
  const tinggiBangunan=b.max.y;
  return {grup,subjek:{at:[(b.min.x+b.max.x)/2,0,(b.min.z+b.max.z)/2],tinggi:tinggiBangunan,lebar:Math.max(lebarBangunan,b.max.z-b.min.z)},jejak:[b.min.x,b.min.z,b.max.x,b.max.z],pintu:[ox+skala*0,oz],teras:[ox+skala*0,TY*skala,oz+skala*(FZ+1.05-FZ)],depanZ:oz,lebar:lebarBangunan,lampu};
}
