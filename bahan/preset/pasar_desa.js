// PRESET V3: Pasar desa dengan lapak hasil kebun, warung, lorong pembeli dan sumur.
import { lam, plane, tree, ball } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
import { jalanDesa,petakSawah,kebunSayur,kebunBuah,ladangJagung } from "../potongan/lahan_desa.js";
import { gubukSawah,kandangTernak,lumbungPadi,warungDesa } from "../bangunan/bangunan_desa.js";
import { sumurDesa,pagarBambu,pohonKelapa,perahuNelayan,dermagaKayu,tumpukanJerami } from "../potongan/perabot_desa.js";
import { lapakPasar } from "../potongan/fasilitas_kota.js";

export const INFO={jenis:"preset",nama:"pasar_desa",versi:1};
export function pasarDesa(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false,jenis:o.jenisTanah??"rumput"});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z], s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar}), m=c=>lam("desa_preset_"+c,()=>({color:c}));
 const W=warungDesa(ox-15,oz-5),S=sumurDesa(ox+15,oz-7);const L=[-8,-3,2,7].map(x=>lapakPasar(ox+x,oz-6));const R=[-8,-3,2,7].map(x=>lapakPasar(ox+x,oz+1,{arah:Math.PI,warna:"#7da9a0"}));jalanDesa(ox,oz+7,{panjang:42});tree(ox-19,oz-8,1);tree(ox+19,oz-8,.9);
 return {subjek:s(0,0,-2,4,42),area:{lorongPasar:a(-11,-3.7,11,-1),jalanMasuk:a(-19,5.6,19,8.3)},titik:{warung:W.subjek,lapakSatu:L[0].subjek,lapakDua:L[1].subjek,lapakTiga:R[1].subjek,sumur:S.subjek}};
}
