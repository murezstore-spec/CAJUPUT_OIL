// PRESET V3: Stasiun kereta dengan gedung, peron beratap, rel, dan kereta berhenti.
import { lam, plane, tree } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
const mat=(warna)=>lam("kota_permukaan_"+warna,()=>({color:warna}));
import { stasiun } from "../bangunan/stasiun.js";
import { relKereta,peronKereta } from "../potongan/fasilitas_kota.js";
import { keretaStatis } from "../potongan/kendaraan_statis.js";
import { bangkuKota,lampuJalan } from "../potongan/perabot_kota.js";
export const INFO={jenis:"preset",nama:"stasiun_kereta",versi:1};
export function stasiunKereta(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false});
 const paving=(w,d,x,z,c,y=.009)=>plane(w,d,mat(c),ox+x,y,oz+z);
 const area=(x0,z0,x1,z1)=>[ox+x0,oz+z0,ox+x1,oz+z1];
 const titik=(at,tinggi,lebar)=>({at,tinggi,lebar});
 const hasil=(lebar,tinggi,z,area,titik,lampu)=>({subjek:{at:[ox,0,oz+z],tinggi,lebar},area,titik,lampu});
 const S=stasiun(ox,oz-10);paving(42,5,0,-6.3,"#c9c1b4");const P=peronKereta(ox,oz-1,{panjang:42});relKereta(ox,oz+4.5,{panjang:48});const K=keretaStatis(ox,oz+4.5);const B=bangkuKota(ox-13,oz-2.1);const L=lampuJalan(ox-21,oz-5,{lampu:o.lampu});tree(ox+19,oz-9,1.1);
 return hasil(48,5,-4,{plaza:area(-15,-7.3,15,-4),peronKiri:area(-15,-.65,-2,.65),peronKanan:area(2,-.65,15,.65)},{gedungStasiun:S.subjek,pintuStasiun:titik(S.teras,2.8,5),peron:P.subjek,kereta:K.subjek,bangku:B.subjek},on=>L.lampu(on));
}
