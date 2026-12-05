import {tanah} from "../dasar/tanah.js";
import {ruangTerbuka,mejaInterior,kursiInterior,lemariInterior,kabinetDapur,monitorInterior} from "../potongan/interior_basic.js";
import {mesinPabrikInterior,mejaBengkel,rakBelanja,kasirInterior,perabotMandi,rakBukuInterior} from "../potongan/interior_lanjutan_basic_02.js";
export const INFO={jenis:"preset",nama:"pabrik_interior_basic",versi:1};
export function pabrikInteriorBasic(ox=0,oz=0,o={}){
if(o.tanah!==false)tanah(ox,oz,{jenis:"tanah",bukit:false});
const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
ruangTerbuka(ox,oz,{lebar:20,panjang:14,dinding:"#b8c4c1",lantai:"#aeb5b1"});const K=mesinPabrikInterior(ox-5,oz-4),R=mesinPabrikInterior(ox+5,oz-4),M=mejaBengkel(ox-6,oz+1);return {subjek:s(0,0,0,4,20),area:{lorong:a(-2,-1,2,5),depanMesin:a(3,-1,7,1)},titik:{mesinKiri:K.subjek,mesinKanan:R.subjek,meja:M.subjek}};
}
