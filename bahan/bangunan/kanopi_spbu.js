// BANGUNAN V3: kanopi SPBU generik, struktur saja. Depan +z, meluas ke -z.
import { THREE, add, lam } from "../../kartun.js";
export const INFO={jenis:"bangunan",nama:"kanopi_spbu",versi:1};
export function kanopiSpbu(x=0,z=0,o={}){
 const g=new THREE.Group(),mat=c=>lam("infra_"+c,()=>({color:c}));
 const k=(w,h,d,c,a,b,e)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(a,b,e);g.add(m);return m;};
 const w=12,d=7,h=4.5,col=o.warna??"#c86b5a";
 for(const a of [-5.35,5.35])for(const b of [-.65,-6.35]){k(.58,.18,.58,"#b5b4ac",a,.09,b);k(.32,h,.32,"#bfc8cb",a,h/2,b);k(.55,.55,.55,col,a,.48,b);}
 k(w,.35,d,"#e3e0d8",0,h+.175,-d/2);k(w,.42,.12,col,0,h+.35,-.06);k(w,.42,.12,col,0,h+.35,-d+.06);for(const a of [-1,1])k(.12,.42,d,col,a*(w/2-.06),h+.35,-d/2);
 const lamps=[];for(const a of [-3,0,3])for(const b of [-2,-5])lamps.push(k(.7,.075,.26,"#e2d6ac",a,h-.035,b));
 const nyala=lam("infra_kanopi_nyala",()=>({color:"#eee1b8",emissive:"#f6dd9e",emissiveIntensity:1.1})),mati=mat("#e2d6ac");
 const lampu=on=>lamps.forEach(m=>m.material=on?nyala:mati);lampu(o.lampu===true);
 add(g,x,0,z);g.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(g);
 return {grup:g,subjek:{at:[x,0,z-d/2],tinggi:b.max.y,lebar:w},jejak:[b.min.x,b.min.z,b.max.x,b.max.z],pintu:[x,z],teras:[x,0,z],depanZ:z,lebar:w,lampu};
}
