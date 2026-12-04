// EFEK: fenomena astronomi mandiri; ilustrasi edukasi, bukan foto atau simulasi fisika.
import { blob, ell, INK } from '../../kartun.js';
export const INFO = { jenis:'efek', nama:'fenomena_angkasa', versi:1 };
const tau=Math.PI*2;
function bintang(p,x,y,r,c='#f4ce68',n=5){const a=[];for(let i=0;i<n*2;i++){let th=-Math.PI/2+i*Math.PI/n,rr=i%2?r*.43:r;a.push([x+Math.cos(th)*rr,y+Math.sin(th)*rr]);}blob(p,a,c,r*.45,6);}
export function fxBintang(p,t,opsi={}){
  bintang(p,300,300,225*(.96+.04*Math.sin(t*2)));for(const [x,y,r] of [[94,115,35],[487,122,26],[505,461,36],[100,453,25]])bintang(p,x,y,r*(.82+.18*Math.sin(t*3+x)),'#f7dfa2',4);
}
function batu(p,x,y,r,t=0){const pts=[];for(let i=0;i<12;i++){let a=i*tau/12+t*.07,rr=r*(.84+.14*Math.sin(i*7.3+1));pts.push([x+rr*Math.cos(a),y+rr*Math.sin(a)]);}blob(p,pts,'#a58e83',r,8);p.ell(x-r*.25,y-r*.26,r*.24,r*.18,'#75686d',4);p.ell(x+r*.31,y+r*.29,r*.18,r*.13,'#827278',3);}
export function fxAsteroid(p,t,opsi={}){batu(p,300,300,245,t);}
export function fxKomet(p,t,opsi={}){
  p.poly([[472,84],[334,239],[245,424],[142,465],[109,402],[221,250]],'#a3dce1',6);
  p.poly([[499,112],[340,293],[218,443],[141,447],[244,330]],'#d9f1ed',0);
  p.poly([[420,65],[300,250],[180,404],[123,418],[208,244]],'#70b3ce',4);
  blob(p,ell(177,410,91,91,64),'#c7ece5',91,8);batu(p,177,410,54,t);
}
export function fxMeteor(p,t,opsi={}){
  const u=9*Math.sin(t*5);p.poly([[513,61],[366,281],[433,220],[311,456],[197,494],[93,423],[158,302],[161,358],[280,180],[268,251]],'#e87e44',8);
  p.poly([[405,191+u],[302,385],[225,473],[139,429],[182,350],[219,374],[292,261]],'#f6c663',5);
  batu(p,210,414,86,t);p.stroke([[401,112],[466,53]],6,'#f3c375');
}
export function fxGalaksi(p,t,opsi={}){
  const warna=['#9ba5e1','#b7b8eb','#d0b0e7','#f0d9a9'];
  for(let j=0;j<3;j++){
    const pts=[];for(let i=0;i<=75;i++){const u=i/75,r=22+216*u,a=j*tau/3+u*5.4+t*.07;pts.push([300+r*Math.cos(a),300+r*.88*Math.sin(a)]);}
    p.stroke(pts,41,'#7776a6');p.stroke(pts,24,warna[j]);
    for(let i=7;i<72;i+=5){const [x,y]=pts[i];p.ell(x,y,4+(i%4),4+(i%4),warna[3],0);}
  }blob(p,ell(300,300,64,52,64),'#f2dba4',55,6);
}
export function fxNebula(p,t,opsi={}){
  const clouds=[[160,236,96,77,'#8d87c2'],[260,167,111,84,'#a69ad6'],[377,200,108,97,'#b794cd'],[446,316,85,110,'#cf9ab8'],[350,413,118,87,'#ad89c6'],[207,403,111,91,'#7c9ccf'],[152,325,92,73,'#79b2c8'],[300,294,131,100,'#ccabd7']];
  for(const [x,y,rx,ry,c] of clouds)blob(p,ell(x,y,rx,ry,48),c,Math.min(rx,ry),3);
  for(let i=0;i<18;i++){const a=i*2.399,r=35+(i*37%165);const x=300+r*Math.cos(a),y=300+r*Math.sin(a)*.84;p.ell(x,y,3.5+2*Math.sin(t*2+i)**2,3.5+2*Math.sin(t*2+i)**2,'#f8e7c4',0);}bintang(p,313,269,39,'#f9e2b0',4);
}
export function fxBlackHole(p,t,opsi={}){
  // Cakram akresi miring; lingkaran gelap di tengah bukan lubang transparan.
  const ring=(rx,ry,warna,w,a0=0,a1=tau)=>{const pts=[];for(let i=0;i<=80;i++){const a=a0+(a1-a0)*i/80,x=rx*Math.cos(a),y=ry*Math.sin(a);pts.push([300+x*.94-y*.34,300+x*.34+y*.94]);}p.stroke(pts,w,warna);};
  ring(226,92,'#985c66',31);ring(202,74,'#e59a58',27);ring(169,57,'#f6d18c',17);
  blob(p,ell(300,300,136,136,96),'#282735',136,9);ring(202,74,'#f3b46d',21,0,Math.PI);ring(173,55,'#f8d99c',10,0,Math.PI);
  const a=t*.55; p.ell(300+205*Math.cos(a),300+74*Math.sin(a)+62*Math.cos(a),8,6,'#f8dfaa',0);
}
export function fxGerhanaMatahari(p,t,opsi={}){
  for(let i=0;i<20;i++){const a=i*tau/20,r=249+4*Math.sin(t*3+i);p.poly([[300+207*Math.cos(a-.075),300+207*Math.sin(a-.075)],[300+r*Math.cos(a),300+r*Math.sin(a)],[300+207*Math.cos(a+.075),300+207*Math.sin(a+.075)]],'#f5cf83',2);}
  blob(p,ell(300,300,218,218,96),'#f7d794',218,5);blob(p,ell(300,300,193,193,96),'#393745',193,7);p.arc(300,300,211,211,200,315,5,'#f9e9b7');
}
export function fxGerhanaBulan(p,t,opsi={}){
  blob(p,ell(300,300,232,232,96),'#ba6952',232,8);
  for(const [x,y,r] of [[184,205,35],[340,166,43],[417,298,27],[255,366,49],[369,430,32]]){p.ell(x,y,r,r*.83,'#965449',3);p.arc(x,y,r*.78,r*.65,20,155,4,'#db8e6b');}
}
function horizon(p,t,terbit){const y=340+(terbit?-1:1)*Math.sin(Math.min(1,Math.max(0,t/4))*Math.PI/2)*36;const clip=[[47,48],[553,48],[553,371],[47,371]];
  p.clip(clip,()=>{for(let i=0;i<11;i++){const a=Math.PI+i*Math.PI/10;const r=215;p.stroke([[300+Math.cos(a)*173,y+Math.sin(a)*173],[300+Math.cos(a)*r,y+Math.sin(a)*r]],9,terbit?'#f4c75c':'#e39854');}blob(p,ell(300,y,155,155,72),terbit?'#f5ce6d':'#e78b52',155,7);});
  p.stroke([[61,372],[539,372]],9,INK);for(const [yy,w] of [[406,280],[440,190],[475,110]])p.stroke([[300-w/2,yy],[300+w/2,yy]],9,terbit?'#d6ae64':'#bb7856');
  // Panah tipis menunjukkan beda arah terbit/terbenam.
  const ay=terbit?105:225,by=terbit?225:105;p.stroke([[500,by],[500,ay]],8,terbit?'#68a67c':'#b66e61');p.poly([[500,ay],[486,ay+(terbit?22:-22)],[514,ay+(terbit?22:-22)]],terbit?'#68a67c':'#b66e61',3);
}
export function fxMatahariTerbit(p,t,opsi={}){horizon(p,t,true);}
export function fxMatahariTerbenam(p,t,opsi={}){horizon(p,t,false);}
