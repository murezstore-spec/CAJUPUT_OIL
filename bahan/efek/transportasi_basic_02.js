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
export const INFO={jenis:"efek",nama:"transportasi_basic_02",versi:1};

export function fxPesawat(p,t,o={}){withScale(p,0.93,()=>{P(p,[[354,277],[451,114],[495,115],[476,302]],"#9fb2be");P(p,[[63,306],[112,254],[251,248],[454,263],[528,308],[496,342],[116,349]],"#d9ded5");P(p,[[248,317],[344,464],[407,467],[331,316]],"#a4b9c3");B(p,342,374,53,30,"#819bad");E(p,130,289,39,17,"#8caab9");for(let i=0;i<9;i++)E(p,189+i*29,291,10,10,"#8aa6b5",4);S(p,[[110,332],[477,332]],6,"#b3c6ce");});}
export function fxHelikopter(p,t,o={}){withScale(p,0.93,()=>{P(p,[[361,275],[517,194],[536,217],[423,326],[357,349]],"#9bb8a5");B(p,239,312,155,95,"#a0bba9");B(p,171,285,79,63,"#c6d8da");S(p,[[233,228],[233,156]],18);B(p,233,152,42,17,"#81978f");L(p,[[76,145],[529,145]],"#8d939b",14);for(const a of [0,Math.PI/2]){p.rot=[a,513,209];S(p,[[476,209],[550,209]],11,"#777e8c");p.rot=null;}for(const x of [153,319])S(p,[[x,388],[x-13,446]],12);L(p,[[104,451],[354,451]],"#879498",16);});}
export function fxKapalLaut(p,t,o={}){withScale(p,0.93,()=>{P(p,[[58,352],[541,352],[482,459],[141,459]],"#829bad");P(p,[[88,395],[517,395],[482,459],[141,459]],"#bd8c83");R(p,144,243,309,108,"#d7d9cd");R(p,204,180,170,64,"#c7d1cf");R(p,271,104,45,76,"#a28b7c");for(let i=0;i<7;i++)R(p,158+i*40,270,29,31,"#8ba9b6",4);for(let i=0;i<4;i++)R(p,216+i*37,194,26,27,"#87a2b1",4);S(p,[[305,104],[305,63]],8);P(p,[[305,67],[375,89],[305,109]],"#b3bf99",5);});}
export function fxKapalSelam(p,t,o={}){withScale(p,0.93,()=>{P(p,[[420,305],[516,208],[510,308],[540,398],[416,352]],"#7f9ba8");B(p,279,327,221,115,"#9badaf");R(p,224,173,134,71,"#91a6aa");L(p,[[294,177],[294,111],[342,111]],"#92a3a9",17);for(let i=0;i<4;i++){B(p,149+i*70,303,24,24,"#bdcfcd");D(p,149+i*70,303,11,"#718b9b");}S(p,[[91,365],[440,365]],7,"#7f969d");});}
export function fxTraktor(p,t,o={}){withScale(p,0.93,()=>{wheel(p,405,406,121);wheel(p,148,452,65);P(p,[[78,282],[280,282],[280,393],[101,393]],"#a3b381");R(p,277,151,177,201,"#97b280");R(p,295,171,139,115,"#c3d4d3",6);R(p,263,136,207,26,"#6e8e75");R(p,180,229,28,55,"#777d83");R(p,105,301,23,57,"#b9c2b4",5);for(let i=0;i<3;i++)S(p,[[140,307+i*17],[249,307+i*17]],6,"#6f8b74");R(p,241,369,47,17,"#8b8d86",5);});}
