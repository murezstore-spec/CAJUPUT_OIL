import {tanah} from "../dasar/tanah.js";
import {ruangTerbuka,mejaInterior,kursiInterior,lemariInterior,kabinetDapur,monitorInterior} from "../potongan/interior_basic.js";
import {mesinPabrikInterior,mejaBengkel,rakBelanja,kasirInterior,perabotMandi,rakBukuInterior} from "../potongan/interior_lanjutan_basic_02.js";
export const INFO={jenis:"preset",nama:"bengkel_basic",versi:1};
export function bengkelBasic(ox=0,oz=0,o={}){
if(o.tanah!==false)tanah(ox,oz,{jenis:"tanah",bukit:false});
const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
ruangTerbuka(ox,oz,{lebar:18,panjang:14,lantai:"#b0ada6"});const M=mejaBengkel(ox-5,oz-5),K=mesinPabrikInterior(ox+5,oz-4),L=lemariInterior(ox-6,oz-1);return {subjek:s(0,0,0,4,18),area:{lorong:a(-2,-2,2,5),depanMeja:a(-4.5,-3,-3,-1)},titik:{meja:M.subjek,mesin:K.subjek,lemari:L.subjek}};
}
