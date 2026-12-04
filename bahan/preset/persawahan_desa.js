// PRESET V3: Hamparan sawah berpematang, gubuk dan jalur petani.
import { lam, plane, tree, ball } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
import { jalanDesa,petakSawah,kebunSayur,kebunBuah,ladangJagung } from "../potongan/lahan_desa.js";
import { gubukSawah,kandangTernak,lumbungPadi,warungDesa } from "../bangunan/bangunan_desa.js";
import { sumurDesa,pagarBambu,pohonKelapa,perahuNelayan,dermagaKayu,tumpukanJerami } from "../potongan/perabot_desa.js";

export const INFO={jenis:"preset",nama:"persawahan_desa",versi:1};
export function persawahanDesa(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false,jenis:o.jenisTanah??"rumput"});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z], s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar}), m=c=>lam("desa_preset_"+c,()=>({color:c}));
 const A=petakSawah(ox-10,oz-6,{lebar:14,panjang:12,panen:o.panen}),B=petakSawah(ox+8,oz-6,{lebar:14,panjang:12,panen:o.panen}),G=gubukSawah(ox+18,oz-7);jalanDesa(ox,oz+5,{panjang:46,lebar:3});const J=tumpukanJerami(ox+18,oz+1);plane(34,1.1,m("#7ea5b0"),ox,.013,oz-14);
 return {subjek:s(0,0,-4,4,46),area:{pematangTengah:a(-1.8,-11, -.4,-.5),jalanPetani:a(-20,3.7,20,6.2)},titik:{sawahKiri:A.subjek,sawahKanan:B.subjek,gubuk:G.subjek,jerami:J.subjek,irigasi:s(0,0,-14,.25,6)}};
}
