// PRESET V3. Area dalam satu bidang tanah, titik adalah subjek kamera.
import {tanah} from "../dasar/tanah.js";
import {ruangTerbuka,mejaInterior,kursiInterior,lemariInterior,ranjangInterior,sofaInterior,kabinetDapur,papanInterior,alatLabInterior,monitorInterior} from "../potongan/interior_basic.js";
export const INFO={jenis:"preset",nama:"ruang_tamu_basic",versi:1};
export function ruangTamuBasic(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{jenis:"tanah",bukit:false});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
 const R=ruangTerbuka(ox,oz,{lebar:18,panjang:14});const S=sofaInterior(ox,oz-4.5),M=mejaInterior(ox,oz-1,{tinggi:.7}),K=kursiInterior(ox+5,oz-1);return {subjek:s(0,0,0,4,18),area:{tengah:a(-3,1,3,4),jalur:a(-6,-2,-3,5)},titik:{sofa:S.subjek,meja:M.subjek,kursi:K.subjek}};
}
