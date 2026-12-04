// BANGUNAN V3: adaptasi geometri lokasi lama yang sudah ada di repo. Muka +z, tanpa halaman/pagar/tanah/kamera.
import { THREE, add, lam } from "../../kartun.js";
export const INFO = { jenis: "bangunan", nama: "gedung_apartemen", versi: 1 };

export function gedungApartemen(ox = 0, oz = 0, opsi = {}) {
  if (!Number.isFinite(ox) || !Number.isFinite(oz)) throw new TypeError("Koordinat gedung harus angka hingga");
  const skala = Math.min(1.4, Math.max(0.75, Number.isFinite(opsi.skala) ? opsi.skala : 1));
  const arah = 0; // bangunan V3 menghadap +z
  const lantai = Math.min(6, Math.max(2, Number.isFinite(opsi.lantai) ? Math.round(opsi.lantai) : 4));
  const grup = new THREE.Group();
  const warna = (v,d) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) && !/^#(?:000000|ffffff)$/i.test(v) ? v.toLowerCase() : d;
  const bahan = (n,c) => lam("mrz_gedung_apartemen_"+n+"_"+c, () => ({color:c}));
  const dinding = bahan("dinding",warna(opsi.dinding,"#eddbc7")), atap = bahan("atap",warna(opsi.atap,"#6b7882"));
  const kusen = bahan("kusen",warna(opsi.kusen,"#71665d")), kaca = bahan("kaca",warna(opsi.kaca,"#acd2df")), aksen = bahan("aksen",warna(opsi.aksen,"#b67967"));
  const batu=bahan("batu","#aca79c"), ubin=bahan("ubin","#d8c9b0"), tanahJalan=bahan("jalan","#a7a4a8"), daun=bahan("daun","#73a95a"), daun2=bahan("daun2","#4c8c58"), batang=bahan("batang","#996c4f");
  const lampuMati=bahan("lampuMati","#c3b293"), lampuNyala=lam("mrz_gedung_apartemen_lampuNyala",()=>({color:"#ffe19a",emissive:"#ffe19a",emissiveIntensity:1.6}));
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
  // Hunian vertikal: massa bertingkat, balkon berulang, aksen inti tangga.
  const lebar=14.0,D=7.5,CZ=FZ-D/2,H=3.15,tinggi=TY+H*lantai+1.36;
  kotak(lebar+0.3,TY,D+0.25,batu,0,TY/2,CZ);
  kotak(lebar,H*lantai,D,dinding,0,TY+H*lantai/2,CZ);
  kotak(2.8,H*lantai,0.24,aksen,0,TY+H*lantai/2,FZ+0.08);
  for(let f=0;f<lantai;f++){
    const y=TY+f*H;
    kotak(lebar+0.2,0.18,0.20,aksen,0,y+0.10,FZ+0.12);
    if(f>0)jendela(0,y+1.7,FZ+0.20,1.15,1.72);
    for(const s of [-1,1]){
      for(const x of [s*3.0,s*5.5])jendela(x,y+1.7,FZ,1.65,1.95);
      if(f>0 && opsi.balkon!==false){
        const x=s*4.28,z=FZ+0.83,w=4.65;
        kotak(w,0.20,1.65,batu,x,y+0.13,z);
        const zz=FZ+1.56;
        for(let j=0;j<7;j++)kotak(0.085,0.84,0.085,kusen,x-w/2+0.13+j*(w-0.26)/6,y+0.65,zz);
        kotak(w,0.10,0.12,kusen,x,y+1.08,zz);
        for(const dx of [-w/2+0.06,w/2-0.06]){
          kotak(0.12,0.10,1.45,kusen,x+dx,y+1.08,FZ+0.84);
          kotak(0.09,0.84,0.09,kusen,x+dx,y+0.65,FZ+0.15);
          kotak(0.09,0.84,0.09,kusen,x+dx,y+0.65,FZ+0.83);
        }
        // Pot balkon kecil; tidak menghalangi garis pagar depan.
        tabung(0.19,0.28,batu,x+s*1.72,y+0.37,FZ+0.61);
        bola(0.23,daun,x+s*1.72,y+0.62,FZ+0.61);
      }
      for(let c=0;c<2;c++)jendela(s*lebar/2,y+1.65,CZ+(c-0.5)*3.0,1.8,1.8,s*Math.PI/2);
    }
    for(let c=0;c<5;c++)jendela((c-2)*2.5,y+1.7,CZ-D/2,1.65,1.95,Math.PI);
  }
  pintuModel(0,TY,FZ+0.20,2.1,2.55);
  kotak(4.2,TY,1.9,ubin,0,TY/2,FZ+0.95);
  kotak(4.35,0.27,2.15,atap,0,TY+2.95,FZ+1.02);
  for(const x of [-1.95,1.95])kotak(0.23,2.8,0.23,kusen,x,TY+1.4,FZ+1.87);
  kotak(lebar+0.45,0.25,D+0.45,atap,0,TY+H*lantai+0.125,CZ);
  for(const s of [-1,1])kotak(0.16,0.7,D+0.35,aksen,s*(lebar/2+0.12),TY+H*lantai+0.60,CZ);
  for(const s of [-1,1])kotak(lebar+0.35,0.7,0.16,aksen,0,TY+H*lantai+0.60,CZ+s*(D/2+0.12));
  kotak(3.0,0.95,2.5,dinding,0,TY+H*lantai+0.725,CZ-1.0);
  kotak(3.25,0.16,2.75,atap,0,TY+H*lantai+1.28,CZ-1.0);

  kotak(0.24,0.24,0.24,kusen,1.85,TY+2.55,FZ+0.12);
  const lamp=bola(0.16,lampuMati,1.85,TY+2.55,FZ+0.27);
  const lampu=(on)=>{lamp.material=on?lampuNyala:lampuMati;};lampu(!!opsi.lampu);
  grup.scale.setScalar(skala); add(grup,ox,0,oz-skala*FZ);
  grup.updateMatrixWorld(true);
  const b=new THREE.Box3().setFromObject(grup), lebarBangunan=b.max.x-b.min.x;
  const tinggiBangunan=b.max.y;
  return {grup,subjek:{at:[(b.min.x+b.max.x)/2,0,(b.min.z+b.max.z)/2],tinggi:tinggiBangunan,lebar:Math.max(lebarBangunan,b.max.z-b.min.z)},jejak:[b.min.x,b.min.z,b.max.x,b.max.z],pintu:[ox+skala*0,oz],teras:[ox+skala*0,TY*skala,oz+skala*(FZ+1.05-FZ)],depanZ:oz,lebar:lebarBangunan,lampu};
}
