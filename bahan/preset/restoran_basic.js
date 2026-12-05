import {tanah} from "../dasar/tanah.js";
import {ruangTerbuka,mejaInterior,kursiInterior,lemariInterior,kabinetDapur,monitorInterior} from "../potongan/interior_basic.js";
import {mesinPabrikInterior,mejaBengkel,rakBelanja,kasirInterior,perabotMandi,rakBukuInterior} from "../potongan/interior_lanjutan_basic_02.js";
export const INFO={jenis:"preset",nama:"restoran_basic",versi:1};
export function restoranBasic(ox=0,oz=0,o={}){
if(o.tanah!==false)tanah(ox,oz,{jenis:"tanah",bukit:false});
const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
ruangTerbuka(ox,oz,{lebar:20,panjang:16,dinding:"#ddd3ba"});const K=mejaInterior(ox-5,oz-2),R=mejaInterior(ox+5,oz-2),C=kasirInterior(ox,oz-6);for(const x of [-5,5]){kursiInterior(ox+x,oz-.55,{arah:Math.PI});kursiInterior(ox+x,oz-3.45);}kabinetDapur(ox-6,oz-6);return {subjek:s(0,0,0,4,20),area:{lorong:a(-2,-2,2,6),depanKasir:a(-1.8,-4,1.8,-2.7)},titik:{mejaKiri:K.subjek,mejaKanan:R.subjek,kasir:C.subjek}};
}
