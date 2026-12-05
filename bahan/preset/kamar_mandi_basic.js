import {tanah} from "../dasar/tanah.js";
import {ruangTerbuka,mejaInterior,kursiInterior,lemariInterior,kabinetDapur,monitorInterior} from "../potongan/interior_basic.js";
import {mesinPabrikInterior,mejaBengkel,rakBelanja,kasirInterior,perabotMandi,rakBukuInterior} from "../potongan/interior_lanjutan_basic_02.js";
export const INFO={jenis:"preset",nama:"kamar_mandi_basic",versi:1};
export function kamarMandiBasic(ox=0,oz=0,o={}){
if(o.tanah!==false)tanah(ox,oz,{jenis:"tanah",bukit:false});
const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
ruangTerbuka(ox,oz,{lebar:12,panjang:10,dinding:"#c8dad5",lantai:"#bac9c5"});const M=perabotMandi(ox,oz-3.6);return {subjek:s(0,0,0,4,12),area:{depanWastafel:a(.2,-2,2.5,.2),lorong:a(-3,1,3,3.8)},titik:{perabotMandi:M.subjek,wastafel:s(1.03,0,-3.6,2.4,1.15),kloset:s(-.89,0,-3.5,1,.95)}};
}
