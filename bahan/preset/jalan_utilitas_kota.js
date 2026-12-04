// PRESET V3: jalan dengan jaringan tiang/kabel, rambu, hidran, drainase dan ruko.
import { lam, plane, tree } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
import { jalanKota } from "../potongan/jalan_kota.js";
import { lampuJalan } from "../potongan/perabot_kota.js";
import { mobilStatis } from "../potongan/kendaraan_statis.js";
import { ruko } from "../bangunan/ruko.js";
import { tiangListrik,kabelListrik,rambuLaluLintas,papanPenunjukJalan,hydrantKota,drainaseKota } from "../potongan/utilitas_kota.js";
export const INFO={jenis:"preset",nama:"jalan_utilitas_kota",versi:1};
export function jalanUtilitasKota(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z];
 jalanKota(ox,oz+1,{panjang:48,lebar:8,trotoar:3});
 plane(44,4,lam("infra_paving",()=>({color:"#c4baaa"})),ox,.009,oz-7);
 const R=ruko(ox-9,oz-9),R2=ruko(ox+1,oz-9,{dinding:"#cfdfd9",aksen:"#7ca5a2"});
 const P=[-18,-6,6,18].map(x=>tiangListrik(ox+x,oz-5.5,{tinggi:6}));
 const K=[-12,0,12].map(x=>kabelListrik(ox+x,oz-5.5,{panjang:12,tinggi:6}));
 const S=rambuLaluLintas(ox-16,oz+6.9,{jenis:"stop"}),S2=rambuLaluLintas(ox-3,oz+6.9,{jenis:"penyeberangan"});
 const B=papanPenunjukJalan(ox+16,oz+7.2),H=hydrantKota(ox+9,oz-5.5),D=drainaseKota(ox,oz-3.45,{panjang:28});
 const L=lampuJalan(ox+21,oz-5.7,{lampu:o.lampu}),C=mobilStatis(ox+4,oz+2.9);
 tree(ox-21,oz-9,.8);tree(ox+21,oz-10,.85);
 return {subjek:{at:[ox,0,oz-1],tinggi:7,lebar:48},area:{trotoarBelakang:a(-17,-5.05,17,-4),trotoarDepan:a(-18,5.4,18,6.35),depanToko:a(-12,-8.4,4,-6.2)},titik:{tiang:P[1].subjek,kabel:K[1].subjek,rambu:S.subjek,penyeberangan:S2.subjek,papanArah:B.subjek,hidran:H.subjek,drainase:D.subjek,toko:R.subjek,tokoDua:R2.subjek,mobil:C.subjek,lampu:L.subjek},lampu:on=>L.lampu(on)};
}
