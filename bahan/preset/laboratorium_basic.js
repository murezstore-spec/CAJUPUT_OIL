// PRESET V3. Area dalam satu bidang tanah, titik adalah subjek kamera.
import {tanah} from "../dasar/tanah.js";
import {ruangTerbuka,mejaInterior,kursiInterior,lemariInterior,ranjangInterior,sofaInterior,kabinetDapur,papanInterior,alatLabInterior,monitorInterior} from "../potongan/interior_basic.js";
export const INFO={jenis:"preset",nama:"laboratorium_basic",versi:1};
export function laboratoriumBasic(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{jenis:"tanah",bukit:false});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
 const R=ruangTerbuka(ox,oz,{lebar:18,panjang:14});const A=alatLabInterior(ox-4.5,oz-3),L=lemariInterior(ox+5,oz-5),M=mejaInterior(ox+5,oz-1);return {subjek:s(0,0,0,4,18),area:{lorong:a(-1.5,-3,2,5),depanAlat:a(-6,-1.8,-3,2)},titik:{alatLab:A.subjek,lemari:L.subjek,meja:M.subjek}};
}
