// PRESET V3: Ladang jagung dan sayur dengan lumbung, gubuk dan sumur.
import { lam, plane, tree, ball } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
import { jalanDesa,petakSawah,kebunSayur,kebunBuah,ladangJagung } from "../potongan/lahan_desa.js";
import { gubukSawah,kandangTernak,lumbungPadi,warungDesa } from "../bangunan/bangunan_desa.js";
import { sumurDesa,pagarBambu,pohonKelapa,perahuNelayan,dermagaKayu,tumpukanJerami } from "../potongan/perabot_desa.js";

export const INFO={jenis:"preset",nama:"ladang_pertanian",versi:1};
export function ladangPertanian(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false,jenis:o.jenisTanah??"rumput"});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z], s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar}), m=c=>lam("desa_preset_"+c,()=>({color:c}));
 const A=ladangJagung(ox-10,oz-7),B=kebunSayur(ox+6,oz-7),G=gubukSawah(ox+17,oz-8),L=lumbungPadi(ox-20,oz-7),S=sumurDesa(ox+17,oz+1);jalanDesa(ox,oz+6,{panjang:48});
 return {subjek:s(0,0,-4,4.5,48),area:{jalan:a(-22,4.4,22,7.6),lorong:a(-3.5,-11,-.5,0)},titik:{jagung:A.subjek,sayur:B.subjek,gubuk:G.subjek,lumbung:L.subjek,sumur:S.subjek}};
}
