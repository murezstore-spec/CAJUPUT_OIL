import {tanah} from "../dasar/tanah.js";
import {ruangTerbuka,mejaInterior,kursiInterior,lemariInterior,kabinetDapur,monitorInterior} from "../potongan/interior_basic.js";
import {mesinPabrikInterior,mejaBengkel,rakBelanja,kasirInterior,perabotMandi,rakBukuInterior} from "../potongan/interior_lanjutan_basic_02.js";
export const INFO={jenis:"preset",nama:"perpustakaan_basic",versi:1};
export function perpustakaanBasic(ox=0,oz=0,o={}){
if(o.tanah!==false)tanah(ox,oz,{jenis:"tanah",bukit:false});
const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
ruangTerbuka(ox,oz,{lebar:22,panjang:16,dinding:"#d9cfb9"});const L=rakBukuInterior(ox-6,oz-4),R=rakBukuInterior(ox+6,oz-4),M=mejaInterior(ox,oz+3,{lebar:3});for(const x of [-6,0,6])rakBukuInterior(ox+x,oz-6.5);kursiInterior(ox,oz+4.5,{arah:Math.PI});return {subjek:s(0,0,0,4,22),area:{lorong:a(-3,-3,3,0),depanMeja:a(-3,1,3,1.8)},titik:{rakKiri:L.subjek,rakKanan:R.subjek,mejaBaca:M.subjek}};
}
