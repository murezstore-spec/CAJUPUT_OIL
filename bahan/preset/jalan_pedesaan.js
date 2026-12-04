// PRESET V3: Jalan desa, rumah kayu, kebun kecil, tiang listrik dan pagar bambu.
import { lam, plane, tree, ball } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
import { rumahKayu } from "../bangunan/rumah_kayu.js";
import { jalanDesa,petakSawah,kebunSayur,kebunBuah,ladangJagung } from "../potongan/lahan_desa.js";
import { sumurDesa,pagarBambu,pohonKelapa,perahuNelayan,dermagaKayu,tumpukanJerami } from "../potongan/perabot_desa.js";
import { tiangListrik,kabelListrik } from "../potongan/utilitas_kota.js";

export const INFO={jenis:"preset",nama:"jalan_pedesaan",versi:1};
export function jalanPedesaan(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false,jenis:o.jenisTanah??"rumput"});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z], s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar}), m=c=>lam("desa_preset_"+c,()=>({color:c}));
 const A=rumahKayu(ox-12,oz-6,{lampu:o.lampu}),B=rumahKayu(ox+11,oz-6,{lampu:o.lampu}),D=jalanDesa(ox,oz+5,{panjang:52,lebar:5});const P=tiangListrik(ox-18,oz+1),P2=tiangListrik(ox-6,oz+1),P3=tiangListrik(ox+6,oz+1),P4=tiangListrik(ox+18,oz+1),K=kabelListrik(ox-12,oz+1);kabelListrik(ox,oz+1);kabelListrik(ox+12,oz+1);pagarBambu(ox,oz-3,{panjang:8});tree(ox-23,oz-8,.9);tree(ox+23,oz-8,1);
 return {subjek:s(0,0,-1,6.5,52),area:{jalan:a(-24,3,24,7),sisiJalan:a(-21,8,21,10)},titik:{jalan:D.subjek,rumahKiri:A.subjek,rumahKanan:B.subjek,tiang:P2.subjek,kabel:K.subjek},lampu:on=>{A.lampu(on);B.lampu(on);}};
}
