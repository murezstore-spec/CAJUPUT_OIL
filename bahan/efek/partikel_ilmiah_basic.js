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
export const INFO={jenis:"efek",nama:"partikel_ilmiah_basic",versi:1};

export function fxAtom(p,t,o={}){for(const a of [0,Math.PI/3,-Math.PI/3]){p.rot=[a,300,300];A(p,300,300,232,93,0,360,8,"#729da9");B(p,532,300,19,19,"#73b4cb",6);p.rot=null;}for(const [x,y,c] of [[275,278,"#d58383"],[326,280,"#a89cc6"],[300,328,"#d58383"],[337,323,"#a89cc6"]])B(p,x,y,32,32,c,6);}
export function fxProton(p,t,o={}){B(p,300,300,225,225,"#d88982",12);S(p,[[205,300],[395,300]],28);S(p,[[300,205],[300,395]],28);}
export function fxNeutron(p,t,o={}){B(p,300,300,225,225,"#a8a1c9",12);A(p,300,300,79,106,0,360,26);}
export function fxElektron(p,t,o={}){B(p,300,300,225,225,"#8bbccc",12);S(p,[[203,300],[397,300]],28);}
export function fxMolekulAir(p,t,o={}){for(const s of [-1,1]){L(p,[[300,224],[300+s*154,397]],"#a6a1a9",40);B(p,300+s*154,397,83,83,"#e8e0cb");}B(p,300,224,132,132,"#d98c85");}
export function fxIon(p,t,o={}){for(const [x,c,s] of [[180,"#d7a18a",1],[420,"#92bdcc",-1]]){B(p,x,300,112,112,c);S(p,[[x-45,300],[x+45,300]],18);if(s===1)S(p,[[x,255],[x,345]],18);}}
export function fxMolekulOksigen(p,t,o={}){L(p,[[190,300],[410,300]],"#b6a4a2",60);B(p,182,300,130,130,"#d98c85");B(p,418,300,130,130,"#d98c85");}
export function fxMolekulKarbonDioksida(p,t,o={}){L(p,[[140,300],[460,300]],"#b0a6aa",36);B(p,140,300,84,84,"#d98c85");B(p,460,300,84,84,"#d98c85");B(p,300,300,91,91,"#817d92");}
