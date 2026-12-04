// PRESET V3: Kampung rumah panggung, sumur, warung dan jalan tanah dengan jaringan listrik.
import { lam, plane, tree, ball } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
import { rumahKayu } from "../bangunan/rumah_kayu.js";
import { jalanDesa,petakSawah,kebunSayur,kebunBuah,ladangJagung } from "../potongan/lahan_desa.js";
import { sumurDesa,pagarBambu,pohonKelapa,perahuNelayan,dermagaKayu,tumpukanJerami } from "../potongan/perabot_desa.js";
import { gubukSawah,kandangTernak,lumbungPadi,warungDesa } from "../bangunan/bangunan_desa.js";
import { tiangListrik,kabelListrik } from "../potongan/utilitas_kota.js";

export const INFO={jenis:"preset",nama:"perkampungan_desa",versi:1};
export function perkampunganDesa(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false,jenis:o.jenisTanah??"rumput"});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z], s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar}), m=c=>lam("desa_preset_"+c,()=>({color:c}));
 const A=rumahKayu(ox-12,oz-6,{lampu:o.lampu}),B=rumahKayu(ox+2,oz-6,{dinding:"#ba9c78",lampu:o.lampu}),W=warungDesa(ox+15,oz-7),S=sumurDesa(ox+9,oz+3);jalanDesa(ox,oz+9,{panjang:48});
 const P=tiangListrik(ox-18,oz+6),P2=tiangListrik(ox-6,oz+6);const K=kabelListrik(ox-12,oz+6);pagarBambu(ox-12,oz+.2,{panjang:7});tree(ox-20,oz-8,1);tree(ox+20,oz-9,.9);
 return {subjek:s(0,0,-1,6.5,48),area:{jalan:a(-20,7.5,20,10.5),halaman:a(-5,-1,5,4),depanWarung:a(12,-5,18,0)},titik:{rumahKiri:A.subjek,rumahKanan:B.subjek,warung:W.subjek,sumur:S.subjek,tiang:P.subjek,kabel:K.subjek},lampu:on=>{A.lampu(on);B.lampu(on);}};
}
