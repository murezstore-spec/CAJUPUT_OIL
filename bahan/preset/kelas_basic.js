// PRESET V3. Area dalam satu bidang tanah, titik adalah subjek kamera.
import {tanah} from "../dasar/tanah.js";
import {ruangTerbuka,mejaInterior,kursiInterior,lemariInterior,ranjangInterior,sofaInterior,kabinetDapur,papanInterior,alatLabInterior,monitorInterior} from "../potongan/interior_basic.js";
export const INFO={jenis:"preset",nama:"kelas_basic",versi:1};
export function kelasBasic(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{jenis:"tanah",bukit:false});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
 const R=ruangTerbuka(ox,oz,{lebar:18,panjang:14});const P=papanInterior(ox,oz-6.3),G=mejaInterior(ox-5,oz-4);let M;for(const x of [-5,5])for(const z of [-.7,2.5]){M=mejaInterior(ox+x,oz+z,{lebar:2.4});kursiInterior(ox+x,oz+z+1.15);}return {subjek:s(0,0,0,4,18),area:{depanKelas:a(-2,-4.5,2,-2.4),lorong:a(-2,-1.8,2,5)},titik:{papan:P.subjek,mejaGuru:G.subjek,mejaMurid:M.subjek}};
}
