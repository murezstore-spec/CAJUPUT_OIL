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
export const INFO={jenis:"efek",nama:"hewan_laut_basic_02",versi:1};

export function fxHiu(p,t,o={}){withScale(p,0.93,()=>{P(p,[[426,306],[534,175],[513,296],[548,390],[416,349]],"#7793aa");P(p,[[238,218],[294,90],[355,224]],"#7892a8");P(p,[[292,353],[364,464],[405,349]],"#69869e");P(p,[[62,298],[113,242],[240,212],[390,252],[460,303],[386,363],[199,379],[91,349]],"#8ba7b9");P(p,[[75,312],[196,340],[391,333],[450,310],[386,363],[199,379],[91,349]],"#e4ded0",0);eye(p,132,284);S(p,[[74,321],[143,340],[180,324]],7);for(let i=0;i<4;i++){P(p,[[90+i*18,327],[101+i*18,340],[109+i*18,332]],"#eee4d2",3);A(p,230+i*14,302,12,36,80,270,5); }});}
export function fxPaus(p,t,o={}){withScale(p,0.93,()=>{P(p,[[419,318],[486,245],[549,249],[520,300],[550,342],[476,359]],"#6f91ac");B(p,266,315,206,129,"#7fa5bc");P(p,[[205,342],[272,440],[339,371]],"#5c7e99");E(p,195,371,124,49,"#c3c9c8",0);for(let i=0;i<5;i++)A(p,154+i*17,350,22,36,20,145,4,"#8b9ca8");eye(p,117,295);A(p,135,331,51,26,5,145,5);E(p,267,190,24,8,"#4d607d",4);});}
export function fxLumbaLumba(p,t,o={}){withScale(p,0.93,()=>{P(p,[[419,337],[520,258],[546,295],[505,348],[529,402],[465,390]],"#779bb1");P(p,[[268,240],[306,125],[376,254]],"#6e90a5");P(p,[[83,292],[132,281],[173,237],[238,220],[369,247],[467,322],[390,381],[231,365],[147,327],[83,326],[52,311]],"#8cb4c7");P(p,[[83,315],[170,325],[242,339],[395,335],[461,322],[390,381],[231,365],[147,327]],"#e2ddd1",0);P(p,[[252,328],[313,431],[365,366]],"#7293ad");eye(p,175,281);A(p,116,309,43,12,10,145,5);});}
export function fxGurita(p,t,o={}){withScale(p,0.93,()=>{const c="#c99aaf";for(let i=0;i<8;i++){const a=Math.PI*(.10+.80*i/7),x=300+Math.cos(a)*222,y=318+Math.sin(a)*210,xx=300+Math.cos(a)*125,yy=300+Math.sin(a)*132;L(p,[[300+Math.cos(a)*60,302],[xx,yy],[x,y],[x+Math.cos(a+.9)*23,y-26]],c,33);for(let j=0;j<3;j++)E(p,xx+(x-xx)*j/3,yy+(y-yy)*j/3,10,8,"#e5bdc9",3);}B(p,300,245,133,151,c);eye(p,253,247);eye(p,347,247);A(p,300,292,31,18,15,165,6);});}
export function fxKepiting(p,t,o={}){withScale(p,0.93,()=>{const c="#d99070";for(const s of [-1,1]){for(let i=0;i<4;i++)L(p,[[300+s*100,300+i*23],[300+s*(155+i*10),290+i*37],[300+s*(202+i*9),338+i*36]],c,21);L(p,[[300+s*102,302],[300+s*170,221],[300+s*166,155]],c,32);B(p,300+s*173,150,64,53,c);P(p,[[300+s*120,139],[300+s*117,76],[300+s*168,98],[300+s*182,145]],c);P(p,[[300+s*185,146],[300+s*215,76],[300+s*229,113],[300+s*215,162]],c);L(p,[[300+s*52,256],[300+s*62,208]],c,17);eye(p,300+s*62,194);}B(p,300,326,133,97,c);A(p,300,353,42,17,15,165,6);});}
export function fxUburUbur(p,t,o={}){withScale(p,0.93,()=>{for(let i=0;i<7;i++){const x=158+i*47;S(p,Array.from({length:25},(_,j)=>[x+Math.sin(j*.37+i)*15,280+j*9]),16,"#ba91bf");}P(p,[[85,287],...Array.from({length:36},(_,i)=>[300+215*Math.cos(Math.PI+i*Math.PI/35),287+180*Math.sin(Math.PI+i*Math.PI/35)]),[515,287]],"#b6b2d5");E(p,300,285,215,43,"#c9b9d9",8);A(p,300,270,174,129,205,310,9,"#e4d9e4");for(let i=0;i<5;i++)E(p,190+i*55,280,13,10,"#e6d4de",0);});}
export function fxPenyu(p,t,o={}){withScale(p,0.93,()=>{for(const [x,y,a] of [[170,177,-.65],[410,185,.65],[174,421,.65],[404,416,-.65]]){p.rot=[a,x,y];B(p,x,y,46,94,"#82a887");p.rot=null;}B(p,300,111,59,67,"#9fba91");eye(p,274,99);eye(p,327,99);B(p,300,302,153,180,"#9c9c6e");V(p,300,302,77,"#c7b787",6,Math.PI/6);for(let i=0;i<6;i++){const a=i*Math.PI/3;V(p,300+Math.cos(a)*102,302+Math.sin(a)*122,42,"#b7ab78",5,a);}P(p,[[281,474],[300,536],[320,474]],"#88a788");});}
