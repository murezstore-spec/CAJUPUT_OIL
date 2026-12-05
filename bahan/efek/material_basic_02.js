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
export const INFO={jenis:"efek",nama:"material_basic_02",versi:1};

export function fxKayu(p,t,o={}){withScale(p,0.93,()=>{P(p,[[136,148],[450,207],[450,435],[136,380]],"#ae8768");for(let i=0;i<7;i++)S(p,[[138,165+i*32],[265,194+i*32],[450,224+i*30]],6,"#8b6957");B(p,136,264,70,115,"#c4a176");B(p,450,322,73,114,"#dfbd8d");for(let i=1;i<=4;i++)A(p,450,322,i*14,i*22,0,360,4,"#ac835d");D(p,449,324,9,"#b18868");});}
export function fxBesi(p,t,o={}){withScale(p,0.93,()=>{P(p,[[80,142],[368,87],[525,164],[241,219]],"#a9b4bc");P(p,[[80,142],[241,219],[241,263],[80,186]],"#8c99a6");P(p,[[241,219],[525,164],[525,207],[241,263]],"#bbc3c8");P(p,[[154,222],[287,250],[287,419],[154,390]],"#8e9da8");P(p,[[287,250],[440,220],[440,388],[287,419]],"#a9b7bf");P(p,[[80,389],[367,335],[525,412],[240,468]],"#b5bfc4");P(p,[[80,389],[240,468],[240,512],[80,433]],"#84949f");P(p,[[240,468],[525,412],[525,456],[240,512]],"#9eacb5");});}
export function fxKaca(p,t,o={}){withScale(p,0.93,()=>{for(const [x,y] of [[112,105],[78,151],[115,192]]){P(p,[[x,y],[x+310,y-18],[x+310,y+278],[x,y+296]],"#b5d2db");P(p,[[x+18,y+15],[x+292,y-2],[x+292,y+261],[x+18,y+280]],"#cce2e1",4);S(p,[[x+40,y+112],[x+171,y+8]],12,"#eaf1e7");S(p,[[x+60,y+168],[x+251,y+20]],8,"#eaf1e7");}});}
export function fxPlastik(p,t,o={}){withScale(p,0.93,()=>{P(p,[[243,72],[357,72],[357,144],[403,191],[418,267],[418,471],[390,523],[211,523],[182,471],[182,267],[197,191],[243,144]],"#a9cbd1");R(p,239,67,122,55,"#819da8");for(let i=0;i<8;i++)S(p,[[248+i*14,73],[248+i*14,113]],4,"#657f90");R(p,187,265,226,128,"#d3dbbf",5);for(const y of [213,438,475])A(p,300,y,106,16,10,170,6,"#769ba9");S(p,[[212,204],[210,244]],10,"#dce8e4");});}
export function fxKaret(p,t,o={}){withScale(p,0.93,()=>{for(const [a,c] of [[-.42,"#d7a782"],[.5,"#bda181"],[0,"#d9b88c"]]){p.rot=[a,300,300];E(p,300,300,224,128,c,11);E(p,300,300,171,83,"#eadcc5",8);p.g.save();p.g.globalCompositeOperation="destination-out";E(p,300,300,162,73,"#eadcc5",0);p.g.restore();p.rot=null;}});}
export function fxBatu(p,t,o={}){withScale(p,0.93,()=>{const pts=[[83,362],[118,197],[211,119],[372,105],[493,191],[533,337],[455,459],[272,508],[134,464]];blob(p,pts,"#a5a09e",205,11);P(p,[[118,197],[211,119],[372,105],[493,191],[345,222],[221,254]],"#c4bcb0",6);P(p,[[345,222],[493,191],[533,337],[455,459],[377,384]],"#8f8b96",6);S(p,[[221,254],[204,375],[272,508]],7,"#7e7b82");for(let i=0;i<18;i++)D(p,155+rnd(i)*290,260+rnd(i+4)*135,4,"#85838c");});}
export function fxPasir(p,t,o={}){withScale(p,0.93,()=>{P(p,[[66,450],[144,382],[218,246],[281,181],[349,232],[420,352],[538,449],[455,491],[156,491]],"#d7b77f");for(let i=0;i<120;i++){const x=107+rnd(i)*390,y=327+rnd(i+90)*150;if(Math.abs(x-300)<(y-215)*.85)D(p,x,y,2+rnd(i+3)*4,["#b69a6e","#ead09a","#c1a37a"][i%3]);}S(p,[[208,311],[273,213],[337,279]],7,"#e8cb95");});}
export function fxKristal(p,t,o={}){withScale(p,0.93,()=>{for(const [x,y,w,h,c] of [[176,495,81,250,"#b19dc4"],[411,495,95,290,"#92bec2"],[300,510,134,425,"#b1a3cb"]]){P(p,[[x-w/2,y],[x-w/2,y-h*.73],[x,y-h],[x+w/2,y-h*.73],[x+w/2,y]],c);P(p,[[x,y-h],[x+w/2,y-h*.73],[x+w/2,y],[x,y]],"#9a91b6",5);S(p,[[x-w*.28,y-h*.6],[x-w*.28,y-35]],8,"#e2d6e6");}});}
export function fxEs(p,t,o={}){withScale(p,0.93,()=>{for(const [x,y,w] of [[93,268,175],[295,278,190],[211,100,175]]){P(p,[[x,y],[x+w*.25,y-w*.25],[x+w*1.25,y-w*.25],[x+w,y]],"#d2e5e5");R(p,x,y,w,w,"#b4d2df");P(p,[[x+w,y],[x+w*1.25,y-w*.25],[x+w*1.25,y+w*.75],[x+w,y+w]],"#97bdcf");S(p,[[x+25,y+30],[x+75,y+76],[x+52,y+134]],5,"#dcebea");S(p,[[x+14,y+9],[x+w-12,y+9]],5,"#e6eee9");}});}
