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
export const INFO={jenis:"efek",nama:"benda_umum_basic_02",versi:1};

export function fxKulkas(p,t,o={}){withScale(p,0.93,()=>{R(p,123,71,354,461,"#bacbd0",11);R(p,140,87,320,141,"#d0dcdb");R(p,140,244,320,270,"#d0dcdb");R(p,165,125,23,78,"#869da7",6);R(p,165,268,23,128,"#869da7",6);for(const x of [164,437])R(p,x,532,33,13,"#777d84",4);S(p,[[430,266],[430,479]],7,"#b4c8cd");});}
export function fxAc(p,t,o={}){withScale(p,0.93,()=>{P(p,[[73,170],[527,170],[548,205],[548,386],[514,430],[86,430],[52,392],[52,205]],"#d0d9d5");R(p,78,203,444,115,"#e1e4da",5);R(p,88,331,424,64,"#9eaeb5");for(let i=0;i<9;i++)S(p,[[105+i*47,342],[105+i*47,383]],7,"#727f8c");D(p,479,296,7,"#8cae80");});}
export function fxKompor(p,t,o={}){withScale(p,0.93,()=>{P(p,[[81,225],[491,225],[535,337],[65,337]],"#b8c1c2");P(p,[[65,337],[535,337],[523,436],[78,436]],"#8a929e");for(const x of [192,410]){E(p,x,282,77,47,"#686774");E(p,x,282,47,27,"#a6a6a4",5);for(const a of [0,Math.PI/2,Math.PI,Math.PI*1.5])S(p,[[x+Math.cos(a)*42,282+Math.sin(a)*25],[x+Math.cos(a)*79,282+Math.sin(a)*48]],13);}for(const x of [201,399]){B(p,x,383,35,34,"#c1beb7");S(p,[[x,383],[x,363]],5); }});}
export function fxPanci(p,t,o={}){withScale(p,0.93,()=>{for(const s of [-1,1]){L(p,[[300+s*145,282],[300+s*214,282],[300+s*219,336],[300+s*145,346]],"#83838e",22);}P(p,[[139,257],[461,257],[438,455],[403,487],[197,487],[162,455]],"#a9bdc2");E(p,300,258,164,56,"#c5d1d0");E(p,300,242,167,49,"#cfd9d6");B(p,300,190,59,34,"#8c939c");S(p,[[178,306],[193,426]],9,"#d9e0da");});}
export function fxPisau(p,t,o={}){withScale(p,0.93,()=>{P(p,[[79,372],[161,219],[487,162],[516,195],[445,263],[234,331],[164,376]],"#bec9ce");P(p,[[79,372],[164,376],[234,331],[200,290]],"#a9b5be",5);P(p,[[217,303],[288,360],[166,508],[112,519],[84,478]],"#927a68");for(let i=0;i<3;i++)D(p,141+i*36,467-i*41,8,"#c8c2b7");});}
export function fxGunting(p,t,o={}){withScale(p,0.93,()=>{P(p,[[295,308],[472,73],[508,87],[356,360]],"#bdc6cb");P(p,[[325,312],[103,82],[74,112],[274,360]],"#aab6c0");for(const s of [-1,1]){p.rot=[s*.48,300+s*91,420];E(p,300+s*91,420,72,99,"#c68f8d");p.g.save();p.g.globalCompositeOperation="destination-out";E(p,300+s*91,420,42,65,"#e9dfcb",0);p.g.restore();p.rot=null;}B(p,313,320,31,31,"#939da8");});}
export function fxSikatGigi(p,t,o={}){withScale(p,0.93,()=>{L(p,[[102,478],[193,384],[271,275],[360,162]],"#88b5ba",39);P(p,[[330,160],[405,70],[508,144],[431,232]],"#a1c8c6");for(let i=0;i<7;i++)for(let j=0;j<3;j++){const x=351+i*13+j*18,y=157-i*11+j*13;S(p,[[x,y],[x+18,y-20]],8,j===1?"#a0bdc6":"#e6e4d8");}S(p,[[125,454],[209,359]],9,"#d6e2da");});}
export function fxSabun(p,t,o={}){withScale(p,0.93,()=>{B(p,300,344,224,128,"#e2c1b9");E(p,300,325,192,102,"#efd4c8",5);A(p,300,324,157,70,195,290,8,"#f1e0ce");for(const [x,y,r] of [[111,187,31],[181,147,43],[255,181,23],[420,165,48],[496,211,30]]){E(p,x,y,r,r,"#c7d9da",5);A(p,x,y,r*.7,r*.7,205,300,4,"#edf0e4");}});}
