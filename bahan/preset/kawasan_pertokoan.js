// PRESET V3: Deretan ruko dengan etalase, plaza belanja, bangku dan tempat parkir.
import { lam, plane, tree } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
const mat=(warna)=>lam("kota_permukaan_"+warna,()=>({color:warna}));
import { ruko } from "../bangunan/ruko.js";
import { jalanKota } from "../potongan/jalan_kota.js";
import { lampuJalan,bangkuKota,tempatSampahKota } from "../potongan/perabot_kota.js";
import { mobilStatis } from "../potongan/kendaraan_statis.js";
export const INFO={jenis:"preset",nama:"kawasan_pertokoan",versi:1};
export function kawasanPertokoan(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false});
 const paving=(w,d,x,z,c,y=.009)=>plane(w,d,mat(c),ox+x,y,oz+z);
 const area=(x0,z0,x1,z1)=>[ox+x0,oz+z0,ox+x1,oz+z1];
 const titik=(at,tinggi,lebar)=>({at,tinggi,lebar});
 const hasil=(lebar,tinggi,z,area,titik,lampu)=>({subjek:{at:[ox,0,oz+z],tinggi,lebar},area,titik,lampu});
 const A=[];for(let i=0;i<5;i++)A.push(ruko(ox-16+i*8,oz-8,{dinding:["#e5cda8","#b8d0d0","#e0c2bd","#c6d5b3","#e1d2b8"][i],aksen:["#83a5a0","#c18d73"][i%2]}));paving(44,6,0,-3,"#c6bdb0");paving(44,3.3,0,2.5,"#7d8189");for(let i=-20;i<=20;i+=5)paving(.13,3.1,i,2.5,"#e6dbbb",.019);
 const C=mobilStatis(ox-12.5,oz+2.5),D=mobilStatis(ox+12.5,oz+2.5,{warna:"#7fa3c5"});const L=lampuJalan(ox-22,oz-1,{lampu:o.lampu});const B=bangkuKota(ox+21,oz-3);tempatSampahKota(ox+21,oz-1);jalanKota(ox,oz+10,{panjang:48,lebar:7});
 return hasil(48,7,-2,{plazaBelanja:area(-19,-5.8,19,-.35),trotoar:area(-19,4.3,19,5.9)},{tokoSatu:A[0].subjek,tokoDua:A[1].subjek,tokoTiga:A[2].subjek,tokoEmpat:A[3].subjek,tokoLima:A[4].subjek,parkir:C.subjek,bangku:B.subjek},on=>L.lampu(on));
}
