// POTONGAN V3: kendaraan statis. Bahan mandiri, tanpa aset luar.
import { THREE, add, lam } from "../../kartun.js";
const mat=(c)=>lam("kota_"+c,()=>({color:c}));
function rakit(x,z,arah,bangun){
 const grup=new THREE.Group();
 const mesh=(geo,col,a,b,c)=>{const m=new THREE.Mesh(geo,mat(col));m.position.set(a,b,c);grup.add(m);return m;};
 const kotak=(w,h,d,col,a,b,c)=>mesh(new THREE.BoxGeometry(w,h,d),col,a,b,c);
 const tabung=(r,h,col,a,b,c,r2=r)=>mesh(new THREE.CylinderGeometry(r2,r,h,16),col,a,b,c);
 const bola=(r,col,a,b,c)=>mesh(new THREE.IcosahedronGeometry(r,1),col,a,b,c);
 const bidang=(w,d,col,a,c,y=.012)=>{const m=mesh(new THREE.PlaneGeometry(w,d),col,a,y,c);m.rotation.x=-Math.PI/2;return m;};
 const extra=bangun({kotak,tabung,bola,bidang,grup})||{};add(grup,x,0,z,arah);grup.traverse(m=>{if(m.geometry?.type==="PlaneGeometry")m.castShadow=false;});grup.updateMatrixWorld(true);
 const b=new THREE.Box3().setFromObject(grup),w=b.max.x-b.min.x,d=b.max.z-b.min.z;
 return {grup,subjek:{at:[(b.min.x+b.max.x)/2,Math.max(0,b.min.y),(b.min.z+b.max.z)/2],tinggi:Math.max(.1,b.max.y-b.min.y),lebar:Math.max(w,d)},jejak:[b.min.x,b.min.z,b.max.x,b.max.z],...extra};
}
const angka=(v,d,min,max)=>Number.isFinite(v)?Math.max(min,Math.min(max,v)):d;
export const INFO={jenis:"potongan",nama:"kendaraan_statis",versi:1};
function roda(tabung,x,z,r,w){const a=tabung(r,w,"#41454f",x,r,z);a.rotation.x=Math.PI/2;const b=tabung(r*.48,w+.08,"#aeb7bc",x,r,z);b.rotation.x=Math.PI/2;}
export function mobilStatis(x=0,z=0,o={}){return rakit(x,z,o.arah??0,({kotak,tabung})=>{const c=o.warna??"#d77b68";kotak(4.2,.67,1.74,c,0,.67,0);kotak(2.35,.64,1.66,"#9ac7dc",-.17,1.32,0);kotak(2.48,.12,1.76,c,-.17,1.7,0);for(const a of [-1.3,1.3])for(const b of [-.88,.88])roda(tabung,a,b,.36,.25);for(const b of [-.57,.57]){kotak(.12,.25,.34,"#f2dfaa",2.12,.83,b);kotak(.12,.2,.34,"#b85c62",-2.12,.83,b);}for(const b of [-.85,.85])kotak(.09,.54,.1,c,-.17,1.32,b);});}
export function busStatis(x=0,z=0,o={}){return rakit(x,z,o.arah??0,({kotak,tabung})=>{const c=o.warna??"#70a9a2";kotak(8.2,2.65,2.4,c,0,1.65,0);kotak(8.3,.15,2.45,"#e3dccc",0,3.05,0);for(const a of [-2.7,2.7])for(const b of [-1.19,1.19])roda(tabung,a,b,.52,.32);for(const b of [-1.23,1.23]){for(let i=0;i<5;i++)kotak(1.28,1,.08,"#a2ccdf",-2.9+i*1.45,2.26,b);kotak(8,.18,.09,"#e2d5ad",0,1.38,b);}kotak(.09,1.1,2,"#99c5d9",4.14,2.3,0);for(const b of [-.85,.85])kotak(.12,.23,.33,"#f4e0aa",4.18,.88,b);});}
export function keretaStatis(x=0,z=0,o={}){return rakit(x,z,o.arah??0,({kotak,tabung})=>{const c=o.warna??"#d4d4c7";for(const off of [-5,5]){kotak(9.5,2.7,2.75,c,off,1.95,0);kotak(9.6,.17,2.78,"#6d879b",off,3.38,0);for(const a of [-3.25,3.25])for(const b of [-.69,.69])roda(tabung,off+a,b,.55,.18);for(const b of [-1.4,1.4]){for(let i=0;i<5;i++)kotak(1.3,1.08,.07,"#91bcd0",off-3.5+i*1.75,2.5,b);kotak(9.4,.24,.08,"#d58662",off,1.37,b);}}kotak(.6,.24,.55,"#606875",0,.95,0);});}
