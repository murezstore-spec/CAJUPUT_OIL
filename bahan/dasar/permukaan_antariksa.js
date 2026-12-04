// DASAR: tanah Bulan/Mars, menggunakan alas luas dari dasar/tanah.js.
import { scene, lam } from '../../kartun.js';
import { tanah } from './tanah.js';
export const INFO={jenis:'dasar',nama:'permukaan_antariksa',versi:1};
export function permukaanAntariksa(ox=0,oz=0,opsi={}){
  const jenis=opsi.jenis==='mars'?'mars':'bulan';
  const n=scene.children.length;
  const R=tanah(ox,oz,{luas:Math.max(160,opsi.luas??200),jenis:'tanah',bukit:false});
  // Hanya ganti material mesh tanah yang BARU dibuat, bukan material bersama M.
  const alas=scene.children.slice(n).find(o=>o.isMesh&&o.geometry?.type==='PlaneGeometry');
  if(!alas)throw new Error('Alas tanah tidak ditemukan: cek kontrak dasar/tanah.js');
  alas.material=lam('mrz_antariksa_tanah_'+jenis,()=>({color:jenis==='mars'?'#b56849':'#999aa5'}));
  return {...R,grup:alas};
}
