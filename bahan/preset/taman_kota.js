// PRESET V3: Taman kota dengan kolam air mancur, jalur pejalan kaki, bangku, dan pepohonan.
import { lam, plane, tree } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
const mat=(warna)=>lam("kota_permukaan_"+warna,()=>({color:warna}));
import { airMancur } from "../potongan/fasilitas_kota.js";
import { bangkuKota,lampuJalan,tempatSampahKota } from "../potongan/perabot_kota.js";
export const INFO={jenis:"preset",nama:"taman_kota",versi:1};
export function tamanKota(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false});
 const paving=(w,d,x,z,c,y=.009)=>plane(w,d,mat(c),ox+x,y,oz+z);
 const area=(x0,z0,x1,z1)=>[ox+x0,oz+z0,ox+x1,oz+z1];
 const titik=(at,tinggi,lebar)=>({at,tinggi,lebar});
 const hasil=(lebar,tinggi,z,area,titik,lampu)=>({subjek:{at:[ox,0,oz+z],tinggi,lebar},area,titik,lampu});
 paving(29,2.8,0,5,"#d7c3a1");paving(29,2.8,0,-5,"#d7c3a1");paving(2.8,8,-8,0,"#d7c3a1");paving(2.8,8,8,0,"#d7c3a1");const F=airMancur(ox,oz);
 const B=bangkuKota(ox-5,oz+2.6),B2=bangkuKota(ox+5,oz-2.6,{arah:Math.PI});const L=lampuJalan(ox-12,oz+3,{lampu:o.lampu});const L2=lampuJalan(ox+12,oz-3,{lampu:o.lampu});tempatSampahKota(ox+13,oz+2.7);
 for(const [x,z,s] of [[-12,-9,1.1],[-4,-9,1], [5,-9,1.15],[12,-9,1.05],[-12,9,1],[12,9,1.1],[-13,0,.95],[13,0,.95]])tree(ox+x,oz+z,s);
 return hasil(32,6,0,{jalurDepan:area(-10,4,10,6),jalurBelakang:area(-10,-6,10,-4),jalurKiri:area(-9,-3,-7,3),jalurKanan:area(7,-3,9,3),depanKolam:area(-2.7,2.9,2.7,3.7)},{airMancur:F.subjek,bangku:B.subjek,bangkuBelakang:B2.subjek,pohon:titik([ox-12,0,oz-9],4,3),lampu:L.subjek},on=>[L,L2].forEach(r=>r.lampu(on)));
}
