// PRESET V3: Kawasan industri dengan dua pabrik, halaman bongkar muat, jalan akses dan pagar.
import { lam, plane, tree } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
const mat=(warna)=>lam("kota_permukaan_"+warna,()=>({color:warna}));
import { pabrik } from "../bangunan/pabrik.js";
import { jalanKota } from "../potongan/jalan_kota.js";
import { lampuJalan } from "../potongan/perabot_kota.js";
import { pagar } from "../potongan/pagar.js";
import { mobilStatis } from "../potongan/kendaraan_statis.js";
export const INFO={jenis:"preset",nama:"kawasan_industri",versi:1};
export function kawasanIndustri(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false});
 const paving=(w,d,x,z,c,y=.009)=>plane(w,d,mat(c),ox+x,y,oz+z);
 const area=(x0,z0,x1,z1)=>[ox+x0,oz+z0,ox+x1,oz+z1];
 const titik=(at,tinggi,lebar)=>({at,tinggi,lebar});
 const hasil=(lebar,tinggi,z,area,titik,lampu)=>({subjek:{at:[ox,0,oz+z],tinggi,lebar},area,titik,lampu});
 const A=pabrik(ox-10,oz-7),B=pabrik(ox+10,oz-7,{dinding:"#c3c7cb"});paving(44,10,0,0,"#bdbbb3");jalanKota(ox,oz+10,{panjang:48,lebar:7});
 pagar([ox-23,oz+4.9],[ox+23,oz+4.9],{tinggi:1.2,daunPintu:false,celah:[.4,.6],warna:"#7a8c93"});const L=lampuJalan(ox-19,oz+3,{lampu:o.lampu});const C=mobilStatis(ox+17,oz+1.5,{warna:"#b3a58b"});
 return hasil(48,10,-3,{halamanPabrik:area(-15,-5.7,12,3.6),pintuMasuk:area(-3,5.6,3,6.3)},{pabrikKiri:A.subjek,pabrikKanan:B.subjek,pintuPabrik:titik([ox-10,0,oz-6.5],3.6,4),cerobong:titik([ox-15,0,oz-15],9,1.4),mobil:C.subjek},on=>L.lampu(on));
}
