// Elemen bentang alam modular.
import {THREE,add,lam} from "../../kartun.js";
const mat=c=>lam("basic_"+c,()=>({color:c}));
function rakit(x,z,o,buat){const grup=new THREE.Group();
 const mesh=(g,c,a,y,b)=>{const m=new THREE.Mesh(g,mat(c));m.position.set(a,y,b);grup.add(m);return m;};
 const box=(w,h,d,c,a,y,b)=>mesh(new THREE.BoxGeometry(w,h,d),c,a,y,b);
 const cyl=(r,h,c,a,y,b,r2=r,n=12)=>mesh(new THREE.CylinderGeometry(r2,r,h,n),c,a,y,b);
 const ball=(r,c,a,y,b)=>mesh(new THREE.IcosahedronGeometry(r,1),c,a,y,b);
 const bidang=(w,d,c,a,b,y=.018)=>{const m=mesh(new THREE.PlaneGeometry(w,d),c,a,y,b);m.rotation.x=-Math.PI/2;return m;};
 buat({mesh,box,cyl,ball,bidang,grup});add(grup,x,0,z,Number.isFinite(o.arah)?o.arah:0);grup.traverse(m=>{if(m.geometry?.type==="PlaneGeometry")m.castShadow=false;});grup.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(grup);return {grup,subjek:{at:[(b.min.x+b.max.x)/2,Math.max(0,b.min.y),(b.min.z+b.max.z)/2],tinggi:Math.max(.1,b.max.y-b.min.y),lebar:Math.max(b.max.x-b.min.x,b.max.z-b.min.z)},jejak:[b.min.x,b.min.z,b.max.x,b.max.z]};}
const ukuran=(v,d,a,b)=>Number.isFinite(v)?Math.min(b,Math.max(a,v)):d;

export const INFO={jenis:"potongan",nama:"bentang_alam_basic",versi:1};
export function pohonHutan(x=0,z=0,o={}){const h=ukuran(o.tinggi,6,3,9);return rakit(x,z,o,({cyl,ball})=>{cyl(.24,h*.78,"#8e6a51",0,h*.39,0,.14);for(const [a,y,b,r] of [[0,.78,0,.30],[-.17,.67,.02,.21],[.19,.68,-.04,.21],[0,.94,0,.24]])ball(r*h,"#648d67",a*h,y*h,b*h);});}
export function batuAlam(x=0,z=0,o={}){const r=ukuran(o.radius,1,0.3,3);return rakit(x,z,o,({ball})=>{const m=ball(r,o.warna??"#999389",0,r*.62,0);m.scale.set(1.15,.65,.87);m.rotation.y=.6;});}
export function gunungAlam(x=0,z=0,o={}){const r=ukuran(o.radius,10,4,15),h=ukuran(o.tinggi,14,6,22);return rakit(x,z,o,({mesh})=>{const m=mesh(new THREE.ConeGeometry(r,h,9,3),o.warna??"#83998a",0,h/2,0);m.scale.z=.82;const top=mesh(new THREE.ConeGeometry(r*.26,h*.26,9),o.salju?"#dedfd6":"#a6a69c",0,h*.87,0);top.scale.z=.82;});}
export function airAlam(x=0,z=0,o={}){const w=ukuran(o.lebar,28,4,52),d=ukuran(o.panjang,15,3,48);return rakit(x,z,o,({bidang})=>{bidang(w,d,o.warna??"#79aebd",0,0,.018);for(let i=0;i<7;i++){const b=-d/2+(i+.5)*d/7;for(let j=0;j<4;j++){const a=-w/2+(j+.5)*w/4;bidang(w*.12,.13,"#a9ccd0",a+(i%2?.16:-.16)*w/4,b,.024);}}});}
export function pasirAlam(x=0,z=0,o={}){const r=ukuran(o.radius,7,2,11),h=ukuran(o.tinggi,2.8,1,5);return rakit(x,z,o,({ball})=>{const m=ball(r,"#d4b782",0,h*.35,0);m.scale.set(1,h/r,.70);});}
export function mulutGua(x=0,z=0,o={}){return rakit(x,z,o,({box,ball})=>{for(const a of [-5,5]){const m=ball(4.6,"#8e8985",a,3,-1);m.scale.set(.7,1.2,1.05);}box(7.8,2.8,6,"#92908b",0,7,-1);for(const a of [-4,-2,0,2,4]){const m=ball(2.5,"#a19c91",a,7.1,-1);m.scale.set(1,.76,1);}box(6.8,4.9,.65,"#5b5864",0,2.45,-5.3);});}
