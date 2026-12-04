// PRESET V3. Area dalam satu bidang tanah, titik adalah subjek kamera.
import {tanah} from "../dasar/tanah.js";
import {plane,lam,tree} from "../../kartun.js";
import {pohonHutan,batuAlam,gunungAlam,airAlam,pasirAlam,mulutGua} from "../potongan/bentang_alam_basic.js";
const m=c=>lam("alam_"+c,()=>({color:c}));
export const INFO={jenis:"preset",nama:"gua_basic",versi:1};
export function guaBasic(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{jenis:"tanah",bukit:false});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
 const G=mulutGua(ox,oz-4),B=batuAlam(ox+11,oz+2,{radius:2});for(const x of [-16,16])batuAlam(ox+x,oz-6,{radius:3});plane(6,19,m("#ab9480"),ox,.018,oz+3);return {subjek:s(0,0,-3,10,36),area:{depanGua:a(-7,3,7,12),lorong:a(-1.2,-3,1.2,2)},titik:{mulutGua:G.subjek,batu:B.subjek,pintuGua:s(0,0,-1,4,5)}};
}
