// PRESET V3. Area dalam satu bidang tanah, titik adalah subjek kamera.
import {tanah} from "../dasar/tanah.js";
import {plane,lam,tree} from "../../kartun.js";
import {pohonHutan,batuAlam,gunungAlam,airAlam,pasirAlam,mulutGua} from "../potongan/bentang_alam_basic.js";
const m=c=>lam("alam_"+c,()=>({color:c}));
export const INFO={jenis:"preset",nama:"danau_basic",versi:1};
export function danauBasic(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{jenis:"rumput",bukit:false});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
 const W=airAlam(ox,oz-6,{lebar:33,panjang:18});const B=batuAlam(ox-19,oz+3,{radius:1.5}),P=pohonHutan(ox+21,oz+1,{tinggi:6});for(const x of [-19,-10,0,12,20])pohonHutan(ox+x,oz-19,{tinggi:5.3});for(const x of [-16,-8,8,16])batuAlam(ox+x,oz+3,{radius:.5});return {subjek:s(0,0,-4,8,48),area:{tepiDanau:a(-7,4,7,10),jalur:a(-15,11,15,14)},titik:{danau:W.subjek,batu:B.subjek,pohon:P.subjek}};
}
