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
export const INFO={jenis:"efek",nama:"makanan_basic_02",versi:1};

export function fxKeju(p,t,o={}){withScale(p,0.93,()=>{P(p,[[80,303],[289,106],[520,258],[412,369],[80,369]],"#e5c277");P(p,[[80,369],[412,369],[412,508],[80,508]],"#d3a65e");P(p,[[412,369],[520,258],[520,396],[412,508]],"#bd9057");for(const [x,y,r] of [[168,418,26],[298,452,35],[362,400,17],[250,246,34],[370,270,26],[454,399,24]])B(p,x,y,r,r*.7,"#b98f57",5);});}
export function fxCokelat(p,t,o={}){withScale(p,0.93,()=>{P(p,[[107,250],[431,250],[509,498],[179,530]],"#b9a6c7");R(p,114,77,363,359,"#9b7161");for(let y=0;y<4;y++)for(let x=0;x<3;x++){R(p,126+x*116,89+y*86,104,75,"#b58870",6);S(p,[[136+x*116,99+y*86],[218+x*116,99+y*86]],5,"#c89e81");}P(p,[[107,364],[252,408],[433,367],[477,512],[165,531]],"#d2bbd6");});}
export function fxGula(p,t,o={}){withScale(p,0.93,()=>{E(p,264,340,191,70,"#8fa8ad");P(p,[[73,340],[455,340],[401,488],[340,522],[189,522],[127,488]],"#a3bcc0");E(p,264,340,184,63,"#e8dfcf");for(let i=0;i<85;i++){const a=i*2.4,r=Math.sqrt(rnd(i))*172;D(p,264+Math.cos(a)*r,340+Math.sin(a)*r*.31,3,"#c8bdad");}for(const [x,y] of [[389,145],[261,99]]){R(p,x,y,103,104,"#e3dbcb");P(p,[[x,y],[x+32,y-29],[x+135,y-29],[x+103,y]],"#f2eadb");P(p,[[x+103,y],[x+135,y-29],[x+135,y+75],[x+103,y+104]],"#cfc9bd");}});}
export function fxGaram(p,t,o={}){withScale(p,0.93,()=>{P(p,[[117,264],[173,132],[335,132],[391,264],[391,478],[352,518],[157,518],[117,478]],"#b6cdd1");P(p,[[137,316],[371,316],[371,475],[348,497],[161,497],[137,475]],"#e0dfd1",5);R(p,165,95,180,60,"#a2a8b2");E(p,255,95,90,28,"#bdc5c7");for(let i=0;i<5;i++)D(p,195+i*30,94,6,"#777987");for(let i=0;i<10;i++){const x=411+rnd(i)*105,y=425+rnd(i+12)*95;V(p,x,y,8+rnd(i)*6,"#e1dbce",4,.785); }});}
export function fxTepung(p,t,o={}){withScale(p,0.93,()=>{P(p,[[144,150],[456,150],[484,489],[439,526],[162,526],[116,489]],"#d1ba96");E(p,300,152,156,52,"#b29b7e");E(p,300,147,140,43,"#eee4d1");P(p,[[162,232],[439,232],[427,376],[174,376]],"#e4d7bb");for(const s of [-1,1])for(let i=0;i<5;i++)leaf(p,300,346-i*20,s*45,-32,"#c4aa74");S(p,[[300,359],[300,249]],6,"#a38b5d");});}
export function fxMinyak(p,t,o={}){withScale(p,0.93,()=>{P(p,[[249,99],[351,99],[351,159],[411,208],[427,470],[396,519],[204,519],[173,470],[189,208],[249,159]],"#d6d8a9");P(p,[[199,262],[401,262],[410,467],[383,500],[217,500],[190,467]],"#e1ba62",4);R(p,241,68,118,58,"#a3ad7b");R(p,196,296,208,102,"#e8d7ac",5);leaf(p,285,379,60,-69,"#8da676");S(p,[[210,207],[204,260]],8,"#e9e9c8");});}
export function fxKopi(p,t,o={}){withScale(p,0.93,()=>{E(p,275,465,224,47,"#c2c6c1");E(p,469,298,72,83,"#ded7c8");E(p,469,298,38,48,"#aaa4a3");P(p,[[81,217],[450,217],[414,410],[348,456],[181,456],[116,410]],"#dcd8c9");E(p,265,217,184,58,"#e8dfce");E(p,265,219,158,42,"#88634f");A(p,265,219,131,29,190,305,7,"#c9a07b");for(const [x,y,a] of [[435,474,.5],[505,446,-.7]]){p.rot=[a,x,y];B(p,x,y,25,41,"#9f7256");S(p,[[x,y-30],[x-6,y],[x+3,y+30]],4);p.rot=null;}});}
export function fxTeh(p,t,o={}){withScale(p,0.93,()=>{P(p,[[107,143],[423,143],[392,476],[350,515],[180,515],[139,476]],"#b6cbd0");P(p,[[133,235],[397,235],[375,474],[340,494],[190,494],[155,474]],"#c49a6e",4);E(p,265,235,132,37,"#d8b47c");E(p,265,143,158,40,"#d6e3df");E(p,265,143,139,29,"#b8cfd0",4);S(p,[[340,158],[446,176],[461,302]],6,"#887b70");R(p,431,302,76,81,"#b6b98c",6);leaf(p,467,363,22,-44,"#82a36b");S(p,[[155,269],[169,424]],7,"#e5c6a0" );});}
