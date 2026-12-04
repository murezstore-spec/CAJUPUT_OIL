// PRESET V3: Persimpangan empat arah, zebra cross, lampu lalu lintas, dan bangunan di sudut.
import { lam, plane, tree } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
const mat=(warna)=>lam("kota_permukaan_"+warna,()=>({color:warna}));
import { ruko } from "../bangunan/ruko.js";
import { persimpanganKota } from "../potongan/jalan_kota.js";
import { lampuLaluLintas,lampuJalan } from "../potongan/perabot_kota.js";
import { mobilStatis } from "../potongan/kendaraan_statis.js";
export const INFO={jenis:"preset",nama:"persimpangan_perkotaan",versi:1};
export function persimpanganPerkotaan(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false});
 const paving=(w,d,x,z,c,y=.009)=>plane(w,d,mat(c),ox+x,y,oz+z);
 const area=(x0,z0,x1,z1)=>[ox+x0,oz+z0,ox+x1,oz+z1];
 const titik=(at,tinggi,lebar)=>({at,tinggi,lebar});
 const hasil=(lebar,tinggi,z,area,titik,lampu)=>({subjek:{at:[ox,0,oz+z],tinggi,lebar},area,titik,lampu});
 persimpanganKota(ox,oz,{panjang:44,lebar:8});const T=ruko(ox-13,oz-10),U=ruko(ox+13,oz-10,{dinding:"#c8d4bd",aksen:"#ca9875"});
 const L=lampuLaluLintas(ox-6.3,oz-6.3),L2=lampuLaluLintas(ox+6.3,oz-6.3,{warna:"hijau"}),L3=lampuLaluLintas(ox-6.3,oz+6.3,{arah:Math.PI,warna:"hijau"}),L4=lampuLaluLintas(ox+6.3,oz+6.3,{arah:Math.PI});
 const C=mobilStatis(ox-13,oz+2.1),D=mobilStatis(ox+14,oz-2.1,{arah:Math.PI,warna:"#83a5c7"});tree(ox-15,oz+11,1);tree(ox+15,oz+11,1);
 return hasil(44,7,0,{trotoarKiri:area(-18,-6.4,-8,-4.45),trotoarKanan:area(8,-6.4,18,-4.45),trotoarDepan:area(-18,4.45,-8,6.4),penyeberangan:area(-6.7,-3.5,-4.5,3.5)},{lampuMerah:L.subjek,lampuHijau:L2.subjek,zebra:titik([ox-5.6,0,oz],.15,8),mobilKiri:C.subjek,mobilKanan:D.subjek,tokoKiri:T.subjek,tokoKanan:U.subjek},on=>[L,L2,L3,L4].forEach((r,i)=>r.lampu(on?(["merah","hijau","hijau","merah"][i]):false)));
}
