// POTONGAN V3: jembatan jalan dan jalan layang. Dek/ramp 3D statis; tidak ada kamera manual.
import { THREE, add, lam } from "../../kartun.js";
export const INFO={jenis:"potongan",nama:"jembatan_kota",versi:1};
const angka=(v,d,min,max)=>Number.isFinite(v)?Math.max(min,Math.min(max,v)):d;
const mat=c=>lam("infra_"+c,()=>({color:c}));
function struktur(x,z,o,layang){
 const span=angka(o.bentang,layang?16:14,12,20), ramp=angka(o.panjangRamp,layang?16:9,layang?12:7,18);
 const w=angka(o.lebar,layang?7.2:7,6,9),h=angka(o.tinggi,layang?5.2:2.4,layang?4.8:1.6,layang?6:3.2),th=.42;
 const yaw=angka(o.arah,0,-6.29,6.29),grup=new THREE.Group();
 const k=(a,b,c,col,X,Y,Z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(a,b,c),mat(col));m.position.set(X,Y,Z);grup.add(m);return m;};
 const beton=o.warna??"#aaaeb1",aspal="#626976",marka="#eee3b9",rel="#7f8d97";
 k(span,th,w,beton,0,h-th/2,0); k(span,.08,w-.48,aspal,0,h+.04,0);
 for(const s of [-1,1]){
  // Jalur ramp miring, permukaan ujung bawah 0.08 m di atas tanah.
  const rise=h-.08,L=Math.hypot(ramp,rise),a=-s*Math.atan2(rise,ramp),X=s*(span+ramp)/2,Y=(h+.08)/2;
  const miring=(d,tebal,col,offset,z0)=>{const m=k(L,tebal,d,col,X-Math.sin(a)*offset,Y+Math.cos(a)*offset,z0);m.rotation.z=a;return m;};
  miring(w,th,beton,-th/2,0);miring(w-.48,.08,aspal,.04,0);
  // Tembok kepala dan pilar pendukung, tidak menutup jalan bawah di tengah.
  const px=s*(span/2-1.25);
  k(layang?1.45:1.5,h-th,layang?1.5:w,beton,px,(h-th)/2,0);
  if(layang){k(2.05,.5,w-.6,beton,px,h-th-.25,0);k(1.45,.28,1.9,"#898d96",px,.14,0);}
  // Penyangga ramp, ketinggian mengikuti elevasi ramp.
  for(const u of layang?[.25,.58,.82]:[.45]){const hh=h-(h-.08)*u-th;if(hh>.2)k(1.2,hh,layang?1.35:w-.6,beton,s*(span/2+ramp*u),hh/2,0);}
  for(const zz of [-1,1]){
   const z0=zz*(w/2-.17);miring(.15,.12,rel,.84,z0);
   const n=Math.ceil(ramp/2);for(let i=0;i<=n;i++){const u=i/n,top=h-(h-.08)*u;k(.12,.82,.12,rel,s*(span/2+ramp*u),top+.41,z0);}
  }
 }
 for(const s of [-1,1]){const zz=s*(w/2-.17);k(span,.12,.15,rel,0,h+.84,zz);k(span,.12,.16,beton,0,h+.16,zz);for(let a=-span/2;a<=span/2+.01;a+=2)k(.12,.82,.12,rel,a,h+.41,zz);}
 for(let a=-span/2+1.25;a<span/2-.6;a+=3.1)k(1.45,.055,.12,marka,a,h+.105,0);
 add(grup,x,0,z,yaw);grup.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(grup);
 const world=(a,y,b)=>[x+Math.cos(yaw)*a+Math.sin(yaw)*b,y,z-Math.sin(yaw)*a+Math.cos(yaw)*b];
 return {grup,subjek:{at:[x,0,z],tinggi:b.max.y,lebar:Math.max(b.max.x-b.min.x,b.max.z-b.min.z)},jejak:[b.min.x,b.min.z,b.max.x,b.max.z],dek:{at:world(0,h+.08,0),tinggi:.9,lebar:w},ujungKiri:world(-span/2-ramp,0,0),ujungKanan:world(span/2+ramp,0,0),bentang:span,panjangRamp:ramp,lebar:w,tinggiDek:h+.08};
}
export function jembatanKota(x=0,z=0,o={}){return struktur(x,z,o,false);}
export function jalanLayang(x=0,z=0,o={}){return struktur(x,z,o,true);}
