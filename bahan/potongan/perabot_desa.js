// POTONGAN V3: perabot, pagar, pesisir dan vegetasi desa.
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

export const INFO={jenis:"potongan",nama:"perabot_desa",versi:1};
export function sumurDesa(x=0,z=0,o={}){return rakit(x,z,o,({cyl,box,line})=>{const r=1;for(let i=0;i<14;i++){const a=i*Math.PI*2/14;box(.46,.85,.37,"#a09b8f",Math.sin(a)*r,.425,Math.cos(a)*r).rotation.y=a;}cyl(.77,.06,"#7199a4",0,.17,0);for(const a of [-1.3,1.3])box(.18,2.6,.18,"#94704d",a,1.3,0);box(2.9,.18,.2,"#96714e",0,2.5,0);line([0,2.4,0],[0,.92,0],.035,"#88704c");cyl(.24,.34,"#c1a078",0,1.05,0);});}
export function pagarBambu(x=0,z=0,o={}){const L=clamp(o.panjang,10,2,30);return rakit(x,z,o,({cyl,line})=>{for(let a=-L/2;a<=L/2+.01;a+=.7)cyl(.055,1.1,"#af9e5a",a,.55,0);for(const h of [.32,.86])line([-L/2,h,0],[L/2,h,0],.065,"#c8ad69");});}
export function pohonKelapa(x=0,z=0,o={}){const h=clamp(o.tinggi,5.6,3,8);return rakit(x,z,o,({cyl,ball,mesh})=>{cyl(.19,h,"#98784f",0,h/2,0,.13);for(let i=0;i<8;i++){let a=i*Math.PI/4,r=2.05;const u=[Math.cos(a),Math.sin(a)],v=[-u[1],u[0]],q=[];for(const [d,y,w] of [[0,h,.18],[.8,h+.42,.41],[1.5,h+.04,.31],[r,h-.73,.045]])q.push([d*u[0]+w*v[0],y,d*u[1]+w*v[1]],[d*u[0]-w*v[0],y,d*u[1]-w*v[1]]);const g=new THREE.BufferGeometry();const pts=[],top=q.map(v=>[v[0],v[1]+.035,v[2]]),bottom=q.map(v=>[v[0],v[1]-.035,v[2]]),tri=(a,b,c)=>pts.push(...a,...b,...c);for(let j=0;j<6;j+=2){for(const [A,B,C] of [[j,j+1,j+2],[j+1,j+3,j+2]]){tri(top[A],top[B],top[C]);tri(bottom[A],bottom[C],bottom[B]);}for(const [A,B] of [[j,j+2],[j+1,j+3]]){tri(top[A],bottom[A],bottom[B]);tri(top[A],bottom[B],top[B]);}}for(const [A,B] of [[0,1],[6,7]]){tri(top[A],bottom[A],bottom[B]);tri(top[A],bottom[B],top[B]);}g.setAttribute("position",new THREE.Float32BufferAttribute(pts,3));g.computeVertexNormals();const m=mesh(g,"#5f9c59",0,0,0);m.material=lam("desa_kelapa_daun",()=>({color:"#5f9c59",side:THREE.DoubleSide}));}for(const a of [-.27,.23])ball(.23,"#a58c52",a,h-.25,.25);});}
export function perahuNelayan(x=0,z=0,o={}){return rakit(x,z,o,({mesh,box,line})=>{const L=5.2,W=1.65,S=new THREE.Shape();S.moveTo(-L/2,0);S.quadraticCurveTo(-1.1,-W/2,0,-W/2);S.quadraticCurveTo(1.1,-W/2,L/2,0);S.quadraticCurveTo(1.1,W/2,0,W/2);S.quadraticCurveTo(-1.1,W/2,-L/2,0);const m=mesh(new THREE.ExtrudeGeometry(S,{depth:.43,bevelEnabled:false}),"#a16f4c",0,.49,0);m.rotation.x=Math.PI/2;box(2.8,.12,1.22,"#d2a878",0,.52,0);for(const a of [-.95,.95])box(.22,.12,1.42,"#885e43",a,.65,0);for(const b of [-1.7,1.7]){line([-1.5,.18,b],[1.5,.18,b],.12,"#ba936a");for(const a of [-1.1,1.1])line([a,.62,0],[a,.2,b],.075,"#b99568");}});}
export function dermagaKayu(x=0,z=0,o={}){return rakit(x,z,o,({box,cyl})=>{for(let b=-3.6;b<=3.6;b+=.4)box(2.5,.16,.38,"#a98560",0,.48,b);for(const a of [-1,1])for(const b of [-3.5,0,3.5])cyl(.13,.52,"#795a42",a,.26,b);});}
export function tumpukanJerami(x=0,z=0,o={}){return rakit(x,z,o,({cyl,line})=>{cyl(1.2,1.05,"#d1ad60",0,.525,0,.94);cyl(.94,.8,"#d8bb71",0,1.45,0,.13);for(let i=0;i<12;i++){const a=i*Math.PI/6;line([Math.cos(a)*1.2,.2,Math.sin(a)*1.2],[Math.cos(a)*.96,1.05,Math.sin(a)*.96],.03,"#b79355");}});}
