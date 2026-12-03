// LOKASI: Gedung kantor menara kaca modern. MRZ, tampak luar; muka +Z.
import { THREE, add, lam, M } from "../../kartun.js";
export const INFO = { jenis: "lokasi", nama: "gedung_kantor", versi: 1 };

/** ox/oz: pusat halaman; arah radian; skala 0.75–1.4; lantai 2–7.
 * dinding, atap, kusen, kaca, aksen: #RRGGBB. tanah/pagar/pohon/lampu: boolean.
 * Pintu/jendela dekoratif tertutup; tidak ada interior atau teks bawaan.
 */
export function gedungKantor(ox = 0, oz = 0, opsi = {}) {
  if (!Number.isFinite(ox) || !Number.isFinite(oz)) throw new TypeError("Koordinat gedung harus angka hingga");
  const skala = Math.min(1.4, Math.max(0.75, Number.isFinite(opsi.skala) ? opsi.skala : 1));
  const arah = Number.isFinite(opsi.arah) ? opsi.arah : 0;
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
