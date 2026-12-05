import {tanah} from "../dasar/tanah.js";
import {plane,lam,box} from "../../kartun.js";
import {pohonHutan,batuAlam,airAlam,gunungAlam} from "../potongan/bentang_alam_basic.js";
import {karangAlam,rumputLaut,gunungBerapiAlam,airTerjunAlam,esBongkah,pohonBakau,rumputPadang} from "../potongan/alam_lanjutan_basic_02.js";
const m=c=>lam("basic02_"+c,()=>({color:c}));
export const INFO={jenis:"preset",nama:"bawah_laut_basic",versi:1};
export function bawahLautBasic(ox=0,oz=0,o={}){
if(o.tanah!==false)tanah(ox,oz,{jenis:"rumput",bukit:false});
const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
plane(52,42,m("#b4b6a3"),ox,.03,oz);box(52,19,.35,m("#75a7ba"),ox,9.5,oz-20);const K=karangAlam(ox-7,oz-4),R=rumputLaut(ox+7,oz-3);for(const [x,z] of [[-15,-12],[-9,-13],[4,-11],[15,-9],[-14,7],[14,6]]){karangAlam(ox+x,oz+z);rumputLaut(ox+x+2,oz+z);}batuAlam(ox-9,oz+3,{radius:2});return {subjek:s(0,0,-4,7,40),area:{ruangEfek:a(-3,0,3,6)},titik:{karang:K.subjek,rumputLaut:R.subjek,dasarLaut:s(0,0,3,.2,8)}};
}
