// BANGUNAN V3: pabrik. Bahan mandiri, tanpa aset luar.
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
export const INFO={jenis:"bangunan",nama:"pabrik",versi:1};
export function pabrik(x=0,z=0,o={}){return rakit(x,z,0,({kotak,tabung,bola,grup})=>{kotak(15,5.5,10,o.dinding??"#c4b9a6",0,2.75,-5);for(let i=0;i<3;i++){const a=-5+i*5;const sh=new THREE.Shape();sh.moveTo(-2.5,0);sh.lineTo(2.5,0);sh.lineTo(2.5,1.7);sh.closePath();meshAtap(sh,a);function meshAtap(s,x0){const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:10,bevelEnabled:false}),mat("#8194a0"));m.position.set(x0,5.5,-10);grup.add(m);}}kotak(4,3.6,.15,"#7a858b",0,1.8,.08);for(let i=0;i<7;i++)kotak(3.8,.09,.1,"#a7b1b2",0,.35+i*.45,.18);for(const a of [-5,5]){kotak(2.7,1.6,.15,"#9cc6d3",a,3.7,.1);tabung(.65,9,"#b88b77",a,4.5,-8,.48);for(const y of [6,8])tabung(.66,.45,"#e4d6c2",a,y,-8);}return {pintu:[x,z],teras:[x,0,z+.5],depanZ:z,lebar:15};});}
