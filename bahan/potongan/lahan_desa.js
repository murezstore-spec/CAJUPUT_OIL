// POTONGAN V3: lahan pertanian, jalur dan tanaman desa.
import { THREE, add, lam } from "../../kartun.js";
const mat=c=>lam("desa_"+c,()=>({color:c}));
const clamp=(v,d,a,b)=>Number.isFinite(v)?Math.max(a,Math.min(b,v)):d;
function rakit(x,z,o,buat){
 const grup=new THREE.Group(),arah=clamp(o.arah,0,-6.29,6.29);
 const mesh=(geo,c,a,y,b)=>{const m=new THREE.Mesh(geo,mat(c));m.position.set(a,y,b);grup.add(m);return m;};
 const box=(w,h,d,c,a,y,b)=>mesh(new THREE.BoxGeometry(w,h,d),c,a,y,b);
 const cyl=(r,h,c,a,y,b,r2=r,n=12)=>mesh(new THREE.CylinderGeometry(r2,r,h,n),c,a,y,b);
 const ball=(r,c,a,y,b)=>mesh(new THREE.IcosahedronGeometry(r,1),c,a,y,b);
 const line=(a,b,r,c)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),D=B.clone().sub(A);const m=mesh(new THREE.CylinderGeometry(r,r,D.length(),8),c,...A.clone().add(B).multiplyScalar(.5).toArray());m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),D.normalize());return m;};
 const plane=(w,d,c,a,b,y=.012)=>{const m=mesh(new THREE.PlaneGeometry(w,d),c,a,y,b);m.rotation.x=-Math.PI/2;return m;};
 const extra=buat({box,cyl,ball,line,plane,mesh,grup})||{};add(grup,x,0,z,arah);grup.traverse(m=>{if(m.geometry?.type==="PlaneGeometry")m.castShadow=false;});grup.updateMatrixWorld(true);
 const b=new THREE.Box3().setFromObject(grup),w=b.max.x-b.min.x,d=b.max.z-b.min.z;
 return {grup,subjek:{at:[(b.min.x+b.max.x)/2,Math.max(0,b.min.y),(b.min.z+b.max.z)/2],tinggi:Math.max(.1,b.max.y-b.min.y),lebar:Math.max(w,d)},jejak:[b.min.x,b.min.z,b.max.x,b.max.z],...extra};
}

export const INFO={jenis:"potongan",nama:"lahan_desa",versi:1};
export function jalanDesa(x=0,z=0,o={}){const L=clamp(o.panjang,38,6,56),W=clamp(o.lebar,4,2,8);return rakit(x,z,o,({plane})=>{plane(L,W,o.warna??"#c4a27a",0,0);for(const a of [-W*.28,W*.28])plane(L,.5,"#b19370",0,a,.016);});}
// Petak sawah dengan rumpun tiga daun yang dimodelkan sebagai satu mesh per rumpun.
export function petakSawah(x=0,z=0,o={}){const W=clamp(o.lebar,12,4,20),D=clamp(o.panjang,10,4,18),panen=o.panen===true;return rakit(x,z,o,({plane,box,mesh})=>{
 plane(W,D,panen?"#9a905d":"#8fae86",0,0);for(const a of [-1,1]){box(W,.22,.38,"#a98a5e",0,.11,a*D/2);box(.38,.22,D,"#a98a5e",a*W/2,.11,0);}
 const verts=[];const prisma=(A,B,C,d)=>{const Q=[A,B,C],R=Q.map(q=>q.map((v,i)=>v+d[i]));const tris=[[Q[0],Q[2],Q[1]],[R[0],R[1],R[2]]];for(let i=0;i<3;i++){let j=(i+1)%3;tris.push([Q[i],Q[j],R[j]],[Q[i],R[j],R[i]]);}for(const t of tris)for(const q of t)verts.push(...q);};for(let a=-W/2+.6;a<W/2-.45;a+=.9)for(let b=-D/2+.6;b<D/2-.45;b+=.9){const h=.38+.11*Math.sin(a*5+b*2);for(const s of [-1,1]){prisma([a-.055,.03,b-.03],[a+.055,.03,b-.03],[a+s*.18,h,b+.07],[0,0,.06]);prisma([a-.03,.03,b-.055],[a-.03,.03,b+.055],[a+s*.12-.03,h,b+s*.16],[.06,0,0]);}}
 const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(verts,3));g.computeVertexNormals();const m=mesh(g,panen?"#d3b85e":"#699a43",0,0,0);m.material=lam("desa_padi_"+panen,()=>({color:panen?"#d3b85e":"#699a43",side:THREE.DoubleSide}));
 });}
export function kebunSayur(x=0,z=0,o={}){const W=clamp(o.lebar,12,6,18),D=clamp(o.panjang,10,5,16);return rakit(x,z,o,({box,ball,plane})=>{plane(W,D,"#af8964",0,0);for(let a=-W/2+1;a<W/2-.5;a+=2){box(1.35,.24,D-.7,"#926e4e",a,.12,0);for(let b=-D/2+.8;b<D/2-.5;b+=1.4){ball(.28,"#6d9b48",a,.38,b);ball(.19,"#91bc60",a-.19,.34,b);ball(.19,"#80ab54",a+.19,.34,b);}}});}
export function kebunBuah(x=0,z=0,o={}){return rakit(x,z,o,({cyl,ball,plane})=>{plane(12,12,"#9cae69",0,0);for(const a of [-4,0,4])for(const b of [-4,0,4]){cyl(.16,2.2,"#8b694e",a,1.1,b);for(const [dx,dy,dz,r] of [[0,2.6,0,1.13],[-.7,2.2,.15,.8],[.65,2.2,-.1,.8]])ball(r,"#76a55d",a+dx,dy,b+dz);for(const [dx,dy,dz] of [[-.6,2.1,.65],[.6,2.35,.7],[0,2.9,.8]])ball(.16,"#edb257",a+dx,dy,b+dz);}});}
export function ladangJagung(x=0,z=0,o={}){return rakit(x,z,o,({plane,line,ball})=>{plane(12,10,"#ae885c",0,0);for(let a=-5;a<=5;a+=2)for(let b=-4;b<=4;b+=1.5){line([a,.04,b],[a,1.6,b],.055,"#7e9e48");for(const s of [-1,1])line([a,.7,b],[a+s*.39,1.02,b+.1],.09,"#80ae55");ball(.14,"#d9b956",a+.12,1.1,b);}});}
