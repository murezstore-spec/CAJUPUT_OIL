// BANGUNAN V3: ruko. Bahan mandiri, tanpa aset luar.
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
export const INFO={jenis:"bangunan",nama:"ruko",versi:1};
export function ruko(x=0,z=0,o={}){return rakit(x,z,0,({kotak,tabung,bola,grup})=>{const c=o.dinding??"#e3cead";kotak(6,6.2,5,c,0,3.1,-2.5);kotak(6.25,.24,5.25,"#788a91",0,6.32,-2.5);kotak(5.6,.6,.22,o.aksen??"#8bb4aa",0,3.05,.14);for(const a of [-1.5,1.5]){kotak(2.5,1.8,.15,"#8ca8b5",a,4.65,.08);kotak(.09,1.8,.16,"#d9e1da",a,4.65,.18);}for(const a of [-1.7,1.7])kotak(2.1,2.25,.14,"#a6ccda",a,1.35,.1);kotak(.95,2.5,.2,"#6e8492",0,1.25,.15);kotak(6.3,.19,1.45,o.aksen??"#8bb4aa",0,2.85,.73);for(let i=0;i<6;i++)kotak(.55,.1,.12,"#e5d9bf",-2.5+i,2.82,1.44);return {pintu:[x,z],teras:[x,0,z+.9],depanZ:z,lebar:6.3};});}
