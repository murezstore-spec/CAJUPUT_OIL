// PRESET V3: Permukiman pesisir, pantai, dermaga kayu dan perahu nelayan statis.
import { lam, plane, tree, ball } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
import { rumahKayu } from "../bangunan/rumah_kayu.js";
import { jalanDesa,petakSawah,kebunSayur,kebunBuah,ladangJagung } from "../potongan/lahan_desa.js";
import { sumurDesa,pagarBambu,pohonKelapa,perahuNelayan,dermagaKayu,tumpukanJerami } from "../potongan/perabot_desa.js";

export const INFO={jenis:"preset",nama:"desa_pesisir",versi:1};
export function desaPesisir(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false,jenis:o.jenisTanah??"rumput"});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z], s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar}), m=c=>lam("desa_preset_"+c,()=>({color:c}));
 plane(48,18,m("#dfc49a"),ox,.01,oz+1);plane(52,15,m("#6fadc0"),ox,.019,oz-15);for(const b of [-8.2,-9.4,-10.8])plane(48,.13,m("#bbdce0"),ox,.023,oz+b);
 const A=rumahKayu(ox-12,oz+9,{lampu:o.lampu}),B=rumahKayu(ox+13,oz+9,{lampu:o.lampu}),D=dermagaKayu(ox,oz-10),P=perahuNelayan(ox-5,oz-12),P2=perahuNelayan(ox+6,oz-14,{arah:.2}),K=pohonKelapa(ox-20,oz+1);pohonKelapa(ox+21,oz+1);pohonKelapa(ox+18,oz+8);
 return {subjek:s(0,0,-4,6.5,52),area:{pantai:a(-17,-5,17,-1),jalurRumah:a(-7,10,7,14)},titik:{rumahKiri:A.subjek,rumahKanan:B.subjek,dermaga:D.subjek,perahu:P.subjek,perahuDua:P2.subjek,kelapa:K.subjek,laut:s(0,0,-17,.25,10)},lampu:on=>{A.lampu(on);B.lampu(on);}};
}
