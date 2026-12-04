// POTONGAN V3: pompa bahan bakar generik, tanpa merek. Geometri statis.
import { THREE, add, lam } from "../../kartun.js";
export const INFO={jenis:"potongan",nama:"pompa_spbu",versi:1};
export function pompaSpbu(x=0,z=0,o={}){
 const g=new THREE.Group(),mat=c=>lam("infra_"+c,()=>({color:c}));
 const mesh=(geo,col,x,y,z)=>{const m=new THREE.Mesh(geo,mat(col));m.position.set(x,y,z);g.add(m);return m;};
 const k=(w,h,d,col,x,y,z)=>mesh(new THREE.BoxGeometry(w,h,d),col,x,y,z);
 const c=o.warna??"#c86b5a";
 k(1.6,.13,1.12,"#b8b3a9",0,.065,0);k(1.1,1.55,.64,"#e7e1d6",0,.905,0);k(1.15,.17,.69,c,0,1.72,0);k(1.12,.2,.65,c,0,.32,0);
 for(const s of [-1,1]){k(.84,.48,.07,"#4e5f68",0,1.35,s*.35);k(.63,.22,.06,"#a9d1c6",0,1.41,s*.409);for(let i=0;i<3;i++)k(.1,.075,.055,"#c7b9a1",-.22+i*.22,1.2,s*.414);k(.55,.2,.065,c,0,.82,s*.35);}
 const pts=[[.55,1.4,0],[.82,1.24,0],[.91,.68,0],[.83,.35,0],[.65,.38,.05],[.64,.84,.11]];
 for(let i=1;i<pts.length;i++){const a=new THREE.Vector3(...pts[i-1]),b=new THREE.Vector3(...pts[i]),d=b.clone().sub(a),m=mesh(new THREE.CylinderGeometry(.039,.039,d.length()+.015,10),"#50545e",...a.clone().add(b).multiplyScalar(.5).toArray());m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());}
 k(.13,.22,.15,"#608c79",.65,.91,.11);
 add(g,x,0,z,Number.isFinite(o.arah)?o.arah:0);g.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(g);
 return {grup:g,subjek:{at:[x,0,z],tinggi:b.max.y,lebar:Math.max(b.max.x-b.min.x,b.max.z-b.min.z)},jejak:[b.min.x,b.min.z,b.max.x,b.max.z]};
}
