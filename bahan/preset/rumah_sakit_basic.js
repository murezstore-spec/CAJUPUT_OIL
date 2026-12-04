// PRESET V3. Area dalam satu bidang tanah, titik adalah subjek kamera.
import {tanah} from "../dasar/tanah.js";
import {ruangTerbuka,mejaInterior,kursiInterior,lemariInterior,ranjangInterior,sofaInterior,kabinetDapur,papanInterior,alatLabInterior,monitorInterior} from "../potongan/interior_basic.js";
export const INFO={jenis:"preset",nama:"rumah_sakit_basic",versi:1};
export function rumahSakitBasic(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{jenis:"tanah",bukit:false});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
 const R=ruangTerbuka(ox,oz,{lebar:18,panjang:14});const B=ranjangInterior(ox-4,oz-3,{warna:"#b3cdd0"}),L=lemariInterior(ox+6,oz-5,{warna:"#c2c6bb"}),M=mejaInterior(ox-6.3,oz-3,{lebar:1.2,panjang:.8});return {subjek:s(0,0,0,4,18),area:{sisiRanjang:a(-2,-4,1,1),lorong:a(2,0,6,5)},titik:{ranjang:B.subjek,lemari:L.subjek,meja:M.subjek}};
}
