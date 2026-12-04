// PRESET V3. Area dalam satu bidang tanah, titik adalah subjek kamera.
import {tanah} from "../dasar/tanah.js";
import {plane,lam,tree} from "../../kartun.js";
import {pohonHutan,batuAlam,gunungAlam,airAlam,pasirAlam,mulutGua} from "../potongan/bentang_alam_basic.js";
const m=c=>lam("alam_"+c,()=>({color:c}));
export const INFO={jenis:"preset",nama:"gurun_basic",versi:1};
export function gurunBasic(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{jenis:"pasir",bukit:false});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
 const D=pasirAlam(ox-11,oz-12,{radius:10,tinggi:4});pasirAlam(ox+12,oz-12,{radius:11,tinggi:4.5});pasirAlam(ox-18,oz+4,{radius:5,tinggi:1.8});const B=batuAlam(ox+17,oz+2,{radius:1.4,warna:"#b4a08a"});return {subjek:s(0,0,-3,6,52),area:{dataran:a(-8,2,11,11),jalur:a(-2,-3,2,13)},titik:{bukitPasir:D.subjek,batu:B.subjek}};
}
