// PRESET: area peluncuran di Bumi, roket statis + menara layanan + jalur aman.
import { box, lam, plane } from '../../kartun.js';
import { tanah } from '../dasar/tanah.js';
import { roketStatis } from '../potongan/roket_statis.js';
export const INFO={jenis:'preset',nama:'landasan_roket',versi:1};
export function landasanRoket(ox=0,oz=0,opsi={}){
  if(opsi.tanah!==false)tanah(ox,oz,{jenis:'tanah',bukit:true});
  const m=(n,c)=>lam('mrz_landasan_'+n,()=>({color:c})),pad=m('beton','#a3a5a7'),steel=m('rangka','#6a7887'),orange=m('aksen','#d88c4e');
  const b=(w,h,d,mat,x,y,z)=>box(w,h,d,mat,ox+x,y,oz+z);
  b(9,.18,9,pad,0,.09,-5);plane(3,8,pad,ox,.008,oz+3.5);
  const R=roketStatis(ox,oz-5,opsi);R.grup.position.y=.18;R.subjek.at[1]=.18;
  for(const x of [-5.5,-3.8])for(const z of [-6.5,-4.8])b(.22,10,.22,steel,x,5,z);
  for(let y=1;y<=9;y+=2){for(const z of [-6.5,-4.8])b(1.9,.17,.18,steel,-4.65,y,z);for(const x of [-5.5,-3.8])b(.18,.17,1.9,steel,x,y,-5.65);}
  b(2.1,.22,2.1,steel,-4.65,9.9,-5.65);b(2.7,.2,.8,orange,-2.35,7.4,-5.65);
  return {subjek:{at:[ox-1.2,0,oz-3],tinggi:Math.max(11,R.subjek.tinggi+.18),lebar:13},area:{zonaObservasi:[ox-5,oz+1,ox+5,oz+6],jalurMasuk:[ox-1.2,oz-.3,ox+1.2,oz+3.5]},titik:{roket:R.subjek,menara:{at:[ox-4.65,0,oz-5.65],tinggi:10.1,lebar:2.2},landasan:{at:[ox,0,oz-5],tinggi:.18,lebar:9}}};
}
