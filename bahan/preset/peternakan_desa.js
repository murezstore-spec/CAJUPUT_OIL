// PRESET V3: Kandang, lumbung, palung pakan dan halaman peternakan; tanpa hewan bawaan.
import { lam, plane, tree, ball } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
import { jalanDesa,petakSawah,kebunSayur,kebunBuah,ladangJagung } from "../potongan/lahan_desa.js";
import { gubukSawah,kandangTernak,lumbungPadi,warungDesa } from "../bangunan/bangunan_desa.js";
import { sumurDesa,pagarBambu,pohonKelapa,perahuNelayan,dermagaKayu,tumpukanJerami } from "../potongan/perabot_desa.js";

export const INFO={jenis:"preset",nama:"peternakan_desa",versi:1};
export function peternakanDesa(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false,jenis:o.jenisTanah??"rumput"});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z], s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar}), m=c=>lam("desa_preset_"+c,()=>({color:c}));
 const A=kandangTernak(ox-10,oz-5),B=kandangTernak(ox+2,oz-5,{atap:"#879475"}),L=lumbungPadi(ox+13,oz-7),J=tumpukanJerami(ox+15,oz-1);jalanDesa(ox,oz+8,{panjang:44});pagarBambu(ox-15,oz+3,{panjang:8});pagarBambu(ox+7,oz+3,{panjang:6});tree(ox-20,oz-9,1);
 return {subjek:s(0,0,-3,5,44),area:{halamanTernak:a(-7,-1,7,2),jalan:a(-20,6.5,20,9.5),depanKandang:a(-13,-3.5,-7,-1)},titik:{kandangKiri:A.subjek,kandangKanan:B.subjek,lumbung:L.subjek,jerami:J.subjek,palung:s(-10,0,-8.85,.55,2.5)}};
}
