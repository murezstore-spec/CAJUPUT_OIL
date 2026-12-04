// PRESET V3. Area dalam satu bidang tanah, titik adalah subjek kamera.
import {tanah} from "../dasar/tanah.js";
import {plane,lam,tree} from "../../kartun.js";
import {pohonHutan,batuAlam,gunungAlam,airAlam,pasirAlam,mulutGua} from "../potongan/bentang_alam_basic.js";
const m=c=>lam("alam_"+c,()=>({color:c}));
export const INFO={jenis:"preset",nama:"pantai_basic",versi:1};
export function pantaiBasic(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{jenis:"pasir",bukit:false});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
 const W=airAlam(ox,oz-13,{lebar:52,panjang:22});plane(52,19,m("#e1c99c"),ox,.015,oz+7);const B=batuAlam(ox-20,oz+1,{radius:1.2});const P=pohonHutan(ox+20,oz+9,{tinggi:5});return {subjek:s(0,0,-3,6,52),area:{pasir:a(-17,0,17,9),jalurPantai:a(-17,10,17,14)},titik:{laut:W.subjek,batu:B.subjek,pohon:P.subjek}};
}
