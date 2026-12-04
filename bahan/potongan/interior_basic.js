// Interior modular tanpa aset luar; sisi +z terbuka.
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

export const INFO={jenis:"potongan",nama:"interior_basic",versi:1};
export function ruangTerbuka(x=0,z=0,o={}){const w=ukuran(o.lebar,16,8,24),d=ukuran(o.panjang,12,6,18),h=4;return rakit(x,z,o,({box,bidang})=>{bidang(w,d,o.lantai??"#c9b59e",0,0,.018);box(w,h,.18,o.dinding??"#ddd7c4",0,h/2,-d/2);for(const a of [-1,1])box(.18,h,d,o.dinding??"#ddd7c4",a*w/2,h/2,0);box(3.2,1.8,.08,"#9fc3cf",0,2.55,-d/2+.14);for(const a of [-1,1])box(.12,1.9,.11,"#e2d6bf",a*1.6,2.55,-d/2+.19);box(3.3,.13,.14,"#e2d6bf",0,2.55,-d/2+.19);});}
export function mejaInterior(x=0,z=0,o={}){const w=ukuran(o.lebar,2.5,1.2,6),d=ukuran(o.panjang,1.25,.7,2.5),h=ukuran(o.tinggi,.95,.7,1.3);return rakit(x,z,o,({box})=>{box(w,.13,d,o.warna??"#b28d69",0,h,0);for(const a of [-1,1])for(const b of [-1,1])box(.13,h,.13,"#8f7462",a*(w/2-.18),h/2,b*(d/2-.18));});}
export function kursiInterior(x=0,z=0,o={}){return rakit(x,z,o,({box})=>{box(.72,.12,.72,o.warna??"#9baa99",0,.64,0);for(const a of [-1,1])for(const b of [-1,1])box(.1,.58,.1,"#8f7967",a*.27,.29,b*.27);box(.72,.68,.13,o.warna??"#9baa99",0,1,-.31);});}
export function lemariInterior(x=0,z=0,o={}){return rakit(x,z,o,({box})=>{box(2.2,2.7,.85,o.warna??"#ba9b7d",0,1.35,0);for(const a of [-1,1]){box(.99,2.45,.12,"#d0b598",a*.52,1.35,.48);box(.08,.38,.09,"#91857b",a*.18,1.35,.57);}});}
export function ranjangInterior(x=0,z=0,o={}){return rakit(x,z,o,({box})=>{box(2.4,.35,3.5,"#a58b76",0,.36,0);box(2.35,.32,3.45,"#e8dfcb",0,.69,0);box(2.4,1.2,.18,"#ac937d",0,.8,-1.65);box(2.25,.13,2.1,o.warna??"#91b2b7",0,.91,.55);for(const a of [-1,1])box(.95,.18,.65,"#ede6d8",a*.56,.94,-1.05);});}
export function sofaInterior(x=0,z=0,o={}){return rakit(x,z,o,({box})=>{const c=o.warna??"#9ba7b4";box(3.1,.38,1.15,c,0,.37,0);box(3.1,.95,.27,c,0,1.03,-.48);for(const a of [-1,1]){box(.31,.65,1.15,c,a*1.4,.78,0);box(1.23,.22,.86,"#bcc5cb",a*.63,.65,.04);}});}
export function kabinetDapur(x=0,z=0,o={}){return rakit(x,z,o,({box,cyl})=>{box(4.6,1.03,1.2,"#baa387",0,.515,0);box(4.75,.14,1.3,"#d8d3c5",0,1.1,0);for(let i=0;i<4;i++){box(1.02,.77,.08,"#d4bda4",-1.7+i*1.13,.55,.63);box(.36,.07,.09,"#8b827d",-1.7+i*1.13,.79,.7);}for(const a of [-.48,.48])cyl(.28,.06,"#686575",a-1.25,1.21,0);box(1.25,.07,.78,"#9caeb5",1.3,1.19,0);box(.08,.47,.08,"#a8b4b7",1.3,1.44,-.31);box(.08,.08,.35,"#a8b4b7",1.3,1.67,-.18);});}
export function papanInterior(x=0,z=0,o={}){return rakit(x,z,o,({box})=>{box(4,.18, .2,"#a48c73",0,3.05,0);box(4,1.85,.13,o.warna??"#839b8e",0,2.1,0);for(const a of [-1,1])box(.16,2.1,.16,"#a48c73",a*2,2.12,0);box(4.2,.15,.25,"#a48c73",0,1.13,0);});}
export function alatLabInterior(x=0,z=0,o={}){return rakit(x,z,o,({box,cyl,ball})=>{box(3.5,.14,1.25,"#aeb2b3",0,1,0);for(const a of [-1,1])for(const b of [-1,1])box(.14,.93,.14,"#8c9699",a*1.5,.465,b*.46);for(const [a,c] of [[-1.1,"#a3c9b8"],[.2,"#c0a7c8"],[1.1,"#d2b58b"]]){cyl(.23,.5,c,a,1.32,0,.14);cyl(.1,.24,"#bac9cc",a,1.67,0);}});}
export function monitorInterior(x=0,z=0,o={}){return rakit(x,z,o,({box})=>{box(.7,.15,.4,"#7d7f8b",0,.075,0);box(.12,.48,.12,"#8a8994",0,.35,0);box(1.2,.82,.16,"#6b7181",0,.88,0);box(1.06,.66,.05,"#a8c6ce",0,.88,.11);});}
