import {tanah} from "../dasar/tanah.js";
import {plane,lam,box} from "../../kartun.js";
import {pohonHutan,batuAlam,airAlam,gunungAlam} from "../potongan/bentang_alam_basic.js";
import {karangAlam,rumputLaut,gunungBerapiAlam,airTerjunAlam,esBongkah,pohonBakau,rumputPadang} from "../potongan/alam_lanjutan_basic_02.js";
const m=c=>lam("basic02_"+c,()=>({color:c}));
export const INFO={jenis:"preset",nama:"gunung_berapi_basic",versi:1};
export function gunungBerapiBasic(ox=0,oz=0,o={}){
if(o.tanah!==false)tanah(ox,oz,{jenis:"rumput",bukit:false});
const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
plane(52,42,m("#b6a398"),ox,.022,oz);const G=gunungBerapiAlam(ox,oz-12,{radius:13,tinggi:18}),B=batuAlam(ox+13,oz+4,{radius:2});for(const [x,z] of [[-19,-5],[18,-8],[-17,6],[14,12]])batuAlam(ox+x,oz+z,{radius:1.4});return {subjek:s(0,0,-8,19,50),area:{observasi:a(-6,6,6,13),jalur:a(-2,1,2,15)},titik:{gunung:G.subjek,kawah:s(0,15, -12,3,8),batuan:B.subjek}};
}
