import {tanah} from "../dasar/tanah.js";
import {plane,lam,box} from "../../kartun.js";
import {pohonHutan,batuAlam,airAlam,gunungAlam} from "../potongan/bentang_alam_basic.js";
import {karangAlam,rumputLaut,gunungBerapiAlam,airTerjunAlam,esBongkah,pohonBakau,rumputPadang} from "../potongan/alam_lanjutan_basic_02.js";
const m=c=>lam("basic02_"+c,()=>({color:c}));
export const INFO={jenis:"preset",nama:"padang_rumput_basic",versi:1};
export function padangRumputBasic(ox=0,oz=0,o={}){
if(o.tanah!==false)tanah(ox,oz,{jenis:"rumput",bukit:false});
const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
plane(52,44,m("#a1b77f"),ox,.024,oz);const R=rumputPadang(ox-7,oz+3),P=pohonHutan(ox-16,oz-12,{tinggi:7}),B=batuAlam(ox+12,oz-5,{radius:1.5});for(let i=0;i<18;i++){const x=(i%2?1:-1)*(7+i%6*2),z=-13+Math.floor(i/2)*3;rumputPadang(ox+x,oz+z);}return {subjek:s(0,0,-4,8,48),area:{lapang:a(-4,-5,4,8),jalur:a(-2,8,2,15)},titik:{rumput:R.subjek,pohon:P.subjek,batu:B.subjek}};
}
