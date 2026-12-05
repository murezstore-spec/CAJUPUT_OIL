import {tanah} from "../dasar/tanah.js";
import {plane,lam,box} from "../../kartun.js";
import {pohonHutan,batuAlam,airAlam,gunungAlam} from "../potongan/bentang_alam_basic.js";
import {karangAlam,rumputLaut,gunungBerapiAlam,airTerjunAlam,esBongkah,pohonBakau,rumputPadang} from "../potongan/alam_lanjutan_basic_02.js";
const m=c=>lam("basic02_"+c,()=>({color:c}));
export const INFO={jenis:"preset",nama:"air_terjun_basic",versi:1};
export function airTerjunBasic(ox=0,oz=0,o={}){
if(o.tanah!==false)tanah(ox,oz,{jenis:"rumput",bukit:false});
const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
const A=airTerjunAlam(ox,oz-10),P=pohonHutan(ox-12,oz-3,{tinggi:6});for(const [x,z] of [[-17,-10],[16,-10],[-15,5],[14,8]])pohonHutan(ox+x,oz+z,{tinggi:5});batuAlam(ox+9,oz-3,{radius:2});plane(5,13,m("#c3ac83"),ox,.023,oz+9);return {subjek:s(0,0,-5,11,38),area:{tepian:a(-6,3,6,8),jalur:a(-2,8,2,15)},titik:{airTerjun:A.subjek,kolam:s(0,0,-3.5,.15,10),pohon:P.subjek}};
}
