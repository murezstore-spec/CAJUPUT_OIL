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
export const INFO={jenis:"efek",nama:"sel_basic_02",versi:1};

export function fxSelHewan(p,t,o={}){withScale(p,0.93,()=>{B(p,300,300,225,202,"#d4b7cb");E(p,300,300,204,181,"#e6cbd5",5);B(p,275,264,83,79,"#a991c2");B(p,275,264,30,31,"#806eaa");for(const [x,y] of [[161,197],[426,225],[203,397],[389,410]]){p.rot=[.4,x,y];B(p,x,y,45,24,"#d79c88",5);S(p,[[x-29,y],[x-15,y-9],[x,y+10],[x+17,y-8],[x+29,y]],5,"#b16f72");p.rot=null;}for(let i=0;i<4;i++)A(p,365,311+i*12,45,14,15,165,6,"#9d8db9");for(let i=0;i<15;i++)D(p,170+rnd(i)*252,155+rnd(i+19)*278,4,"#b89ab8");});}
export function fxSelTumbuhan(p,t,o={}){withScale(p,0.93,()=>{R(p,68,85,464,430,"#9caf7d",12);R(p,89,106,422,388,"#d6dcaa",8);B(p,306,307,128,139,"#b2d4d4");B(p,150,194,48,49,"#b69bc1");B(p,150,194,18,18,"#9175a8");for(const [x,y] of [[143,348],[169,449],[418,183],[453,304],[432,434]]){B(p,x,y,39,24,"#87af71",6);for(let i=-2;i<=2;i++)S(p,[[x-22,y+i*5],[x+22,y+i*5]],3,"#587f58");}});}
export function fxIntiSel(p,t,o={}){withScale(p,0.93,()=>{B(p,300,300,220,220,"#b8a2ce");E(p,300,300,198,198,"#dac5df",7);for(let i=0;i<18;i++){const a=i*Math.PI/9;E(p,300+Math.cos(a)*209,300+Math.sin(a)*209,9,9,"#9680b3",3);}for(let i=0;i<9;i++){const x=160+rnd(i)*260,y=160+rnd(i+13)*260;S(p,[[x-19,y-8],[x+10,y-22],[x+25,y+10],[x-4,y+25]],8,"#ad8fc3");}B(p,300,300,77,72,"#967bb2");});}
export function fxMitokondria(p,t,o={}){withScale(p,0.93,()=>{B(p,300,300,230,152,"#d8a68f");E(p,300,300,208,130,"#edc6a8",7);const pts=[[121,310],[154,231],[190,240],[186,352],[214,378],[242,360],[245,221],[278,215],[301,252],[297,377],[332,382],[360,353],[359,230],[397,220],[423,250],[422,349],[469,323]];L(p,pts,"#bf8285",16);});}
export function fxSperma(p,t,o={}){withScale(p,0.93,()=>{const pts=Array.from({length:49},(_,i)=>[180+i*7.1,264+Math.sin(i*.14)*64+i*2.5]);L(p,pts,"#9db8c8",14);B(p,142,233,72,100,"#b3c6d2");E(p,130,203,51,61,"#d2dae0",5);R(p,177,259,51,28,"#88a6ba",6);});}
export function fxOvum(p,t,o={}){withScale(p,0.93,()=>{B(p,300,300,226,226,"#e3c6aa");E(p,300,300,200,200,"#edd9bd",7);B(p,300,300,161,161,"#deb6b8");B(p,276,269,62,62,"#b29bc5");for(let i=0;i<24;i++){const a=i*2.399,r=85+rnd(i)*55;D(p,300+Math.cos(a)*r,300+Math.sin(a)*r,6,"#c997a7");}});}
