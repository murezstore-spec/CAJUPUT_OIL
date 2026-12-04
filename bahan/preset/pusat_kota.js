// PRESET V3: Pusat kota dengan kantor, apartemen, ruko, jalan dua arah dan plaza.
import { lam, plane, tree } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
const mat=(warna)=>lam("kota_permukaan_"+warna,()=>({color:warna}));
import { gedungKantor } from "../bangunan/gedung_kantor.js";
import { gedungApartemen } from "../bangunan/gedung_apartemen.js";
import { ruko } from "../bangunan/ruko.js";
import { jalanKota } from "../potongan/jalan_kota.js";
import { lampuJalan,bangkuKota,tempatSampahKota } from "../potongan/perabot_kota.js";
import { mobilStatis } from "../potongan/kendaraan_statis.js";
export const INFO={jenis:"preset",nama:"pusat_kota",versi:1};
export function pusatKota(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false});
 const paving=(w,d,x,z,c,y=.009)=>plane(w,d,mat(c),ox+x,y,oz+z);
 const area=(x0,z0,x1,z1)=>[ox+x0,oz+z0,ox+x1,oz+z1];
 const titik=(at,tinggi,lebar)=>({at,tinggi,lebar});
 const hasil=(lebar,tinggi,z,area,titik,lampu)=>({subjek:{at:[ox,0,oz+z],tinggi,lebar},area,titik,lampu});
 const K=gedungKantor(ox-14,oz-8,{lantai:4,lampu:o.lampu});const A=gedungApartemen(ox+2,oz-8,{lantai:4,lampu:o.lampu});const T=ruko(ox+14,oz-8,{aksen:"#c79a78"});
 jalanKota(ox,oz+8,{panjang:48});paving(44,8,0,-1,"#c9c3b7");
 const L=lampuJalan(ox-18,oz+2.3,{lampu:o.lampu});const B=bangkuKota(ox+17,oz-3);tempatSampahKota(ox+19,oz-3);const C=mobilStatis(ox-8,oz+9.7);tree(ox+20,oz-7,1);tree(ox-22,oz-6,1);
 return hasil(48,17,-2,{plaza:area(-16,-4,14,1.4),trotoar:area(-15,3.1,15,4.3)},{kantor:K.subjek,apartemen:A.subjek,toko:T.subjek,lampuJalan:L.subjek,bangku:B.subjek,mobil:C.subjek},on=>[K,A,L].forEach(r=>r.lampu(on)));
}
