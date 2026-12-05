import {tanah} from "../dasar/tanah.js";
import {plane,lam,box} from "../../kartun.js";
import {pohonHutan,batuAlam,airAlam,gunungAlam} from "../potongan/bentang_alam_basic.js";
import {karangAlam,rumputLaut,gunungBerapiAlam,airTerjunAlam,esBongkah,pohonBakau,rumputPadang} from "../potongan/alam_lanjutan_basic_02.js";
const m=c=>lam("basic02_"+c,()=>({color:c}));
export const INFO={jenis:"preset",nama:"rawa_basic",versi:1};
export function rawaBasic(ox=0,oz=0,o={}){
if(o.tanah!==false)tanah(ox,oz,{jenis:"rumput",bukit:false});
const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],s=(x,y,z,tinggi,lebar)=>({at:[ox+x,y,oz+z],tinggi,lebar});
const W=airAlam(ox,oz-10,{lebar:38,panjang:18,warna:"#809e94"}),P=pohonBakau(ox-11,oz-5);for(const [x,z] of [[-15,-12],[-5,-13],[7,-11],[14,-6],[-14,2],[13,3]])pohonBakau(ox+x,oz+z);const B=batuAlam(ox+8,oz+4,{radius:1.5});plane(8,15,m("#b6a38a"),ox,.024,oz+8);return {subjek:s(0,0,-4,7,46),area:{tepian:a(-4,2,4,7),jalur:a(-3,7,3,14)},titik:{rawa:W.subjek,bakau:P.subjek,batu:B.subjek}};
}
