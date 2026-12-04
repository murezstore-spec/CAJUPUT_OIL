// PRESET V3. Area dalam satu bidang tanah, titik adalah subjek kamera.
import {tanah} from "../dasar/tanah.js";
import {plane,lam,tree} from "../../kartun.js";
import {pohonHutan,batuAlam,gunungAlam,airAlam,pasirAlam,mulutGua} from "../potongan/bentang_alam_basic.js";
const m=c=>lam("alam_"+c,()=>({color:c}));
export const INFO={jenis:"preset",nama:"laut_basic",versi:1};
export function lautBasic(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{jenis:"pasir",bukit:false});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
 const W=airAlam(ox,oz-4,{lebar:52,panjang:42});plane(15,10,m("#ddc496"),ox,.027,oz+9);const B=batuAlam(ox-5,oz+11,{radius:1});pohonHutan(ox+5,oz+11,{tinggi:4});return {subjek:s(0,0,-4,5,52),area:{pulau:a(-3,6,3,12)},titik:{laut:W.subjek,pulau:s(0,0,9,.15,10),batu:B.subjek}};
}
