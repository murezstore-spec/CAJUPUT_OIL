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
export const INFO={jenis:"efek",nama:"cuaca_basic",versi:1};

export function fxAwan(p,t,o={}){for(const [x,y,rx,ry] of [[152,316,94,89],[252,225,125,121],[389,251,123,106],[464,339,82,75],[306,351,201,89]])B(p,x,y,rx,ry,"#d9e0de",8);}
export function fxHujan(p,t,o={}){for(const [x,y,r] of [[157,206,91],[271,149,116],[406,199,103],[300,251,201]])B(p,x,y,r,r*.72,"#a5b4c5",8);for(let i=0;i<12;i++){const x=100+i%6*80,y=323+((i*47+t*90)%175);L(p,[[x+12,y],[x,y+31]],"#8ebdcf",12);}}
export function fxPetir(p,t,o={}){P(p,[[325,49],[145,309],[274,309],[225,545],[471,232],[334,232],[408,49]],"#edcb70",12);S(p,[[315,235],[246,193],[201,217]],10,"#d5a75f");}
export function fxAngin(p,t,o={}){for(const [i,y] of [[0,160],[1,285],[2,410]]){const pts=Array.from({length:70},(_,j)=>[65+j*6.7,y+Math.sin(j*.08+t*.6+i)*30]);L(p,pts,"#a1c7cb",18);}for(let i=0;i<4;i++){const x=145+i*102,y=105+(i%2)*365;p.rot=[t*.1+i*.4,x,y];B(p,x,y,35,17,"#97b778",5);p.rot=null;}}
export function fxKabut(p,t,o={}){for(let i=0;i<5;i++){const x=300+Math.sin(t*.7+i)*15,y=137+i*81;B(p,x,y,222-i%2*40,48,"#c3d2d4",6);}}
export function fxSalju(p,t,o={}){for(let i=0;i<6;i++){const a=i*Math.PI/3,u=[Math.cos(a),Math.sin(a)],v=[-u[1],u[0]];L(p,[[300,300],[300+u[0]*223,300+u[1]*223]],"#b1d3df",18);for(const q of [99,158])for(const s of [-1,1])L(p,[[300+u[0]*q,300+u[1]*q],[300+u[0]*(q+44)+v[0]*s*46,300+u[1]*(q+44)+v[1]*s*46]],"#c2dce1",13);}B(p,300,300,35,35,"#d1e6e5",7);}
export function fxPelangi(p,t,o={}){const c=["#cf827c","#dfab78","#e3ce81","#8fb680","#83b6ba","#8c99c7","#b298c6"];for(let i=0;i<7;i++)A(p,300,435,226-i*27,313-i*27,180,360,26,c[i]);}
