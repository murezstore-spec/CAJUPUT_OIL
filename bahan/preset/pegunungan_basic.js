// PRESET V3. Area dalam satu bidang tanah, titik adalah subjek kamera.
import {tanah} from "../dasar/tanah.js";
import {plane,lam,tree} from "../../kartun.js";
import {pohonHutan,batuAlam,gunungAlam,airAlam,pasirAlam,mulutGua} from "../potongan/bentang_alam_basic.js";
const m=c=>lam("alam_"+c,()=>({color:c}));
export const INFO={jenis:"preset",nama:"pegunungan_basic",versi:1};
export function pegununganBasic(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{jenis:"rumput",bukit:false});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
 const G=gunungAlam(ox,oz-14,{radius:13,tinggi:21,salju:o.salju===true}),K=gunungAlam(ox-17,oz-12,{radius:8,tinggi:13});gunungAlam(ox+17,oz-13,{radius:9,tinggi:15});const B=batuAlam(ox+10,oz+2,{radius:2});for(const x of [-17,-11,17])pohonHutan(ox+x,oz+2,{tinggi:4});plane(4,20,m("#b69a75"),ox,.018,oz+6);return {subjek:s(0,0,-7,22,54),area:{lembah:a(-8,1,7,9),jalur:a(-1.7,-1,1.7,14)},titik:{puncak:G.subjek,gunungKiri:K.subjek,batu:B.subjek}};
}
