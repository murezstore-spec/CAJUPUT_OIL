// PRESET V3: Sekolah dengan halaman upacara, lapangan olahraga, jalan dan pintu pagar.
import { lam, plane, tree } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
const mat=(warna)=>lam("kota_permukaan_"+warna,()=>({color:warna}));
import { gedungSekolah } from "../bangunan/gedung_sekolah.js";
import { jalanKota } from "../potongan/jalan_kota.js";
import { pagar } from "../potongan/pagar.js";
import { lampuJalan,bangkuKota } from "../potongan/perabot_kota.js";
export const INFO={jenis:"preset",nama:"lingkungan_sekolah",versi:1};
export function lingkunganSekolah(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false});
 const paving=(w,d,x,z,c,y=.009)=>plane(w,d,mat(c),ox+x,y,oz+z);
 const area=(x0,z0,x1,z1)=>[ox+x0,oz+z0,ox+x1,oz+z1];
 const titik=(at,tinggi,lebar)=>({at,tinggi,lebar});
 const hasil=(lebar,tinggi,z,area,titik,lampu)=>({subjek:{at:[ox,0,oz+z],tinggi,lebar},area,titik,lampu});
 const S=gedungSekolah(ox-9,oz-9,{lantai:2,lampu:o.lampu});paving(20,10,-9,-1.5,"#c9bba5");paving(16,13,11,-4,"#83b18b");
 for(const a of [-7.4,7.4])paving(.12,12,11+a,-4,"#e9e8d4",.019);for(const a of [-6,6])paving(15,.12,11,-4+a,"#e9e8d4",.019);paving(.12,12,11,-4,"#e9e8d4",.019);
 jalanKota(ox,oz+10,{panjang:46,lebar:6});pagar([ox-21,oz+5],[ox+21,oz+5],{tinggi:1.1,daunPintu:false,celah:[.38,.6]});const L=lampuJalan(ox-20,oz+3.6,{lampu:o.lampu});const B=bangkuKota(ox+20,oz-4);tree(ox-20,oz-7,.85);tree(ox+20,oz-9,.85);
 return hasil(46,9,-3,{halaman:area(-17,-5.5,-1,3.1),lapangan:area(4,-9.5,17,1.5),gerbang:area(-4,5.6,3,6.3)},{sekolah:S.subjek,pintuSekolah:titik(S.teras,2.6,3.2),lapangan:titik([ox+11,0,oz-4],.15,15),bangku:B.subjek,gerbang:titik([ox,0,oz+5],1.6,8)},on=>[S,L].forEach(r=>r.lampu(on)));
}
