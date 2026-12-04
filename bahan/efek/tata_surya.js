// EFEK: Matahari, delapan planet, dan Pluto (planet katai). Setiap objek mandiri; ukuran ilustrasi bukan skala astronomis.
import { blob, ell, INK } from '../../kartun.js';
export const INFO = { jenis:'efek', nama:'tata_surya', versi:1 };
const tau=Math.PI*2;
function bola(p,warna,r=226){const pts=ell(300,300,r,r,96);blob(p,pts,warna,r,8);return pts;}
function garis(p,pts,warna,w=5){p.stroke(pts,w,warna);}
function pita(p,warna,y,h,t=0,r=226){
  const pts=[];for(let i=0;i<=32;i++){let x=65+i*470/32;pts.push([x,y+12*Math.sin(i*.27+t)]);}
  for(let i=32;i>=0;i--){let x=65+i*470/32;pts.push([x,y+h+12*Math.sin(i*.27+t)]);}p.poly(pts,warna,0);
}
function tutup(p,pts){p.poly(pts,null,8);}
export function fxMatahari(p,t,opsi={}){
  for(let i=0;i<16;i++){let a=i*tau/16+t*.055, r=244+5*Math.sin(t*2+i);p.poly([[300+Math.cos(a-.09)*191,300+Math.sin(a-.09)*191],[300+Math.cos(a)*r,300+Math.sin(a)*r],[300+Math.cos(a+.09)*191,300+Math.sin(a+.09)*191]],i%2?'#ef9a46':'#f8c35e',5);}
  const s=bola(p,'#f6bb47',193);p.clip(s,()=>{for(let i=0;i<7;i++){const a=i*2.39;let x=300+118*Math.cos(a),y=300+118*Math.sin(a);p.arc(x,y,25+8*(i%3),16+5*(i%3),15+t*18,265+t*18,6,'#d98537');}p.ell(245,222,58,25,'#ffe19a',0);});tutup(p,s);
}
export function fxPlanetMerkurius(p,t,opsi={}){
  const s=bola(p,'#a8a4a0');p.clip(s,()=>{for(const [x,y,r] of [[190,180,38],[340,170,53],[420,280,25],[254,333,62],[390,413,39],[140,340,22],[300,455,18]]){p.ell(x,y,r,r*.86,'#827f83',4);p.arc(x,y,r*.79,r*.68,10,155,4,'#d0c8b9');}});tutup(p,s);
}
export function fxPlanetVenus(p,t,opsi={}){
  const s=bola(p,'#e4bc78');p.clip(s,()=>{for(let i=0;i<7;i++)pita(p,['#f0d494','#ce9355','#efd3a0'][i%3],105+i*63,25,t*.35+i);});tutup(p,s);
}
export function fxBumi(p,t,opsi={}){
  const s=bola(p,'#519ace');p.clip(s,()=>{
    for(const pts of [ [[139,165],[211,123],[287,155],[302,201],[260,233],[237,274],[202,252],[194,211],[150,220]], [[238,279],[300,299],[329,351],[291,404],[277,460],[248,480],[229,407],[211,356]], [[334,151],[386,129],[455,174],[491,227],[459,265],[409,247],[372,270],[349,227],[319,207]], [[354,271],[415,283],[437,327],[400,393],[365,412],[344,360],[323,306]], [[432,389],[489,375],[509,415],[474,444],[430,438]] ])blob(p,pts,'#74ad67',55,4);
    for(const [x,y] of [[168,254],[390,113],[320,447]]){const dx=12*Math.sin(t*.5+y);p.ell(x+dx,y,47,13,'#e8f0e9',0);p.ell(x+dx+23,y-9,30,15,'#e8f0e9',0);}
    p.ell(300,94,98,22,'#e8f0e9',0);p.ell(295,510,115,20,'#e8f0e9',0);
  });tutup(p,s);
}
export function fxPlanetMars(p,t,opsi={}){
  const s=bola(p,'#d87d58');p.clip(s,()=>{p.poly([[150,245],[206,219],[251,249],[276,322],[248,371],[172,341]],'#a54c43',3);p.poly([[355,355],[431,312],[490,338],[465,406],[407,439]],'#ab5244',3);p.ell(380,196,48,33,'#b5644c',4);p.ell(235,420,38,24,'#bd6950',3);p.ell(300,99,80,22,'#f2e5d9',0);p.ell(304,510,60,17,'#e8ccbd',0);});tutup(p,s);
}
export function fxPlanetJupiter(p,t,opsi={}){
  const s=bola(p,'#dcc29c');p.clip(s,()=>{['#ad795f','#e6d4ad','#c28c63','#f2e1be','#b67b60','#d7b493'].forEach((c,i)=>pita(p,c,106+i*66,34,t*.22+i));p.ell(389,377,71,35,'#ad644b',5);p.ell(389,377,46,20,'#dc9670',0);p.arc(389,377,61,27,195,345,4,'#f1c4a0');});tutup(p,s);
}
function cincin(p,cx,cy,rx,ry,a0,a1,warna,w){const pts=[];for(let i=0;i<=64;i++){let a=a0+(a1-a0)*i/64;let x=rx*Math.cos(a),y=ry*Math.sin(a);pts.push([cx+x*.96-y*.28,cy+x*.28+y*.96]);}garis(p,pts,warna,w);}
export function fxPlanetSaturnus(p,t,opsi={}){
  for(const [r,w,c] of [[237,18,'#95806b'],[209,20,'#e6c997'],[179,13,'#bc976e']]){cincin(p,300,300,r,r*.33,Math.PI,tau,INK,w+7);cincin(p,300,300,r,r*.33,Math.PI,tau,c,w);}
  const s=bola(p,'#dec38d',158);p.clip(s,()=>{for(let i=0;i<5;i++)pita(p,['#c7a06d','#f1ddb2'][i%2],165+i*55,19,t*.12+i);});tutup(p,s);
  for(const [r,w,c] of [[237,18,'#95806b'],[209,20,'#e6c997'],[179,13,'#bc976e']]){cincin(p,300,300,r,r*.33,0,Math.PI,INK,w+7);cincin(p,300,300,r,r*.33,0,Math.PI,c,w);}
}
export function fxPlanetUranus(p,t,opsi={}){
  const s=bola(p,'#8bd1d0');p.clip(s,()=>{pita(p,'#a5e0dd',205,28,t*.16);pita(p,'#70babb',382,32,t*.12);p.ell(240,172,76,24,'#b9e6de',0);});tutup(p,s);
  // Cincin Uranus tipis, miring hampir tegak.
  const pts=[];for(let i=0;i<=36;i++){const a=i*Math.PI/36;pts.push([300+68*Math.sin(a)+48*Math.cos(a),300-242*Math.cos(a)]);}garis(p,pts,'#d5e7df',5);
}
export function fxPlanetNeptunus(p,t,opsi={}){
  const s=bola(p,'#537fca');p.clip(s,()=>{for(let i=0;i<5;i++)pita(p,['#7199dd','#4669ae'][i%2],139+i*75,20,t*.28+i);p.ell(392,352,66,32,'#3b5599',4);p.ell(223,217,60,13,'#b4d3f0',0);p.ell(420,405,42,10,'#a3c3e9',0);});tutup(p,s);
}
export function fxPlanetPluto(p,t,opsi={}){
  const s=bola(p,'#bfa69a');p.clip(s,()=>{p.poly([[160,195],[220,144],[301,166],[362,144],[437,207],[405,280],[327,358],[251,307],[190,264]],'#e8d7c1',4);p.ell(188,372,47,37,'#997d77',3);p.ell(386,414,59,26,'#a78b80',4);p.ell(418,222,33,20,'#bfa99d',2);});tutup(p,s);
}
