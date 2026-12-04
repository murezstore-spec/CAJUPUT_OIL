// PRESET: vakum angkasa, tanpa tanah atau lintasan jalan. Area hanya untuk efek visual.
import { latarAngkasa } from '../potongan/latar_angkasa.js';
export const INFO={jenis:'preset',nama:'ruang_angkasa_dalam',versi:1};
export function ruangAngkasaDalam(ox=0,oz=0,opsi={}){
  latarAngkasa(ox,oz,{bumi:false});
  return {subjek:{at:[ox,0,oz],tinggi:5,lebar:6},area:{ruangEfek:[ox-3,oz-1,ox+3,oz+2]},titik:{pusatEfek:{at:[ox,0,oz],tinggi:2,lebar:2},langitBintang:{at:[ox,2,oz-18],tinggi:12,lebar:14}}};
}
