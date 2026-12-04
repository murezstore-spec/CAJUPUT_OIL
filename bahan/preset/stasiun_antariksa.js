// PRESET: interior kabin stasiun, dinding belakang terbuka berjendela; depan tanpa dinding agar kamera bebas.
import { box, lam } from '../../kartun.js';
import { latarAngkasa } from '../potongan/latar_angkasa.js';
export const INFO={jenis:'preset',nama:'stasiun_antariksa',versi:1};
export function stasiunAntariksa(ox=0,oz=0,opsi={}){
  const m=(n,c)=>lam('mrz_kabin_'+n,()=>({color:c})),floor=m('lantai','#a5acb6'),wall=m('dinding','#dedfd9'),rim=m('rangka','#697687'),screen=m('layar','#438a9f'),dark=m('gelap','#364a5f'),orange=m('aksen','#d39b58');
  const b=(w,h,d,mat,x,y,z)=>box(w,h,d,mat,ox+x,y,oz+z);
  if(opsi.tanah!==false)b(12,.24,9,floor,0,-.12,0);
  // Jendela 5 × 2.5 m tanpa kaca buram; Bumi di luar dapat terlihat.
  for(const x of [-4.25,4.25])b(3.5,4.6,.25,wall,x,2.3,-4.5);
  b(5,1,.25,wall,0,.5,-4.5);b(5,1.1,.25,wall,0,4.05,-4.5);
  for(const x of [-2.5,2.5])b(.18,2.6,.2,rim,x,2.3,-4.31);for(const y of [1,3.5])b(5.2,.16,.2,rim,0,y,-4.31);
  for(const x of [-5.8,5.8]){b(.25,3.7,2.7,wall,x,1.85,-3.15);b(.16,3.7,.19,rim,x,1.85,-1.77);}
  for(const x of [-3.95,3.95]){b(2.5,1.02,.85,dark,x,.51,-2.9);b(2.6,.13,.96,rim,x,1.08,-2.9);b(1.65,.9,.14,rim,x,1.8,-3.45);b(1.43,.67,.08,screen,x,1.8,-3.35);for(let i=0;i<5;i++)b(.16,.08,.14,i%2?orange:screen,x-.72+i*.31,1.19,-2.65);}
  const L=latarAngkasa(ox,oz,{bumi:true,bintang:true,xBumi:0,yBumi:3.4,zBumi:-15,radius:4.1});
  return {subjek:{at:[ox,0,oz-1],tinggi:4.6,lebar:12},area:{lorong:[ox-2.2,oz-2,ox+2.2,oz+3.5],depanKonsol:[ox-4.8,oz-1.7,ox+4.8,oz-.3]},titik:{jendela:{at:[ox,1,oz-4.25],tinggi:2.5,lebar:5},konsolKiri:{at:[ox-3.95,0,oz-2.85],tinggi:2.3,lebar:2.6},konsolKanan:{at:[ox+3.95,0,oz-2.85],tinggi:2.3,lebar:2.6},bumi:L.bumi}};
}
