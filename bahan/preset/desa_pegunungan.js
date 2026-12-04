// PRESET V3: Desa kayu di kaki bukit lokal, kebun, jalan dan pepohonan.
import { lam, plane, tree, ball } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
import { rumahKayu } from "../bangunan/rumah_kayu.js";
import { jalanDesa,petakSawah,kebunSayur,kebunBuah,ladangJagung } from "../potongan/lahan_desa.js";
import { sumurDesa,pagarBambu,pohonKelapa,perahuNelayan,dermagaKayu,tumpukanJerami } from "../potongan/perabot_desa.js";

export const INFO={jenis:"preset",nama:"desa_pegunungan",versi:1};
export function desaPegunungan(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false,jenis:o.jenisTanah??"rumput"});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z], s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar}), m=c=>lam("desa_preset_"+c,()=>({color:c}));
 const A=rumahKayu(ox-10,oz-5,{lampu:o.lampu}),B=rumahKayu(ox+5,oz-5,{lampu:o.lampu}),K=kebunSayur(ox+17,oz-7,{lebar:8,panjang:8});jalanDesa(ox,oz+7,{panjang:46});for(const [x,z,r,h] of [[-17,-20,9,8],[0,-24,10,11],[15,-21,9,7]]){const b=ball(r,m("#7c9b75"),ox+x,h*.3,oz+z);b.scale.set(1,h/r,.68);}for(const x of [-22,-16,13,22])tree(ox+x,oz-14,.9);
 return {subjek:s(0,0,-8,12,48),area:{jalan:a(-21,5.5,21,8.5),halaman:a(-5,-.5,2,3)},titik:{rumahKiri:A.subjek,rumahKanan:B.subjek,kebun:K.subjek,bukit:s(0,0,-24,14,20)},lampu:on=>{A.lampu(on);B.lampu(on);}};
}
