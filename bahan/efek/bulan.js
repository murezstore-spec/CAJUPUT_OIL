// EFEK: lima fase Bulan. Sisi kanan terang = fase membesar; ilustrasi orientasi standar.
import { blob, ell } from '../../kartun.js';
export const INFO = { jenis: 'efek', nama: 'bulan', versi: 1 };
const kawah = [[-86,-91,27], [55,-120,35], [108,-12,21], [-118,48,34], [5,93,44], [89,128,18], [-45,-4,15]];
function fase(p, t, k) {
  const x=300,y=300,r=232, bentuk=ell(x,y,r,r,96);
  blob(p,bentuk,'#535970',r,8);
  for(const [dx,dy,s] of kawah) p.ell(x+dx,y+dy,s,s*.86,'#484e65',3);
  if(k===0) return;
  const tepi=[];
  // Terminator elips: 1-2k = koefisien lebar sisi gelap.
  for(let i=0;i<=64;i++){const a=-Math.PI/2+i*Math.PI/64;tepi.push([x+r*Math.cos(a),y+r*Math.sin(a)]);}
  for(let i=64;i>=0;i--){const a=-Math.PI/2+i*Math.PI/64;tepi.push([x+r*(1-2*k)*Math.cos(a),y+r*Math.sin(a)]);}
  p.clip(tepi,()=>{
    p.poly(bentuk,'#e7e2d2',0);
    p.ell(231,234,159,157,'#f1ecdc',0);
    for(const [dx,dy,s] of kawah){p.ell(x+dx,y+dy,s,s*.86,'#b9b9b6',3);p.arc(x+dx,y+dy,s*.77,s*.65,25,160,3,'#f6ecd5');}
  });
  p.poly(bentuk,null,8);
}
export function fxBulanBaru(p,t,opsi={}){fase(p,t,0);}
// Fase TERPOTONG (sabit, separuh, cembung): hanya bagian terang yang digambar (tanpa bola gelap), supaya di langit terlihat seperti bulan sabit kartun.
function sabitPotong(p, k) {
  const r=232, y=300, kiri=k<=.5?0:-r*(2*k-1), x=300-(r+kiri)/2, tepi=[];   // digeser supaya bentuk terang berada di tengah kartu
  for(let i=0;i<=64;i++){const a=-Math.PI/2+i*Math.PI/64;tepi.push([x+r*Math.cos(a),y+r*Math.sin(a)]);}
  for(let i=64;i>=0;i--){const a=-Math.PI/2+i*Math.PI/64;tepi.push([x+r*(1-2*k)*Math.cos(a),y+r*Math.sin(a)]);}
  blob(p,tepi,'#ece6d3',r,8);
  p.clip(tepi,()=>{for(const [dx,dy,s] of kawah){p.ell(x+dx,y+dy,s,s*.86,'#c9c6bd',3);p.arc(x+dx,y+dy,s*.77,s*.65,25,160,3,'#f6ecd5');}});
  p.poly(tepi,null,8);
}
export function fxBulanSabit(p,t,opsi={}){sabitPotong(p,.3);}
export function fxBulanSeparuh(p,t,opsi={}){sabitPotong(p,.5);}
export function fxBulanCembung(p,t,opsi={}){sabitPotong(p,.77);}
export function fxBulanPurnama(p,t,opsi={}){fase(p,t,1);}
