// BANGUNAN V3: stasiun. Bahan mandiri, tanpa aset luar.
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
export const INFO={jenis:"bangunan",nama:"stasiun",versi:1};
export function stasiun(x=0,z=0,o={}){return rakit(x,z,0,({kotak,tabung,bola,grup})=>{kotak(14,4.7,6,o.dinding??"#e0d2b8",0,2.35,-3);kotak(14.5,.27,6.5,"#85969e",0,4.85,-3);kotak(5.1,3,.18,"#8db5c5",0,1.5,.12);for(const a of [-1.6,0,1.6])kotak(.12,3,.1,"#6c7f85",a,1.5,.25);for(const a of [-4.8,4.8])kotak(2.8,1.8,.15,"#a5ced7",a,2.4,.1);kotak(13.6,.22,2.5,"#718a9b",0,3.55,1.12);for(const a of [-6.2,6.2])kotak(.19,3.5,.19,"#667985",a,1.75,2.1);const jam=tabung(.47,.12,"#f1e6c8",0,4.2,.19);jam.rotation.x=Math.PI/2;kotak(.08,.31,.08,"#596674",0,4.28,.28);kotak(.26,.08,.08,"#596674",.09,4.2,.28);return {pintu:[x,z],teras:[x,0,z+1.3],depanZ:z,lebar:14.5};});}
