// PRESET V3. Area dalam satu bidang tanah, titik adalah subjek kamera.
import {tanah} from "../dasar/tanah.js";
import {plane,lam,tree} from "../../kartun.js";
import {pohonHutan,batuAlam,gunungAlam,airAlam,pasirAlam,mulutGua} from "../potongan/bentang_alam_basic.js";
const m=c=>lam("alam_"+c,()=>({color:c}));
export const INFO={jenis:"preset",nama:"hutan_basic",versi:1};
export function hutanBasic(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{jenis:"rumput",bukit:false});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
 const P=pohonHutan(ox-10,oz-4,{tinggi:8});for(const [x,z,h] of [[-19,-15,6],[-11,-17,8],[-2,-15,7],[7,-18,9],[16,-14,7],[20,-5,6],[-20,2,7],[15,3,6],[-6,-7,5],[6,-8,6]])pohonHutan(ox+x,oz+z,{tinggi:h});const B=batuAlam(ox+8,oz+1,{radius:1.6});plane(5,24,m("#b69a75"),ox,.019,oz+3);return {subjek:s(0,0,-3,10,46),area:{jalur:a(-2,-2,2,13),lapanganKecil:a(-7,7,8,12)},titik:{pohonUtama:P.subjek,batu:B.subjek,jalur:s(0,0,6,.15,4)}};
}
