// POTONGAN V3: utilitas kota/desa, geometri tinta low-poly. Arah dalam radian.
import { THREE, add, lam } from "../../kartun.js";
export const INFO={jenis:"potongan",nama:"utilitas_kota",versi:1};
const angka=(v,d,min,max)=>Number.isFinite(v)?Math.max(min,Math.min(max,v)):d;
const mat=c=>lam("infra_"+c,()=>({color:c}));
function rakit(x,z,arah,buat){
 const grup=new THREE.Group();
 const mesh=(geo,c,a=0,b=0,d=0)=>{const m=new THREE.Mesh(geo,mat(c));m.position.set(a,b,d);grup.add(m);return m;};
 const kotak=(w,h,d,c,x,y,z)=>mesh(new THREE.BoxGeometry(w,h,d),c,x,y,z);
 const silinder=(r,h,c,x,y,z,r2=r,n=16)=>mesh(new THREE.CylinderGeometry(r2,r,h,n),c,x,y,z);
 const garis=(a,b,r,c)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),D=B.clone().sub(A);const m=mesh(new THREE.CylinderGeometry(r,r,Math.max(.05,D.length()+.012),8),c,...A.clone().add(B).multiplyScalar(.5).toArray());m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),D.normalize());return m;};
 const bidang=(pts,d,c,x,y,z)=>{const S=new THREE.Shape();pts.forEach(([a,b],i)=>i?S.lineTo(a,b):S.moveTo(a,b));S.closePath();return mesh(new THREE.ExtrudeGeometry(S,{depth:d,bevelEnabled:false}),c,x,y,z);};
 const extra=buat({grup,kotak,silinder,garis,bidang,mesh})||{};
 add(grup,x,0,z,arah);grup.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(grup);
 return {grup,subjek:{at:[(b.min.x+b.max.x)/2,b.min.y,(b.min.z+b.max.z)/2],tinggi:Math.max(.1,b.max.y-b.min.y),lebar:Math.max(.1,b.max.x-b.min.x,b.max.z-b.min.z)},jejak:[b.min.x,b.min.z,b.max.x,b.max.z],...extra};
}
// Tiang beton dan palang melintang z, isolator di tiga titik. Kabel terpisah.
export function tiangListrik(x=0,z=0,o={}){
 const h=angka(o.tinggi,6,4,9),c=o.warna??"#a5a3a0",arah=angka(o.arah,0,-6.29,6.29);
 return rakit(x,z,arah,({kotak,silinder})=>{
  silinder(.32,.16,"#bcb4a5",0,.08,0);silinder(.16,h,c,0,h/2,0,.095,12);
  kotak(.14,.15,1.48,"#69727c",0,h-.28,0);
  for(const p of [-.6,0,.6]){silinder(.075,.23,"#d6e4dc",0,h-.12,p);silinder(.105,.065,"#9caead",0,h-.09,p);silinder(.105,.065,"#b4c7bf",0,h+.025,p);}
  kotak(.24,.4,.3,"#7e8b8c",0,h-1.2,0);
  // Titik sambung dunia; ketinggian kawat sedikit di atas isolator.
  return {sambungan:[-.6,0,.6].map(p=>[x+Math.sin(arah)*p,h+.093,z+Math.cos(arah)*p])};
 });
}
// Rentang tiga kabel dengan ujung tepat pada tiang x ± panjang/2 (diputar oleh arah).
export function kabelListrik(x=0,z=0,o={}){
 const L=angka(o.panjang,12,3,40),h=angka(o.tinggi,6,4,9),sag=angka(o.lendut,.55,.08,1.4),arah=angka(o.arah,0,-6.29,6.29),c=o.warna??"#51515c";
 return rakit(x,z,arah,({garis})=>{
  for(const p of [-.6,0,.6]){const P=u=>[-L/2+L*u,h+.093-4*sag*u*(1-u),p];for(let i=0;i<20;i++)garis(P(i/20),P((i+1)/20),.034,c);}
  return {panjang:L,tinggi:h,lendut:sag};
 });
}
const disk=(s,r)=>Array.from({length:s},(_,i)=>[Math.cos(2*Math.PI*i/s+Math.PI/s)*r,Math.sin(2*Math.PI*i/s+Math.PI/s)*r]);
const rect=(w,h)=>[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]];
// Rambu generik tanpa merek: stop, larangan masuk, penyeberangan, atau belok.
export function rambuLaluLintas(x=0,z=0,o={}){
 const h=angka(o.tinggi,2.35,1.8,3.5),j=["stop","dilarang_masuk","penyeberangan","belok"].includes(o.jenis)?o.jenis:"stop";
 return rakit(x,z,angka(o.arah,0,-6.29,6.29),({kotak,silinder,bidang,garis})=>{
  silinder(.18,.12,"#a9a9a3",0,.06,0);silinder(.065,h,"#78818c",0,h/2,0);
  if(j==="stop"){
   bidang(disk(8,.43),.07,"#eee6d8",0,h,.055);bidang(disk(8,.385),.055,"#ce514b",0,h,.123);
   // Huruf STOP disusun dari garis, bukan font atau tekstur eksternal.
   const sy=h-.1,ss=.12;const seg=(a,b)=>garis([a[0],a[1],.204],[b[0],b[1],.204],.027,"#f3ebdc");
   for(const [i,ch] of [..."STOP"].entries()){const u=-.32+i*.17, v=sy;const paths={S:[[1,1],[0,1],[0,.5],[1,.5],[1,0],[0,0]],T:[[0,1],[1,1],[.5,1],[.5,0]],O:[[0,0],[0,1],[1,1],[1,0],[0,0]],P:[[0,0],[0,1],[1,1],[1,.55],[0,.55]]};let a=paths[ch];for(let k=1;k<a.length;k++){if(ch==="T"&&k===2)continue;seg([u+a[k-1][0]*ss,v+a[k-1][1]*.2],[u+a[k][0]*ss,v+a[k][1]*.2]);}}
  }else if(j==="dilarang_masuk"){
   bidang(disk(32,.42),.07,"#f0e9dc",0,h,.055);bidang(disk(32,.37),.055,"#d65b50",0,h,.123);kotak(.53,.12,.06,"#eee6d8",0,h,.207);
  }else{
   bidang(rect(.78,.78),.07,"#e9e0cc",0,h,.055);bidang(rect(.68,.68),.055,j==="penyeberangan"?"#558abb":"#d9ad54",0,h,.123);
   if(j==="penyeberangan"){
    bidang([[-.27,-.26],[.27,-.26],[0,.27]],.06,"#ece6d8",0,h,.178);silinder(.055,.06,"#484c58",0,h+.1,.25,undefined,12).rotation.x=Math.PI/2;
    for(const [a,b] of [[[0,.035],[0,-.11]],[[0,.02],[-.105,-.03]],[[0,.02],[.11,-.04]],[[0,-.11],[-.10,-.22]],[[0,-.11],[.10,-.22]]])garis([a[0],h+a[1],.26],[b[0],h+b[1],.26],.028,"#484c58");
   }else{bidang([[-.065,-.25],[.065,-.25],[.065,.03],[.19,.03],[.19,-.06],[.31,.09],[.19,.24],[.19,.15],[-.065,.15]],.06,"#53515a",0,h,.178);}
  }
  return {jenis:j};
 });
}
// Papan arah tanpa teks merek, dua tiang dan panah geometris.
export function papanPenunjukJalan(x=0,z=0,o={}){
 const h=angka(o.tinggi,2.8,2,4.5),arahPanah=o.panah==="kiri"?-1:1;
 return rakit(x,z,angka(o.arah,0,-6.29,6.29),({kotak,silinder,bidang})=>{
  for(const a of [-.65,.65]){silinder(.15,.12,"#aca9a0",a,.06,0);silinder(.055,h,"#78858c",a,h/2,0);}
  kotak(1.85,.72,.12,"#e2e4da",0,h,0);kotak(1.73,.6,.06,o.warna??"#487f72",0,h,.09);
  bidang([[-.53,-.07],[.18,-.07],[.18,-.22],[.55,0],[.18,.22],[.18,.07],[-.53,.07]].map(([a,b])=>[a*arahPanah,b]),.06,"#f0e7d6",0,h,.13);
 });
}
// Hidran kota, sambungan dan tutup katup dekoratif.
export function hydrantKota(x=0,z=0,o={}){
 const c=o.warna??"#cf5c50";
 return rakit(x,z,angka(o.arah,0,-6.29,6.29),({kotak,silinder})=>{
  silinder(.24,.13,"#827f83",0,.065,0);silinder(.17,.64,c,0,.45,0);silinder(.24,.12,c,0,.21,0);silinder(.23,.14,c,0,.8,0,.15);silinder(.07,.085,"#b6a99b",0,.91,0,undefined,6);
  for(const s of [-1,1]){const n=silinder(.11,.23,c,s*.21,.59,0);n.rotation.z=Math.PI/2;const cap=silinder(.145,.085,"#ba514d",s*.36,.59,0,undefined,8);cap.rotation.z=Math.PI/2;}
  const a=silinder(.12,.19,c,0,.45,.2);a.rotation.x=Math.PI/2;const b=silinder(.155,.08,"#b94d49",0,.45,.32,undefined,8);b.rotation.x=Math.PI/2;
 });
}
// Saluran drainase tepi jalan (tutup kisi atau saluran terbuka dangkal ilustratif).
export function drainaseKota(x=0,z=0,o={}){
 const L=angka(o.panjang,10,2,40),w=angka(o.lebar,.65,.5,1.2),tutup=o.tutup!==false;
 return rakit(x,z,angka(o.arah,0,-6.29,6.29),({kotak})=>{
  kotak(L,.06,w,"#4b5360",0,.03,0);for(const s of [-1,1])kotak(L,.18,.09,"#a6a49c",0,.09,s*(w/2-.045));
  if(tutup){const n=Math.ceil(L/.32);for(let i=0;i<n;i++)kotak(.07,.07,w-.15,"#77818b",-L/2+(i+.5)*L/n,.145,0);}
  else kotak(L-.1,.055,w-.2,"#7caaa7",0,.066,0);
  return {panjang:L,tutup};
 });
}
