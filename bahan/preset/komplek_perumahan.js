// PRESET V3: Kompleks tiga rumah berbeda dengan halaman, pagar, pohon dan jalan lingkungan.
import { lam, plane, tree } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
const mat=(warna)=>lam("kota_permukaan_"+warna,()=>({color:warna}));
import { rumahModern } from "../bangunan/rumah_modern.js";
import { rumahDuaLantai } from "../bangunan/rumah_dua_lantai.js";
import { rumahMewah } from "../bangunan/rumah_mewah.js";
import { jalanKota } from "../potongan/jalan_kota.js";
import { lampuJalan } from "../potongan/perabot_kota.js";
import { pagar } from "../potongan/pagar.js";
import { mobilStatis } from "../potongan/kendaraan_statis.js";
export const INFO={jenis:"preset",nama:"komplek_perumahan",versi:1};
export function komplekPerumahan(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false});
 const paving=(w,d,x,z,c,y=.009)=>plane(w,d,mat(c),ox+x,y,oz+z);
 const area=(x0,z0,x1,z1)=>[ox+x0,oz+z0,ox+x1,oz+z1];
 const titik=(at,tinggi,lebar)=>({at,tinggi,lebar});
 const hasil=(lebar,tinggi,z,area,titik,lampu)=>({subjek:{at:[ox,0,oz+z],tinggi,lebar},area,titik,lampu});
 const R=rumahModern(ox-14,oz-7,{lampu:o.lampu}),D=rumahDuaLantai(ox,oz-7,{lampu:o.lampu}),M=rumahMewah(ox+14,oz-7,{lampu:o.lampu});
 jalanKota(ox,oz+7,{panjang:48,lebar:5.5,trotoar:2});for(const a of [-14,0,14]){paving(11,5,a,-1.5,"#d2bb94");pagar([ox+a-5.6,oz+1.4],[ox+a+5.6,oz+1.4],{tinggi:.9,daunPintu:false,celah:[.38,.68]});tree(ox+a+5.5,oz-5,.75);}
 const L=lampuJalan(ox-20,oz+2,{lampu:o.lampu});const C=mobilStatis(ox+9,oz+8.4,{warna:"#85a8c6"});
 return hasil(48,8,-2,{halamanModern:area(-18,-3.6,-10,.55),halamanDuaLantai:area(-4,-3.6,4,.55),halamanMewah:area(10,-3.6,18,.55),trotoar:area(-18,2.6,18,3.9)},{rumahModern:R.subjek,rumahDuaLantai:D.subjek,rumahMewah:M.subjek,pintuModern:titik(R.teras,1.9,1.5),pintuDuaLantai:titik(D.teras,1.9,1.5),pintuMewah:titik(M.teras,1.9,1.5),mobil:C.subjek},on=>[R,D,M,L].forEach(r=>r.lampu(on)));
}
