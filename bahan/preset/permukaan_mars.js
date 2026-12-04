// PRESET: permukaan Mars merah, habitat dan dataran kosong untuk aktivitas.
import { permukaanAntariksa } from '../dasar/permukaan_antariksa.js';
import { medanPlanet } from '../potongan/medan_planet.js';
import { modulAntariksa } from '../potongan/modul_antariksa.js';
export const INFO={jenis:'preset',nama:'permukaan_mars',versi:1};
export function permukaanMars(ox=0,oz=0,opsi={}){
  if(opsi.tanah!==false)permukaanAntariksa(ox,oz,{jenis:'mars'});
  const M=medanPlanet(ox,oz,{jenis:'mars'}),H=modulAntariksa(ox,oz-7,{panel:false,warna:'#e3c5a7'});
  return {subjek:{at:[ox,0,oz-2],tinggi:5,lebar:23},area:{dataran:[ox-4,oz-2,ox+4,oz+6],jalurHabitat:[ox-1.5,oz-5.5,ox+1.5,oz-2]},titik:{habitat:H.subjek,pintuHabitat:H.pintu,kawah:M.kawah,batu:M.batu}};
}
