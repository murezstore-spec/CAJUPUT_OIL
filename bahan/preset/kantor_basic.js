// PRESET V3. Area dalam satu bidang tanah, titik adalah subjek kamera.
import {tanah} from "../dasar/tanah.js";
import {ruangTerbuka,mejaInterior,kursiInterior,lemariInterior,ranjangInterior,sofaInterior,kabinetDapur,papanInterior,alatLabInterior,monitorInterior} from "../potongan/interior_basic.js";
export const INFO={jenis:"preset",nama:"kantor_basic",versi:1};
export function kantorBasic(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{jenis:"tanah",bukit:false});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
 const R=ruangTerbuka(ox,oz,{lebar:18,panjang:14});const M=mejaInterior(ox-4,oz-2.5),K=kursiInterior(ox-4,oz-1.3),L=lemariInterior(ox+5,oz-5);mejaInterior(ox+5,oz-1.7);return {subjek:s(0,0,0,4,18),area:{lorong:a(-1.7,-3,2,5),depanMeja:a(-6,.2,-2,3)},titik:{meja:M.subjek,lemari:L.subjek,kursi:K.subjek}};
}
