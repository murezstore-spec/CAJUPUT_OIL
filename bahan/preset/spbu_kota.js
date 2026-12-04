// PRESET V3: SPBU generik dengan kanopi, pompa, kios dan akses jalan. Tanpa merek.
import { lam, plane } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
import { kanopiSpbu } from "../bangunan/kanopi_spbu.js";
import { ruko } from "../bangunan/ruko.js";
import { pompaSpbu } from "../potongan/pompa_spbu.js";
import { jalanKota } from "../potongan/jalan_kota.js";
import { mobilStatis } from "../potongan/kendaraan_statis.js";
import { hydrantKota,papanPenunjukJalan } from "../potongan/utilitas_kota.js";
export const INFO={jenis:"preset",nama:"spbu_kota",versi:1};
export function spbuKota(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],m=lam("infra_spbu_lantai",()=>({color:"#c4c3bc"}));
 plane(31,17,m,ox,.009,oz-3);jalanKota(ox,oz+9,{panjang:38,lebar:7,trotoar:2.4});
 const K=kanopiSpbu(ox,oz,{lampu:o.lampu}),A=pompaSpbu(ox-2.5,oz-3.5),B=pompaSpbu(ox+2.5,oz-3.5,{warna:"#779d90"});
 const T=ruko(ox+11,oz-6.5,{dinding:"#e9e2d2",aksen:"#a4b3b4"}),C=mobilStatis(ox-2.5,oz-5.3),H=hydrantKota(ox+7.4,oz-.8),P=papanPenunjukJalan(ox-11.5,oz+3.8,{panah:"kanan"});
 return {subjek:{at:[ox,0,oz-2],tinggi:6.6,lebar:38},area:{depanPompa:a(-4.8,-2.6,4.8,-1),jalurMasuk:a(-9,1,8,4.4),depanKios:a(8.5,-3.8,13.5,-2.3)},titik:{kanopi:K.subjek,pompaKiri:A.subjek,pompaKanan:B.subjek,kios:T.subjek,mobil:C.subjek,hidran:H.subjek,papanArah:P.subjek},lampu:on=>K.lampu(on)};
}
