// PRESET V3: Jalan kota dengan trotoar, deretan ruko, halte, lampu, mobil dan bus statis.
import { lam, plane, tree } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
const mat=(warna)=>lam("kota_permukaan_"+warna,()=>({color:warna}));
import { ruko } from "../bangunan/ruko.js";
import { jalanKota } from "../potongan/jalan_kota.js";
import { lampuJalan,halteKota,tempatSampahKota } from "../potongan/perabot_kota.js";
import { mobilStatis,busStatis } from "../potongan/kendaraan_statis.js";
export const INFO={jenis:"preset",nama:"jalan_perkotaan",versi:1};
export function jalanPerkotaan(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false});
 const paving=(w,d,x,z,c,y=.009)=>plane(w,d,mat(c),ox+x,y,oz+z);
 const area=(x0,z0,x1,z1)=>[ox+x0,oz+z0,ox+x1,oz+z1];
 const titik=(at,tinggi,lebar)=>({at,tinggi,lebar});
 const hasil=(lebar,tinggi,z,area,titik,lampu)=>({subjek:{at:[ox,0,oz+z],tinggi,lebar},area,titik,lampu});
 jalanKota(ox,oz+3,{panjang:48,lebar:8,trotoar:3});const T=ruko(ox-14,oz-9),T2=ruko(ox-6,oz-9,{dinding:"#b5cbd2",aksen:"#699ca1"}),T3=ruko(ox+2,oz-9,{dinding:"#edcfaf",aksen:"#c7896d"});
 paving(46,4,0,-6.5,"#cfbfab");const H=halteKota(ox+15,oz-3.5);const L=lampuJalan(ox-20,oz-3,{lampu:o.lampu});const L2=lampuJalan(ox+21,oz-3,{lampu:o.lampu});tempatSampahKota(ox+18,oz-3.7);
 const C=mobilStatis(ox-7,oz+4.9),B=busStatis(ox+15,oz+1.1);tree(ox+10,oz-9,.9);tree(ox+21,oz-9,.9);
 return hasil(48,7,-2,{trotoar:area(-17,-2.7,10,-1.25),depanToko:area(-17,-6.9,5,-4.4),depanHalte:area(12,-2.2,18,-1.25)},{toko:T.subjek,tokoDua:T2.subjek,tokoTiga:T3.subjek,halte:H.subjek,bus:B.subjek,mobil:C.subjek,lampuJalan:L.subjek},on=>[L,L2].forEach(r=>r.lampu(on)));
}
