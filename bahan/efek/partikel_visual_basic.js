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
export const INFO={jenis:"efek",nama:"partikel_visual_basic",versi:1};

export function fxApi(p,t,o={}){const u=Math.sin(t*6)*15;const pts=[[105,410],[95,311],[153,233],[169,325],[242,204],[282,65+u],[340,206],[400,261],[420,184],[492,320],[495,417],[437,494],[300,534],[175,495]];blob(p,pts,"#e59763",230,10);blob(p,[[211,449],[202,368],[260,316],[286,231+u],[332,332],[389,385],[387,449],[341,503],[264,505]],"#efd080",130,7);}
export function fxAsap(p,t,o={}){for(let i=0;i<6;i++){const y=125+i*72,x=300+Math.sin(t*1.4+i*.8)*39,r=98-i*9;B(p,x,y,r,r*.76,i%2?"#b9b7bf":"#aaa8b4",6);}}
export function fxDebu(p,t,o={}){for(let i=0;i<30;i++){const x=75+seed(i)*450+Math.sin(t+i)*9,y=74+seed(i+70)*452,r=9+seed(i+200)*19;B(p,x,y,r,r*.7,"#c9ab87",4);}}
export function fxGelembung(p,t,o={}){for(const [i,x,y,r] of [[0,152,153,85],[1,414,160,64],[2,300,309,111],[3,137,433,57],[4,446,460,72]]){const d=Math.sin(t*2+i)*10;B(p,x,y+d,r,r,"#a6cdd3",7);A(p,x,y+d,r*.72,r*.72,195,265,9,"#e9f1e9");}}
export function fxPercikanApi(p,t,o={}){for(let i=0;i<13;i++){const a=i*2.4+t*.12,r=55+seed(i+19)*178,x=300+Math.cos(a)*r,y=300+Math.sin(a)*r;P(p,[[x,y-18],[x+8,y-3],[x+19,y],[x+7,y+8],[x,y+20],[x-8,y+7],[x-18,y],[x-8,y-7]],i%2?"#e9b96e":"#e99963",4);}}
export function fxTetesAir(p,t,o={}){blob(p,[[300,65],[362,156],[428,241],[466,339],[454,429],[394,495],[300,526],[206,495],[146,429],[134,339],[172,241],[238,156]],"#86bccd",213,11);A(p,277,352,97,113,115,211,13,"#d7ece6");B(p,356,400,22,22,"#b9dee1",0);}
