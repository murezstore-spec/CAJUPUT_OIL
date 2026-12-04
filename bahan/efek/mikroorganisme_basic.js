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
export const INFO={jenis:"efek",nama:"mikroorganisme_basic",versi:1};
function bakteri(p,x,y,rx,ry,c,rot=0){p.rot=[rot,x,y];B(p,x,y,rx,ry,c);for(let i=0;i<13;i++){const a=i*2.399;D(p,x+Math.cos(a)*rx*.65*seed(i),y+Math.sin(a)*ry*.7*seed(i+21),9,"#6f9c8d");}p.rot=null;}
export function fxBakteriBulat(p,t,o={}){for(const [x,y] of [[180,151],[333,124],[435,239],[248,280],[128,348],[360,397],[248,479]])bakteri(p,x,y,62,62,"#a7ca8a");}
export function fxBakteriBatang(p,t,o={}){for(const [x,y,a] of [[180,151,-.45],[390,280,.75],[200,432,-.8]]){bakteri(p,x,y,54,110,"#9ed0b7",a);L(p,[[x+35,y+63],[x+92,y+96],[x+130,y+55]],"#75a99a",10);}}
export function fxBakteriSpiral(p,t,o={}){for(const b of [175,363]){const pts=Array.from({length:90},(_,i)=>[70+i*5.1,b+Math.sin(i*.18)*66]);L(p,pts,"#a9c99b",39);S(p,pts,4,"#76a587");}}
export function fxVirus(p,t,o={}){for(let i=0;i<14;i++){const a=i*Math.PI/7,x=300+Math.cos(a)*196,y=300+Math.sin(a)*196;L(p,[[300+Math.cos(a)*151,300+Math.sin(a)*151],[x,y]],"#d68e93",21);B(p,x,y,24,24,"#e6a2a4",6);}B(p,300,300,157,157,"#b49acb");for(let i=0;i<22;i++){const a=i*2.4,r=24+seed(i)*109;B(p,300+Math.cos(a)*r,300+Math.sin(a)*r,14,12,"#927db1",4);}}
export function fxJamurMikro(p,t,o={}){for(const [x,y] of [[128,471],[300,480],[470,471]]){L(p,[[300,515],[x,y],[x,280],[x+26,173]],"#b6a0cc",24);L(p,[[x,331],[x-55,262]],"#b6a0cc",17);B(p,x+26,139,56,68,"#9a80b6");for(let i=0;i<7;i++){const a=i*.9;B(p,x+26+Math.cos(a)*42,139+Math.sin(a)*52,15,15,"#c7b2d9",4);}}}
export function fxAmoeba(p,t,o={}){const pts=[[74,275],[111,199],[172,187],[176,100],[250,68],[307,140],[399,100],[463,171],[439,246],[527,297],[497,378],[411,388],[389,493],[306,524],[243,456],[146,486],[89,421],[121,352]];blob(p,pts,"#a8cbb0",215,11);B(p,290,291,71,65,"#b69ac8");for(const [x,y,r] of [[173,270,24],[395,268,32],[258,408,28],[360,375,20]])B(p,x,y,r,r,"#e5dca9",5);}
