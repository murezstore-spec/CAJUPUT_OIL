// POTONGAN V3: jalan kota. Bahan mandiri, tanpa aset luar.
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
export const INFO={jenis:"potongan",nama:"jalan_kota",versi:1};
/** Jalan memanjang sumbu x; arah radian. Trotoar dan marka rata tanah untuk gerak pemeran. */
export function jalanKota(x=0,z=0,o={}){
 const p=angka(o.panjang,36,8,56),l=angka(o.lebar,7,4,12),t=angka(o.trotoar,2.4,1.6,4),arah=angka(o.arah,0,-Math.PI*2,Math.PI*2);
 return rakit(x,z,arah,({bidang})=>{
  bidang(p,l,"#626775",0,0);for(const s of [-1,1]){bidang(p,t,"#bfb8ab",0,s*(l+t)/2);bidang(p,.16,"#e5dac4",0,s*(l/2+.08),.019);for(let i=-p/2+1;i<p/2-.2;i+=2)bidang(.045,t-.3,"#a7a39f",i,s*(l+t)/2,.018);}
  for(let a=-p/2+1.6;a<p/2-1;a+=4)bidang(1.8,.13,"#f3e4bb",a,0,.022);
 });
}
/** Persimpangan 4 arah, marka zebra dan pulau trotoar sudut. */
export function persimpanganKota(x=0,z=0,o={}){
 const p=angka(o.panjang,44,20,56),l=angka(o.lebar,8,6,12),t=2.8;
 return rakit(x,z,0,({bidang})=>{
  bidang(p,l,"#626775",0,0);for(const s of [-1,1]){bidang(l,(p-l)/2,"#626775",0,s*(p+l)/4);for(const a of [-1,1]){bidang((p-l)/2,t,"#c3bbae",a*(p+l)/4,s*(l+t)/2);bidang(t,(p-l)/2-t,"#c3bbae",s*(l+t)/2,a*((p+l)/4+t/2));}}
  for(const s of [-1,1]){for(let a=l/2+4;a<p/2-1;a+=4){bidang(1.7,.12,"#f3e4bb",s*a,0,.022);bidang(.12,1.7,"#f3e4bb",0,s*a,.022);}for(let a=-l/2+.7;a<l/2-.4;a+=.8){bidang(2.2,.4,"#f4eee3",s*(l/2+1.6),a,.022);bidang(.4,2.2,"#f4eee3",a,s*(l/2+1.6),.022);}}
 });
}
