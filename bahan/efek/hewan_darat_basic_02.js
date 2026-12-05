import {blob,ell,INK} from "../../kartun.js";
const B=(p,x,y,rx,ry,c,w=9)=>blob(p,ell(x,y,rx,ry,48),c,Math.max(rx,ry),w);
const E=(p,x,y,rx,ry,c,w=7)=>p.ell(x,y,rx,ry,c,w);
const P=(p,pts,c,w=9)=>p.poly(pts,c,w);
const L=(p,pts,c,w=15)=>p.line(pts,c,w);
const S=(p,pts,w=6,c=INK)=>p.stroke(pts,w,c);
const D=(p,x,y,r,c=INK)=>p.dot(x,y,r,c);
const A=(p,x,y,rx,ry,a,b,w=6,c=INK)=>p.arc(x,y,rx,ry,a,b,w,c);
const R=(p,x,y,w,h,c,sw=8)=>P(p,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c,sw);
const V=(p,x,y,r,c,n=8,rot=0)=>P(p,Array.from({length:n},(_,i)=>[x+r*Math.cos(i*2*Math.PI/n+rot),y+r*Math.sin(i*2*Math.PI/n+rot)]),c);
const rnd=i=>{const x=Math.sin(i*127.1+71.9)*43758.5453;return x-Math.floor(x);};
const eye=(p,x,y)=>{E(p,x,y,14,18,"#f1e7d6",5);D(p,x-3,y,8);D(p,x-5,y-3,2,"#eee5d6");};
const face=(p,x,y,c)=>{E(p,x,y,31,25,c,6);D(p,x-8,y-4,5);A(p,x,y+8,15,8,15,165,4);};
const leaf=(p,x,y,dx,dy,c)=>{const a=Math.atan2(dy,dx),len=Math.hypot(dx,dy),nx=-Math.sin(a)*len*.24,ny=Math.cos(a)*len*.24;P(p,[[x,y],[x+dx*.38+nx,y+dy*.38+ny],[x+dx*.76+nx*.65,y+dy*.76+ny*.65],[x+dx,y+dy],[x+dx*.65-nx,y+dy*.65-ny],[x+dx*.26-nx,y+dy*.26-ny]],c,7);S(p,[[x,y],[x+dx*.85,y+dy*.85]],4,"#557d54");};
const wheel=(p,x,y,r)=>{B(p,x,y,r,r,"#55515c");E(p,x,y,r*.62,r*.62,"#c2c6c7",6);D(p,x,y,r*.20,"#737785");};
const withScale=(p,s,fn)=>{p.g.save();p.g.translate(300,300);p.g.scale(s,s);p.g.translate(-300,-300);try{fn();}finally{p.g.restore();p.rot=null;}};
export const INFO={jenis:"efek",nama:"hewan_darat_basic_02",versi:1};
function kaki(p,x,y,c,panjang=125,kuku="#69545a"){L(p,[[x,y],[x-8,y+panjang*.58],[x+6,y+panjang]],c,30);E(p,x+1,y+panjang,29,16,kuku,7);}
function kucingBesar(p,t,singa){const c=singa?"#d7a45e":"#e6a061",gelap=singa?"#a67549":"#694c40"; L(p,[[428,350],[485,291],[507,242]],c,24);if(singa)B(p,509,232,24,37,gelap);for(const x of [225,376,272,416])kaki(p,x,370,c,115);B(p,320,336,153,91,c);for(const x of [239,314,386])if(!singa)P(p,[[x-17,256],[x+17,253],[x-3,318]],gelap,0);if(singa)B(p,178,260,118,133,gelap);for(const x of [113,226])B(p,x,184,32,33,c);B(p,170,257,91,85,c);B(p,140,285,37,29,"#f1d7ac",5);B(p,191,285,39,28,"#f1d7ac",5);eye(p,134,232);eye(p,207,232);P(p,[[154,263],[183,263],[169,280]],"#765154",5);A(p,169,285,27,15,12,165,5);if(!singa){for(const a of [-1,1])for(let i=0;i<3;i++)P(p,[[170+a*77,224+i*18],[170+a*42,236+i*18],[170+a*81,242+i*18]],gelap,0);P(p,[[155,176],[185,176],[170,214]],gelap,0);}}

