import {tanah} from "../dasar/tanah.js";
import {plane,lam,box} from "../../kartun.js";
import {pohonHutan,batuAlam,airAlam,gunungAlam} from "../potongan/bentang_alam_basic.js";
import {karangAlam,rumputLaut,gunungBerapiAlam,airTerjunAlam,esBongkah,pohonBakau,rumputPadang} from "../potongan/alam_lanjutan_basic_02.js";
const m=c=>lam("basic02_"+c,()=>({color:c}));
export const INFO={jenis:"preset",nama:"kutub_basic",versi:1};
export function kutubBasic(ox=0,oz=0,o={}){
if(o.tanah!==false)tanah(ox,oz,{jenis:"rumput",bukit:false});
const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
plane(52,48,m("#dce2dc"),ox,.026,oz);const G=gunungAlam(ox,oz-14,{radius:12,tinggi:15,salju:true,warna:"#b2c9d0"}),E=esBongkah(ox-11,oz+2);for(const [x,z] of [[-17,-8],[15,-6],[13,8],[-18,10]])esBongkah(ox+x,oz+z);return {subjek:s(0,0,-5,17,52),area:{dataran:a(-6,2,6,10),jalur:a(-2,10,2,17)},titik:{es:E.subjek,gunung:G.subjek,dataran:s(0,0,7,.2,12)}};
}
