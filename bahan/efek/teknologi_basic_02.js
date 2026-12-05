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
export const INFO={jenis:"efek",nama:"teknologi_basic_02",versi:1};

export function fxMagnet(p,t,o={}){withScale(p,0.93,()=>{const arc=Array.from({length:42},(_,i)=>[300+160*Math.cos(Math.PI+i*Math.PI/41),333+160*Math.sin(Math.PI+i*Math.PI/41)]);L(p,[[140,480],...arc,[460,480]],"#c78b8b",95);L(p,[[460,480],[460,334]],"#87a7c5",95);R(p,91,424,98,78,"#d7d5c9");R(p,411,424,98,78,"#d7d5c9");});}
export function fxKabel(p,t,o={}){withScale(p,0.93,()=>{for(let i=0;i<5;i++){A(p,263,340,197-i*20,145-i*14,0,360,18,"#626574");A(p,263,340,197-i*20,145-i*14,0,360,10,"#9295a0");}L(p,[[422,415],[472,360],[478,224]],"#757581",32);for(const [x,c] of [[450,"#b77a76"],[480,"#7ca5c2"],[510,"#b6b77c"]]){L(p,[[478,250],[x,180],[x,118]],c,16);S(p,[[x,124],[x,72]],11,"#ca9a74");}});}
export function fxStopkontak(p,t,o={}){withScale(p,0.93,()=>{R(p,81,96,438,407,"#e0dacd",11);B(p,222,300,108,108,"#c6c1b8");for(const x of [183,260])B(p,x,300,18,25,"#65616d",5);R(p,371,232,91,131,"#8b8e9c");for(const x of [392,443])R(p,x,169,17,64,"#b9b8af",5);L(p,[[417,365],[417,443],[467,482]],"#777583",28);});}
export function fxDinamo(p,t,o={}){withScale(p,0.93,()=>{R(p,174,200,261,217,"#9aaeb9");B(p,174,308,71,108,"#b7c4c9");B(p,435,308,70,108,"#879eac");for(let i=0;i<7;i++)S(p,[[190+i*32,219],[190+i*32,394]],10,"#8298a5");E(p,435,308,34,63,"#b9c3c4");R(p,435,290,102,34,"#d0cbc0",6);R(p,244,153,118,55,"#6e7885");for(const [x,c] of [[262,"#c7807b"],[342,"#7b9fbc"]])L(p,[[x,155],[x,116],[x+21,80]],c,14);});}
export function fxGenerator(p,t,o={}){withScale(p,0.93,()=>{R(p,66,143,468,350,"#7e8c8e");R(p,87,164,426,309,"#b0aa97");R(p,104,181,271,105,"#d2b27b");R(p,115,292,215,126,"#858a8d");for(let i=0;i<5;i++)S(p,[[134,306+i*21],[307,306+i*21]],9,"#636c76");R(p,388,201,107,219,"#7c8693");E(p,441,254,31,31,"#d7d6c7");S(p,[[441,254],[456,238]],5);for(const y of [333,384])E(p,441,y,21,18,"#44434c");for(const x of [147,451])wheel(p,x,487,35);});}
export function fxPanelSurya(p,t,o={}){withScale(p,0.93,()=>{P(p,[[121,103],[521,103],[478,366],[78,366]],"#6b849f",12);for(let j=0;j<4;j++)for(let i=0;i<6;i++){const x=121+i*66-j*10.75,y=103+j*65.75;P(p,[[x+5,y+5],[x+60,y+5],[x+49,y+59],[x-5,y+59]],i%2?"#86a6bc":"#7598b1",3);}L(p,[[207,363],[207,487],[387,487],[387,363]],"#a2a4a4",28);S(p,[[207,415],[387,467]],10,"#7e858e");});}
export function fxKipas(p,t,o={}){withScale(p,0.93,()=>{R(p,279,361,42,140,"#b9b4b2");B(p,300,504,122,29,"#a4a7ad");B(p,300,245,204,204,"#d6d9d1");E(p,300,245,186,186,"#c5d1d1",8);for(let i=0;i<3;i++){p.rot=[i*2*Math.PI/3,300,245];P(p,[[300,242],[325,89],[394,113],[407,171],[343,256]],"#8fb7bf");p.rot=null;}for(let i=0;i<16;i++){const a=i*Math.PI/8;S(p,[[300+35*Math.cos(a),245+35*Math.sin(a)],[300+188*Math.cos(a),245+188*Math.sin(a)]],4,"#9aa8af");}B(p,300,245,44,44,"#e3d9cb");});}
export function fxMesin(p,t,o={}){withScale(p,0.93,()=>{R(p,88,227,424,248,"#969fa8");R(p,115,100,370,126,"#b4bcc1");for(const x of [177,300,423]){R(p,x-37,113,74,151,"#d0d0c6",6);R(p,x-19,264,38,100,"#768798",6);E(p,x,357,40,40,"#bcc2c4");}R(p,107,389,386,59,"#798895");for(const x of [167,433]){V(p,x,424,62,"#c3c4b9",12);B(p,x,424,35,35,"#919ea8");}S(p,[[111,479],[490,479]],14,"#707d8d");});}
