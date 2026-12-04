// BANGUNAN V3: struktur desa tanpa halaman atau tanah. Muka +z.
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

export const INFO={jenis:"bangunan",nama:"bangunan_desa",versi:1};
function bangun(x,z,o,jenis){const dims={gubuk:[3.5,3,2.5],kandang:[7,4.5,3],lumbung:[4,4,3],warung:[5,3.7,3]}[jenis], [w,d,h]=dims;return rakit(x,z,{...o,arah:0},({box,cyl,mesh,grup})=>{
 const kayu=o.warna??"#b18c62",atap=o.atap??"#977457",r=.95,cy=-d/2;
 const tertutup=jenis==="lumbung"||jenis==="warung";
 for(const a of [-w/2+.17,w/2-.17])for(const b of [-d+.17,-.17])box(.22,h,.22,"#8a6848",a,h/2,b);
 if(tertutup){box(w,h,.18,kayu,0,h/2,-d+.09);for(const a of [-w/2+.09,w/2-.09])box(.18,h,d,kayu,a,h/2,cy);if(jenis==="lumbung"){box(w,h,.18,kayu,0,h/2,-.09);box(1.25,2.05,.12,"#886346",0,1.025,.06);box(w,.17,d,"#a58c6b",0,.085,cy);}else{box(w,.98,.18,kayu,0,.49,-.09);box(w,.17,.55,"#966c48",0,1.02,.11);for(const a of [-1.35,1.35])box(.8,.85,.3,"#c9a975",a,.5,-1);}}
 else if(jenis==="kandang"){for(const a of [-w/2+.15,w/2-.15]){for(const y of [.45,1.15])box(.12,.13,d,"#ac8e5d",a,y,cy);}for(const y of [.45,1.15])box(w,.13,.12,"#ac8e5d",0,y,-d+.1);for(const a of [-1,1]){box(w/2-.95,.13,.12,"#ac8e5d",a*(w/4+.47),.5,0);box(w/2-.95,.13,.12,"#ac8e5d",a*(w/4+.47),1.1,0);}box(2.5,.48,.65,"#aa8556",0,.24,-d+.65);}
 else{box(w,.18,d,"#ac8a62",0,.09,cy);box(2.4,.18,.65,"#a07c55",0,.56,-d+.5);for(const a of [-.9,.9])box(.12,.56,.12,"#8a6848",a,.28,-d+.5);}
 const half=d/2+.38,sl=Math.hypot(half,r);for(const a of [-1,1]){box(w+.65,.18,sl,atap,0,h+r/2,cy+a*half/2).rotation.x=a*Math.atan2(r,half);for(let i=1;i<=3;i++){const u=i/4;box(w+.66,.08,.1,"#a98a66",0,h+r*u+.10,cy+a*half*(1-u)).rotation.x=a*Math.atan2(r,half);}}box(w+.75,.21,.24,atap,0,h+r,cy);
 if(tertutup){const S=new THREE.Shape();S.moveTo(-d/2,0);S.lineTo(d/2,0);S.lineTo(0,r*d/(2*half));S.closePath();for(const a of [-1,1]){const m=mesh(new THREE.ExtrudeGeometry(S,{depth:.14,bevelEnabled:false}),kayu,a*w/2-.07,h,cy);m.rotation.y=Math.PI/2;}}
 return {pintu:[x,z],teras:[x,0,z+.55],depanZ:z,lebar:w};});}
export const gubukSawah=(x=0,z=0,o={})=>bangun(x,z,o,"gubuk");
export const kandangTernak=(x=0,z=0,o={})=>bangun(x,z,o,"kandang");
export const lumbungPadi=(x=0,z=0,o={})=>bangun(x,z,o,"lumbung");
export const warungDesa=(x=0,z=0,o={})=>bangun(x,z,o,"warung");