export function fxHarimau(p,t,o={}){withScale(p,0.93,()=>{kucingBesar(p,t,false);});}
export function fxSinga(p,t,o={}){withScale(p,0.93,()=>{kucingBesar(p,t,true);});}
export function fxGajah(p,t,o={}){withScale(p,0.93,()=>{const c="#a5a2b1";for(const x of [227,367,270,411])kaki(p,x,355,c,145,"#918c9f");L(p,[[449,320],[492,362],[497,409]],c,19);B(p,326,315,177,116,c);B(p,179,246,91,102,c);B(p,238,251,79,103,"#b3a9b9");L(p,[[126,272],[100,327],[98,392],[126,429],[152,404]],c,48);P(p,[[130,303],[74,337],[102,286]],"#eee0be",6);eye(p,148,222);for(let i=0;i<3;i++)S(p,[[77,343+i*15],[119,346+i*15]],4,"#7c7889");});}
export function fxMonyet(p,t,o={}){withScale(p,0.93,()=>{L(p,[[392,400],[483,401],[519,327],[489,274],[450,294]],"#97745c",27);B(p,308,350,107,133,"#ac8263");for(const s of [-1,1]){L(p,[[300+s*76,304],[300+s*149,350],[300+s*174,414]],"#a77a59",39);E(p,300+s*176,425,24,29,"#dcb88e");L(p,[[300+s*51,430],[300+s*102,487]],"#a77a59",44);E(p,300+s*106,500,44,20,"#dcb88e");B(p,300+s*95,200,35,42,"#a87c5b");}B(p,300,198,111,110,"#ac8263");B(p,300,218,83,75,"#e0b992");eye(p,269,197);eye(p,331,197);face(p,300,245,"#d3a680");});}
export function fxKelinci(p,t,o={}){withScale(p,0.93,()=>{B(p,448,360,49,48,"#e9dccb");B(p,333,366,141,113,"#d4c5b6");B(p,353,436,78,66,"#c0ac9c");E(p,352,496,77,23,"#d4c5b6");for(const x of [171,232]){B(p,x,158,33,106,"#d4c5b6");E(p,x,152,15,82,"#d8a2a6",0);}B(p,202,277,103,93,"#e2d3c2");B(p,226,396,32,77,"#d4c5b6");E(p,222,472,43,21,"#d4c5b6");eye(p,159,259);face(p,139,304,"#eee0d0");});}
export function fxKuda(p,t,o={}){withScale(p,0.93,()=>{const c="#c59670";L(p,[[432,304],[482,360],[491,439]],"#775b4f",38);for(const x of [229,370,270,418])kaki(p,x,337,c,159);B(p,328,313,143,81,c);P(p,[[210,338],[165,220],[204,146],[258,204],[280,329]],c);P(p,[[207,152],[245,189],[271,245],[279,290],[242,268],[213,210]],"#795b4c");P(p,[[134,171],[127,98],[173,154],[191,88],[207,168]],c);B(p,169,210,65,83,c);B(p,127,258,53,34,"#ae876d");eye(p,158,193);D(p,103,254,7);});}
export function fxTikus(p,t,o={}){withScale(p,0.93,()=>{L(p,[[417,377],[477,399],[510,463],[468,503],[419,479]],"#ce9e9d",18);B(p,321,364,147,95,"#aaa0aa");E(p,310,454,62,27,"#c6a9aa");E(p,203,452,44,20,"#c6a9aa");for(const x of [174,249]){B(p,x,232,47,52,"#a79aa5");E(p,x,232,29,32,"#d3a6a9",4);}P(p,[[234,274],[131,278],[75,339],[131,384],[247,358]],"#b5a8b2");eye(p,157,303);B(p,80,338,17,15,"#c27f87",5);for(let i=0;i<3;i++)S(p,[[112,350],[49,338+i*21]],4);});}
export function fxRusa(p,t,o={}){withScale(p,0.93,()=>{const c="#bf9771";for(const x of [233,361,275,410])kaki(p,x,365,c,130);B(p,330,335,145,83,c);P(p,[[210,357],[157,241],[183,188],[251,259],[264,340]],c);B(p,172,223,62,64,c);B(p,127,252,47,25,"#d9b793");for(const s of [-1,1]){E(p,174+s*59,185,37,15,c);S(p,[[174+s*27,170],[174+s*45,115],[174+s*65,60]],13,"#876d58");S(p,[[174+s*45,115],[174+s*85,98]],10,"#876d58");S(p,[[174+s*54,91],[174+s*29,65]],10,"#876d58");}eye(p,155,217);D(p,98,247,8);for(let i=0;i<8;i++)E(p,266+i%4*34,300+Math.floor(i/4)*30,10,7,"#e8d7b7",0);P(p,[[450,310],[491,284],[476,329]],c);});}
