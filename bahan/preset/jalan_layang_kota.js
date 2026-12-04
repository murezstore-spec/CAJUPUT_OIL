// PRESET V3: jalan layang dengan jalan bawah, pilar dan jalur pejalan kaki di tanah.
import { lam, plane, tree } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
import { jalanKota } from "../potongan/jalan_kota.js";
import { jalanLayang } from "../potongan/jembatan_kota.js";
import { lampuJalan } from "../potongan/perabot_kota.js";
import { mobilStatis } from "../potongan/kendaraan_statis.js";
import { papanPenunjukJalan } from "../potongan/utilitas_kota.js";
export const INFO={jenis:"preset",nama:"jalan_layang_kota",versi:1};
export function jalanLayangKota(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z];
 const J=jalanLayang(ox,oz,{bentang:16,panjangRamp:16,lebar:7.2,tinggi:5.2});
 jalanKota(ox,oz,{panjang:46,lebar:7,trotoar:2.6,arah:Math.PI/2});
 jalanKota(ox-25.8,oz,{panjang:8,lebar:6.72,trotoar:2});jalanKota(ox+25.8,oz,{panjang:8,lebar:6.72,trotoar:2});
 const C=mobilStatis(ox-1.8,oz+9,{arah:Math.PI/2});const L=lampuJalan(ox+5.5,oz+13,{arah:Math.PI/2,lampu:o.lampu});
 const L2=lampuJalan(ox-5.5,oz-13,{arah:-Math.PI/2,lampu:o.lampu});const P=papanPenunjukJalan(ox+6.3,oz+18,{panah:"kiri"});
 for(const x of [-13,13])for(const z of [-12,12])tree(ox+x,oz+z,.95);
 plane(6,5,lam("infra_layang_plaza",()=>({color:"#c4baaa"})),ox+10,.01,oz+8);
 return {subjek:{at:[ox,0,oz],tinggi:6.3,lebar:59},area:{trotoarKiri:a(-5.1,5,-3.8,18),trotoarKanan:a(3.8,5,5.1,11),plaza:a(7.4,6,12.6,10)},titik:{jalanLayang:J.subjek,dek:J.dek,jalanBawah:{at:[ox,0,oz+3],tinggi:.2,lebar:7},pilar:{at:[ox+6.75,0,oz],tinggi:4.78,lebar:1.5},papanArah:P.subjek,mobil:C.subjek,lampu:L.subjek},lampu:on=>[L,L2].forEach(l=>l.lampu(on))};
}
