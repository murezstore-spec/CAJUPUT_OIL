// POTONGAN V3: fasilitas kota. Bahan mandiri, tanpa aset luar.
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
export const INFO={jenis:"potongan",nama:"fasilitas_kota",versi:1};
export function airMancur(x=0,z=0,o={}){return rakit(x,z,0,({tabung,bola})=>{const r=angka(o.radius,2.4,1.5,4);tabung(r,.25,"#bdc0c1",0,.125,0);tabung(r-.22,.08,"#78b8d3",0,.29,0);tabung(.35,1.3,"#d1c6b5",0,.65,0);tabung(.8,.14,"#c6c8c7",0,1.35,0);tabung(.15,.5,"#b4e1ee",0,1.6,0);bola(.24,"#c2e4ee",0,1.9,0);});}
export function lapakPasar(x=0,z=0,o={}){return rakit(x,z,o.arah??0,({kotak,bola})=>{const c=o.warna??"#da8f72";for(const a of [-1.45,1.45])for(const b of [-.85,.85])kotak(.12,2.4,.12,"#9c7653",a,1.2,b);for(let i=0;i<6;i++){const m=kotak(.6,.12,2.1,i%2?"#eedcbd":c,-1.5+i*.6,2.45,0);m.rotation.x=.12;}kotak(2.8,.15,1.05,"#b88958",0,.95,.33);for(const a of [-1.15,1.15])kotak(.18,.9,.85,"#8c694c",a,.45,.33);for(let k=0;k<3;k++){const a=-.95+k*.94;kotak(.75,.2,.7,"#ad875c",a,1.12,.35);for(let i=0;i<3;i++)for(let j=0;j<2;j++)bola(.11,["#e2a357","#80ae68","#d57767"][k],a+(i-1)*.2,1.31,.25+j*.22);}});}
export function relKereta(x=0,z=0,o={}){const l=angka(o.panjang,45,10,56);return rakit(x,z,o.arah??0,({kotak,bidang})=>{bidang(l,2.4,"#8d8884",0,0);for(let a=-l/2+.35;a<l/2-.2;a+=.7)kotak(.2,.09,1.85,"#82674f",a,.045,0);for(const a of [-.64,.64])kotak(l,.12,.09,"#7b8795",0,.13,a);});}
export function peronKereta(x=0,z=0,o={}){const l=angka(o.panjang,36,10,50);return rakit(x,z,0,({bidang,kotak})=>{bidang(l,4.4,"#c5c2b8",0,0);bidang(l,.18,"#e8bd55",0,1.94,.02);for(const a of [-l/2+2,0,l/2-2])for(const b of [-1.7,1.7])kotak(.16,3.1,.16,"#667d8a",a,1.55,b);kotak(l,.2,4.5,"#90a8b3",0,3.2,0);});}
