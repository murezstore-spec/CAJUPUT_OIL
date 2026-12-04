// PRESET: permukaan Bulan, area jalan dan habitat; mood malam untuk langit bintang.
import { permukaanAntariksa } from '../dasar/permukaan_antariksa.js';
import { medanPlanet } from '../potongan/medan_planet.js';
import { modulAntariksa } from '../potongan/modul_antariksa.js';
import { latarAngkasa } from '../potongan/latar_angkasa.js';
export const INFO={jenis:'preset',nama:'permukaan_bulan',versi:1};
export function permukaanBulan(ox=0,oz=0,opsi={}){
  if(opsi.tanah!==false)permukaanAntariksa(ox,oz,{jenis:'bulan'});
  const M=medanPlanet(ox,oz,{jenis:'bulan'}),H=modulAntariksa(ox,oz-7,{panel:false}),L=latarAngkasa(ox,oz,{bumi:true,xBumi:6,yBumi:7,zBumi:-18,radius:3.2});
  return {subjek:{at:[ox,0,oz-3],tinggi:11,lebar:22},area:{dataran:[ox-4,oz-2,ox+4,oz+6],jalurHabitat:[ox-1.5,oz-5.5,ox+1.5,oz-2]},titik:{habitat:H.subjek,pintuHabitat:H.pintu,kawah:M.kawah,batu:M.batu,bumi:L.bumi}};
}
