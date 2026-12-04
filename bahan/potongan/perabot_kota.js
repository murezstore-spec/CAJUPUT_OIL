// POTONGAN V3: perabot kota. Bahan mandiri, tanpa aset luar.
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
export const INFO={jenis:"potongan",nama:"perabot_kota",versi:1};
export function lampuJalan(x=0,z=0,o={}){return rakit(x,z,o.arah??0,({kotak,tabung})=>{const h=angka(o.tinggi,4.5,2.8,6);tabung(.23,.2,"#9b9da3",0,.1,0);tabung(.09,h,"#626d7d",0,h/2,0);kotak(.13,.13,1.05,"#626d7d",0,h,.47);const a=kotak(.42,.16,.7,"#586576",0,h,.97);const b=kotak(.31,.07,.55,"#f0dba6",0,h-.1,.97);const mati=mat("#f0dba6"),nyala=lam("kota_lampu_jalan_nyala",()=>({color:"#f4dfa0",emissive:"#ffe1a2",emissiveIntensity:1.4}));const lampu=(on)=>{b.material=on?nyala:mati;};lampu(o.lampu===true);return {lampu};});}
export function lampuLaluLintas(x=0,z=0,o={}){return rakit(x,z,o.arah??0,({kotak,tabung})=>{tabung(.21,.18,"#969da5",0,.09,0);tabung(.1,3.2,"#66717e",0,1.6,0);kotak(.55,1.3,.36,"#444954",0,3.42,0);const warna=["#e7675c","#efc25d","#6dbc80"],nama=["merah","kuning","hijau"];const bulb=warna.map((c,i)=>{const m=tabung(.17,.11,c,0,3.83-i*.4,.23);m.rotation.x=Math.PI/2;kotak(.42,.1,.29,"#444954",0,4.01-i*.4,.28);return m;});const lampu=(on)=>{const k=typeof on==="string"?on:o.warna??"merah";bulb.forEach((m,i)=>m.material=k===nama[i]&&on!==false?lam("kota_tl_"+nama[i],()=>({color:warna[i],emissive:warna[i],emissiveIntensity:1.2})):mat(["#85545a","#877654","#476d5c"][i]));};lampu(o.warna??"merah");return {lampu};});}
export function bangkuKota(x=0,z=0,o={}){return rakit(x,z,o.arah??0,({kotak})=>{const c=o.warna??"#b9875e";for(const a of [-.72,.72]){kotak(.13,.43,.57,"#596675",a,.215,0);kotak(.12,.85,.12,"#596675",a,.425,-.26);}for(let i=0;i<3;i++)kotak(1.8,.1,.17,c,0,.49,-.17+i*.18);for(let i=0;i<2;i++)kotak(1.8,.16,.1,c,0,.68+i*.18,-.31);});}
export function tempatSampahKota(x=0,z=0,o={}){return rakit(x,z,o.arah??0,({kotak,tabung})=>{tabung(.25,.84,o.warna??"#5b9e87",0,.42,0);tabung(.29,.12,"#536b70",0,.87,0);kotak(.29,.09,.14,"#414b55",0,.94,0);});}
export function halteKota(x=0,z=0,o={}){return rakit(x,z,o.arah??0,({kotak})=>{const c=o.warna??"#7293a8";for(const a of [-1.8,1.8])for(const b of [-.7,.7])kotak(.12,2.8,.12,"#657681",a,1.4,b);kotak(4,.2,1.9,c,0,2.88,0);kotak(3.6,1.7,.09,"#a6cbd7",0,1.5,-.7);kotak(3,.13,.47,"#d1aa7c",0,.5,-.25);for(const a of [-1.2,1.2])kotak(.14,.44,.35,"#657681",a,.22,-.25);kotak(.45,.55,.12,"#e6d49e",1.55,2.35,.84);});}
