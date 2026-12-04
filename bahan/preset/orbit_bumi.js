// PRESET: dek luar stasiun dengan Bumi di kejauhan. Tidak ada tanah planet.
import { box, lam } from '../../kartun.js';
import { latarAngkasa } from '../potongan/latar_angkasa.js';
import { modulAntariksa } from '../potongan/modul_antariksa.js';
export const INFO={jenis:'preset',nama:'orbit_bumi',versi:1};
export function orbitBumi(ox=0,oz=0,opsi={}){
  const m=(n,c)=>lam('mrz_dek_'+n,()=>({color:c})),floor=m('lantai','#aeb8c5'),rail=m('rangka','#57677b');
  if(opsi.tanah!==false){box(13,.32,13,floor,ox,-.16,oz);for(const x of [-6.25,6.25])for(const z of [-6.2,-2,2,6.2])box(.14,.9,.14,rail,ox+x,.45,oz+z);for(const x of [-6.25,6.25])box(.12,.12,12.4,rail,ox+x,.86,oz);}
  const H=modulAntariksa(ox,oz-3.5,{panel:true}),L=latarAngkasa(ox,oz,{bumi:true,xBumi:-4.5,yBumi:6,zBumi:-15,radius:4.7});
  return {subjek:{at:[ox,0,oz-5],tinggi:11,lebar:14},area:{dek:[ox-4.8,oz-.5,ox+4.8,oz+4.2]},titik:{bumi:L.bumi,modul:H.subjek,pintuModul:H.pintu,dek:{at:[ox,0,oz+1.5],tinggi:.4,lebar:9}}};
}
