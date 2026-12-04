// PRESET V3: jembatan di atas sungai kota. Area tokoh hanya di tepian/jalur datar.
import { lam, plane, tree } from "../../kartun.js";
import { tanah } from "../dasar/tanah.js";
import { jembatanKota } from "../potongan/jembatan_kota.js";
import { jalanKota } from "../potongan/jalan_kota.js";
import { lampuJalan } from "../potongan/perabot_kota.js";
import { rambuLaluLintas } from "../potongan/utilitas_kota.js";
export const INFO={jenis:"preset",nama:"jembatan_sungai_kota",versi:1};
export function jembatanSungaiKota(ox=0,oz=0,o={}){
 if(o.tanah!==false)tanah(ox,oz,{bukit:o.bukit!==false});
 const a=(x,z,X,Z)=>[ox+x,oz+z,ox+X,oz+Z],m=c=>lam("infra_sungai_"+c,()=>({color:c}));
 // Air adalah bidang ilustratif di atas alas tanah, bukan simulasi aliran.
 plane(12,48,m("#73b6c4"),ox,.025,oz);for(const x of [-5.75,5.75])plane(.45,48,m("#a4c5c1"),ox+x,.03,oz);
 for(let i=0;i<10;i++){const z=-21+i*4.6;for(const x of [-3.8,2.9])plane(1.1,.13,m("#a7d0d4"),ox+x,.032,oz+z);}
 const J=jembatanKota(ox,oz,{bentang:14,panjangRamp:9,lebar:7,tinggi:2.4});
 jalanKota(ox-22,oz,{panjang:12,lebar:6.52,trotoar:2});jalanKota(ox+22,oz,{panjang:12,lebar:6.52,trotoar:2});
 const L=lampuJalan(ox-19,oz-4.7,{lampu:o.lampu}),L2=lampuJalan(ox+19,oz-4.7,{lampu:o.lampu});
 const S=rambuLaluLintas(ox-22,oz+4.9,{jenis:"belok"});
 for(const x of [-12,12])for(const z of [-15,15])tree(ox+x,oz+z,1.1);
 return {subjek:{at:[ox,0,oz],tinggi:5,lebar:56},area:{trotoarKiri:a(-26,3.6,-17,4.5),trotoarKanan:a(17,3.6,26,4.8),tepianKiri:a(-10,7,-6.6,13),tepianKanan:a(6.6,7,10,13)},titik:{jembatan:J.subjek,dek:J.dek,sungai:{at:[ox,0,oz+10],tinggi:.25,lebar:12},rambu:S.subjek,lampu:L.subjek},lampu:on=>[L,L2].forEach(l=>l.lampu(on))};
}
