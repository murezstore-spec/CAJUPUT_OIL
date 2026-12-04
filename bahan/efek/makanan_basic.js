// Objek mandiri 600×600; latar transparan.
import {blob,ell,INK} from "../../kartun.js";
const B=(p,x,y,rx,ry,c,w=9)=>blob(p,ell(x,y,rx,ry,48),c,Math.max(rx,ry),w);
const P=(p,pts,c,w=9)=>p.poly(pts,c,w);
const L=(p,pts,c,w=9)=>p.line(pts,c,w);
const S=(p,pts,w=7,c=INK)=>p.stroke(pts,w,c);
const D=(p,x,y,r,c=INK)=>p.dot(x,y,r,c);
const A=(p,x,y,rx,ry,a,b,w=7,c=INK)=>p.arc(x,y,rx,ry,a,b,w,c);
const poly=(x,y,rx,ry,n,rot=0)=>Array.from({length:n},(_,i)=>[x+Math.cos(i*2*Math.PI/n+rot)*rx,y+Math.sin(i*2*Math.PI/n+rot)*ry]);
const seed=(i)=>((Math.sin(i*127.1+71.9)*43758.5453)%1+1)%1;
export const INFO={jenis:"efek",nama:"makanan_basic",versi:1};

export function fxNasi(p,t,o={}){B(p,300,305,218,135,"#eee5cc",10);for(let i=0;i<75;i++){const a=i*2.399,r=Math.sqrt(seed(i))*183,x=300+Math.cos(a)*r,y=267+Math.sin(a)*r*.48;p.rot=[i*.71,x,y];B(p,x,y,13,25,"#f4ebd7",3);p.rot=null;}P(p,[[74,312],[103,405],[167,483],[433,483],[497,405],[526,312],[454,371],[146,371]],"#8eb5b4",12);A(p,300,377,175,84,18,163,8,"#70999e");}
export function fxRoti(p,t,o={}){for(const [x,y] of [[350,275],[242,322]]){blob(p,[[x-152,y-74],[x-161,y-133],[x-91,y-179],[x+91,y-179],[x+161,y-133],[x+152,y-74],[x+127,y-43],[x+127,y+172],[x-127,y+172],[x-127,y-43]],"#c98e61",190,10);P(p,[[x-120,y-72],[x-130,y-118],[x-76,y-148],[x+76,y-148],[x+130,y-118],[x+120,y-72],[x+98,y-40],[x+98,y+145],[x-98,y+145],[x-98,y-40]],"#edd6aa",6);for(let i=0;i<20;i++)D(p,x-75+seed(i)*150,y-105+seed(i+8)*227,4,"#d2b68e");}}
export function fxTelur(p,t,o={}){B(p,215,300,145,219,"#d9b18b");B(p,390,365,141,159,"#f1e7d0");B(p,390,365,81,83,"#e7b65e");A(p,388,365,52,54,175,290,8,"#f4d48c");}
export function fxSusu(p,t,o={}){P(p,[[150,113],[450,113],[413,515],[187,515]],"#c1d7d7",11);P(p,[[167,194],[433,194],[399,496],[201,496]],"#efe7d3",5);B(p,300,194,133,33,"#f1eadb",6);B(p,300,113,150,30,"#dce9e1",10);S(p,[[186,235],[204,459]],10,"#f5f0db");}
export function fxDaging(p,t,o={}){const pts=[[67,285],[112,169],[227,106],[377,107],[483,177],[532,295],[464,423],[350,489],[194,470],[101,399]];blob(p,pts,"#c97878",221,12);p.clip(pts,()=>{for(let i=0;i<5;i++)L(p,[[90,189+i*58],[208,203+i*43],[339,159+i*52],[510,228+i*45]],"#e6b9a2",15);});A(p,301,299,190,145,200,330,11,"#edc6ac");}
export function fxPopcorn(p,t,o={}){for(let i=0;i<17;i++){const x=115+seed(i)*370,y=98+seed(i+31)*184,r=27+seed(i+4)*17;for(let j=0;j<4;j++)B(p,x+Math.cos(j*1.57)*r*.57,y+Math.sin(j*1.57)*r*.55,r*.72,r*.72,"#f0d9a1",5);}P(p,[[85,263],[515,263],[442,527],[158,527]],"#e6c5a2",12);for(const x of [156,244,332,420])P(p,[[x-29,272],[x+29,272],[300+(x-300)*.67+20,514],[300+(x-300)*.67-20,514]],"#c87772",0);B(p,300,381,74,53,"#f3e6c5",7);}
export function fxMi(p,t,o={}){p.g.save();p.g.translate(300,300);p.g.scale(0.91,0.91);p.g.translate(-300,-300);try{B(p,300,295,228,145,"#ba8f68");for(let i=0;i<9;i++){const y=193+i*26;const pts=Array.from({length:70},(_,j)=>[111+j*5.45,y+Math.sin(j*.26+i)*17]);L(p,pts,"#e8c47c",13);}P(p,[[72,313],[109,429],[185,506],[415,506],[491,429],[528,313],[449,379],[151,379]],"#8cacae",12);L(p,[[357,220],[526,66]],"#9c7557",15);L(p,[[380,236],[550,95]],"#b58f6a",15);}finally{p.g.restore();}}
