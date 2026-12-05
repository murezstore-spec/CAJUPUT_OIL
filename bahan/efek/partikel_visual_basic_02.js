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
export const INFO={jenis:"efek",nama:"partikel_visual_basic_02",versi:1};

export function fxSerpihan(p,t,o={}){withScale(p,0.93,()=>{for(let i=0;i<18;i++){const x=80+rnd(i)*440,y=80+rnd(i+19)*440,r=13+rnd(i+5)*27;V(p,x,y,r,["#a5988b","#bcaa98","#8c8690"][i%3],3+i%4,rnd(i)*5); }});}
export function fxUap(p,t,o={}){withScale(p,0.93,()=>{for(let i=0;i<3;i++){const x=170+i*130,pts=Array.from({length:36},(_,j)=>[x+Math.sin(j*.25+i)*31,503-j*11.5]);S(p,pts,24,"#b3c6cd");S(p,pts,9,"#dbe5e2");}});}
export function fxSinarCahaya(p,t,o={}){withScale(p,0.93,()=>{P(p,[[83,246],[83,354],[501,486],[501,114]],"#ebcd82",6);P(p,[[88,273],[88,327],[485,389],[485,211]],"#f1deac",0);for(const [y,yy] of [[264,146],[300,300],[336,454]])S(p,[[94,y],[485,yy]],8,"#e3b967");});}
export function fxGelombangSuara(p,t,o={}){withScale(p,0.93,()=>{const pts=Array.from({length:96},(_,i)=>[64+i*4.95,300+Math.sin(i*.23)*116]);S(p,[[66,300],[535,300]],5,"#9c9eae");S(p,pts,16,"#7faab8");for(let i=0;i<5;i++)A(p,300,300,38+i*43,38+i*43,305,415,5,"#b2c6cd");});}
export function fxPercikanListrik(p,t,o={}){withScale(p,0.93,()=>{P(p,[[96,256],[244,256],[198,122],[371,279],[284,279],[462,484],[324,315],[390,315],[231,151],[280,301],[96,301]],"#e6c66f",5);for(const [x,y,dx,dy] of [[118,200,-43,-50],[429,212,64,-34],[398,405,94,10],[180,402,-70,59]])S(p,[[x,y],[x+dx*.5,y+dy*.2],[x+dx,y+dy]],10,"#b6a2d0");});}
