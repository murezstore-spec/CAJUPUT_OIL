// PRESET V3: Kebun buah dan sayur berdampingan dengan gubuk dan jalan kebun.
import { lam, plane, tree, ball } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
import { jalanDesa,petakSawah,kebunSayur,kebunBuah,ladangJagung } from "../potongan/lahan_desa.js";
import { gubukSawah,kandangTernak,lumbungPadi,warungDesa } from "../bangunan/bangunan_desa.js";
import { sumurDesa,pagarBambu,pohonKelapa,perahuNelayan,dermagaKayu,tumpukanJerami } from "../potongan/perabot_desa.js";

export const INFO={jenis:"preset",nama:"perkebunan_desa",versi:1};
export function perkebunanDesa(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false,jenis:o.jenisTanah??"rumput"});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z], s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar}), m=c=>lam("desa_preset_"+c,()=>({color:c}));
 const A=kebunBuah(ox-11,oz-7),B=kebunSayur(ox+7,oz-7),G=gubukSawah(ox+18,oz-6);jalanDesa(ox,oz+5,{panjang:46});const S=sumurDesa(ox+17,oz+0);tree(ox-21,oz-8,1.1);
 return {subjek:s(0,0,-5,5,46),area:{jalanKebun:a(-20,3.2,20,6.8),lorong:a(-3,-11,0,0)},titik:{kebunBuah:A.subjek,kebunSayur:B.subjek,gubuk:G.subjek,sumur:S.subjek}};
}
