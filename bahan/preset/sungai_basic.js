// PRESET V3. Area dalam satu bidang tanah, titik adalah subjek kamera.
import {tanah} from "../dasar/tanah.js";
import {plane,lam,tree} from "../../kartun.js";
import {pohonHutan,batuAlam,gunungAlam,airAlam,pasirAlam,mulutGua} from "../potongan/bentang_alam_basic.js";
const m=c=>lam("alam_"+c,()=>({color:c}));
export const INFO={jenis:"preset",nama:"sungai_basic",versi:1};
export function sungaiBasic(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{jenis:"rumput",bukit:false});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
 const W=airAlam(ox,oz-3,{lebar:48,panjang:9});const B=batuAlam(ox-15,oz+3,{radius:1.4}),P=pohonHutan(ox+18,oz+6,{tinggi:6});for(const x of [-20,-10,3,15]){batuAlam(ox+x,oz-8,{radius:.65});pohonHutan(ox+x,oz-13,{tinggi:5});}return {subjek:s(0,0,-2,8,50),area:{tepiDepan:a(-12,3,12,9),tepiBelakang:a(-15,-11,12,-9)},titik:{sungai:W.subjek,batu:B.subjek,pohon:P.subjek}};
}
