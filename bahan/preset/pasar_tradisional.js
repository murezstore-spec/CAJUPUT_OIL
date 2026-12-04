// PRESET V3: Pasar terbuka dengan dua baris lapak buah dan sayur serta lorong pembeli.
import { lam, plane, tree } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
const mat=(warna)=>lam("kota_permukaan_"+warna,()=>({color:warna}));
import { lapakPasar } from "../potongan/fasilitas_kota.js";
import { lampuJalan,tempatSampahKota } from "../potongan/perabot_kota.js";
import { jalanKota } from "../potongan/jalan_kota.js";
export const INFO={jenis:"preset",nama:"pasar_tradisional",versi:1};
export function pasarTradisional(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false});
 const paving=(w,d,x,z,c,y=.009)=>plane(w,d,mat(c),ox+x,y,oz+z);
 const area=(x0,z0,x1,z1)=>[ox+x0,oz+z0,ox+x1,oz+z1];
 const titik=(at,tinggi,lebar)=>({at,tinggi,lebar});
 const hasil=(lebar,tinggi,z,area,titik,lampu)=>({subjek:{at:[ox,0,oz+z],tinggi,lebar},area,titik,lampu});
 paving(34,18,0,-3,"#c7b79d");const A=[];for(const z of [-8,2])for(let i=0;i<6;i++)A.push(lapakPasar(ox-12.5+i*5,oz+z,{arah:z===2?Math.PI:0,warna:["#db8b72","#8fae83","#83acc3"][i%3]}));
 const L=lampuJalan(ox-16,oz-3,{lampu:o.lampu});tempatSampahKota(ox+16,oz-3);jalanKota(ox,oz+10,{panjang:36,lebar:5,trotoar:2});
 return hasil(36,3.2,-1,{lorongPasar:area(-14,-5.8,14,-.2),jalurMasuk:area(-14,4.5,14,5.4)},{lapakBuah:A[0].subjek,lapakSayur:A[1].subjek,lapakKain:A[2].subjek,lapakSeberang:A[7].subjek,pintuPasar:titik([ox,0,oz+5],1.9,2.5)},on=>L.lampu(on));
}
