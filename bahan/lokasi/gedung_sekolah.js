// LOKASI: Gedung sekolah bersayap dengan atap pelana. MRZ, tampak luar; muka +Z.
import { THREE, add, lam, M } from "../../kartun.js";
export const INFO = { jenis: "lokasi", nama: "gedung_sekolah", versi: 1 };

/** ox/oz: pusat halaman; arah radian; skala 0.75–1.4; lantai 1–2.
 * dinding, atap, kusen, kaca, aksen: #RRGGBB. tanah/pagar/pohon/lampu: boolean.
 * Pintu/jendela dekoratif tertutup; tidak ada interior atau teks bawaan.
 */
export function gedungSekolah(ox = 0, oz = 0, opsi = {}) {
  if (!Number.isFinite(ox) || !Number.isFinite(oz)) throw new TypeError("Koordinat gedung harus angka hingga");
  const skala = Math.min(1.4, Math.max(0.75, Number.isFinite(opsi.skala) ? opsi.skala : 1));
  const arah = Number.isFinite(opsi.arah) ? opsi.arah : 0;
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
  const bidang=(w,d,m,x,z,y=0)=>{const o=mesh(new THREE.PlaneGeometry(w,d),m,x,y,z);o.rotation.x=-Math.PI/2;return o;};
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
  const pohon=(x,z,s)=>{tabung(0.19*s,2.8*s,batang,x,1.4*s,z);bola(1.05*s,daun,x,3.0*s,z);bola(0.67*s,daun2,x+0.6*s,2.7*s,z);bola(0.65*s,daun,x-0.5*s,2.8*s,z);};
  const pot=(x,z)=>{tabung(0.35,0.45,batu,x,0.225,z);bola(0.39,daun,x,0.68,z);};
  const S=40/(Math.abs(Math.cos(arah))+Math.abs(Math.sin(arah)));
  if(opsi.tanah!==false) bidang(S,S,M.grass,0,0);
  const FZ=-8.6, TY=0.24, PZ=10;
  // Halaman tengah bebas objek besar. Jalur masuk dan plaza berada pada tanah.
  bidang(18,18,ubin,0,0.3,0.012);
  bidang(25,3.4,tanahJalan,0,12.0,0.014);
  kotak(3.8,0.09,2.4,batu,0,0.045,FZ+2.0);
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
  // Bangku di tepi halaman, bukan di ruang pemeran.
  for(const x of [-9.3,9.3]){kotak(2.1,0.12,0.58,aksen,x,0.50,-4.0);for(const dx of [-0.8,0.8])kotak(0.15,0.44,0.4,batu,x+dx,0.22,-4.0);}

  if(opsi.pagar!==false) {
    for(const [a,b] of [[-10,-2.1],[2.1,10]]) {
      const n=Math.ceil((b-a)/1.0);
      for(let i=0;i<=n;i++) kotak(0.14,0.92,0.14,kusen,a+(b-a)*i/n,0.46,PZ);
      for(const y of [0.26,0.72]) kotak(b-a,0.10,0.10,kusen,(a+b)/2,y,PZ);
    }
    for(const x of [-2.1,2.1]) kotak(0.3,1.18,0.3,batu,x,0.59,PZ);
  }
  if(opsi.pohon!==false){pohon(-11,-7.5,1.05);pohon(11,-8.5,1.1);pot(-5.5,-5.3);pot(5.5,-5.3);}
  kotak(0.24,0.24,0.24,kusen,1.85,TY+2.55,FZ+0.12);
  const lamp=bola(0.16,lampuMati,1.85,TY+2.55,FZ+0.27);
  const lampu=(on)=>{lamp.material=on?lampuNyala:lampuMati;};lampu(!!opsi.lampu);
  grup.scale.setScalar(skala);add(grup,ox,0,oz,arah);
  grup.traverse(o=>{if(o.geometry?.type==="PlaneGeometry")o.castShadow=false;});
  const dunia=(x,y,z)=>[ox+skala*(Math.cos(arah)*x+Math.sin(arah)*z),skala*y,oz+skala*(-Math.sin(arah)*x+Math.cos(arah)*z)];
  const xz=(x,z)=>{const p=dunia(x,0,z);return [p[0],p[2]];};
  const kamera=(p,l)=>({pos:dunia(...p),lihat:dunia(...l)});
  const jarak=Math.max(34,lebar*2.1,tinggi*1.5);
  return {grup,lantai,pintu:xz(0,FZ+0.8),teras:dunia(0,TY,FZ+1.05),halaman:xz(0,1.5),pintuPagar:xz(0,PZ+0.7),pagarZ:dunia(0,0,PZ)[2],
    kamera:{depan:kamera([0,tinggi*0.48+2,jarak],[0,tinggi*0.48,FZ-1.8]),serong:kamera([jarak*0.45,tinggi*0.52+3,jarak*0.96],[0,tinggi*0.48,FZ-2.0]),teras:kamera([2.1,2.2,FZ+8],[0,1.5,FZ+0.7])},lampu};
}
