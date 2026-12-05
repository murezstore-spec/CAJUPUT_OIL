import {tanah} from "../dasar/tanah.js";
import {ruangTerbuka,mejaInterior,kursiInterior,lemariInterior,kabinetDapur,monitorInterior} from "../potongan/interior_basic.js";
import {mesinPabrikInterior,mejaBengkel,rakBelanja,kasirInterior,perabotMandi,rakBukuInterior} from "../potongan/interior_lanjutan_basic_02.js";
export const INFO={jenis:"preset",nama:"supermarket_basic",versi:1};
export function supermarketBasic(ox=0,oz=0,o={}){
if(o.tanah!==false)tanah(ox,oz,{jenis:"tanah",bukit:false});
const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
ruangTerbuka(ox,oz,{lebar:22,panjang:16,lantai:"#d4d3c4"});const L=rakBelanja(ox-5,oz-3),R=rakBelanja(ox+5,oz-3),K=kasirInterior(ox+6,oz+4);for(const x of [-5,0,5])rakBelanja(ox+x,oz-6);rakBelanja(ox-5,oz+1);return {subjek:s(0,0,0,4,22),area:{lorongTengah:a(-2,-4,2,5),depanKasir:a(4,1,8,2.5)},titik:{rakKiri:L.subjek,rakKanan:R.subjek,kasir:K.subjek}};
}
