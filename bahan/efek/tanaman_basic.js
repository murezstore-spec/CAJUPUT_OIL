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
export const INFO={jenis:"efek",nama:"tanaman_basic",versi:1};
function daun(p,x,y,rx,ry,c,rot=0){p.rot=[rot,x,y];P(p,[[x-rx,y],[x-rx*.45,y-ry],[x+rx*.45,y-ry*.85],[x+rx,y],[x+rx*.45,y+ry*.85],[x-rx*.45,y+ry]],c,8);S(p,[[x-rx+12,y],[x+rx-12,y]],5,"#52764c");for(const k of [-.45,0,.45])for(const s of [-1,1])S(p,[[x+k*rx,y],[x+(k+.24)*rx,y+s*ry*.65]],4,"#6b9358");p.rot=null;}function padiLama(p,t,o={}){const u=Math.sin(t*2)*12;for(let i=0;i<5;i++){const a=160+i*70,b=a+(i-2)*28+u;p.line([[300,530],[a,350],[b,100]],"#819d4c",12);for(let j=0;j<5;j++){const y=125+j*37,x=b+(a-b)*j/7;p.rot=[-.55,x,y];B(p,x-13,y,16,28,"#dabc65",5);p.rot=[.55,x,y];B(p,x+17,y+13,16,28,"#e1c77c",5);p.rot=null;}const x0=300+(a-300)*.68;p.poly([[x0,407],[x0-58,333],[x0-26,416],[x0,450]],"#729b52",6);}p.line([[255,473],[344,479]],"#c6a06d",22);}
function jagungLama(p,t,o={}){const u=Math.sin(t*2)*.035;p.rot=[u,300,300];B(p,300,277,105,220,"#e3b95b",10);for(let j=0;j<9;j++)for(let i=0;i<5;i++){const y=105+j*41,x=224+i*38;if(((x-300)/98)**2+((y-277)/203)**2<.9)B(p,x,y,16,18,(i+j)%3===0?"#f4d27d":"#e5bb58",3);}p.poly([[300,525],[184,408],[125,230],[247,332],[300,525]],"#78a655",10);p.poly([[300,525],[415,405],[466,230],[353,332],[300,525]],"#91b563",10);p.rot=null;}
function kelapaLama(p,t,o={}){B(p,232,350,155,145,"#8da95a");B(p,372,325,144,154,"#9ab667");p.arc(232,350,117,120,100,255,9,"#657f48");p.arc(372,325,110,123,110,265,9,"#657f48");B(p,300,180,119,95,"#a17b52");B(p,300,172,98,77,"#f3e7ce",8);B(p,300,172,71,52,"#ddcba7",5);}

export function fxPohon(p,t,o={}){P(p,[[244,532],[267,344],[257,213],[315,207],[330,356],[358,532]],"#a17b55");for(const [x,y,r] of [[187,245,112],[300,164,129],[415,233,113],[290,278,121]])B(p,x,y,r,r*.91,"#82ad65");S(p,[[300,507],[301,378]],6,"#76563f");}
export function fxAkar(p,t,o={}){p.g.save();p.g.translate(300,300);p.g.scale(0.89,0.89);p.g.translate(-300,-300);try{L(p,[[300,58],[300,239],[285,392],[307,535]],"#b28c61",39);for(const [x,y,s] of [[300,190,-1],[297,246,1],[286,326,-1],[290,400,1]]){L(p,[[x,y],[x+s*76,y+55],[x+s*166,y+101]],"#bd966d",23);L(p,[[x+s*75,y+55],[x+s*126,y+153]],"#c7a27b",12);}}finally{p.g.restore();}}
export function fxBatang(p,t,o={}){p.g.save();p.g.translate(300,300);p.g.scale(0.86,0.86);p.g.translate(-300,-300);try{L(p,[[295,523],[304,349],[291,178],[307,65]],"#81a55e",70);for(let y=130;y<490;y+=90){S(p,[[267,y],[332,y+7]],8,"#52794e");L(p,[[305,y],[430,y-62]],"#88ab64",22);L(p,[[290,y+35],[175,y-15]],"#779e59",20);}}finally{p.g.restore();}}
export function fxDaun(p,t,o={}){daun(p,300,300,239,133,"#86b56d",-.55);}
export function fxBunga(p,t,o={}){p.g.save();p.g.translate(300,300);p.g.scale(0.86,0.86);p.g.translate(-300,-300);try{L(p,[[300,510],[300,250]],"#789f58",26);daun(p,212,406,100,36,"#83ab65",.6);daun(p,393,379,93,35,"#8cb66d",-.6);for(let i=0;i<8;i++){const a=i*Math.PI/4,x=300+Math.cos(a)*111,y=209+Math.sin(a)*111;p.rot=[a+Math.PI/2,x,y];B(p,x,y,55,93,"#e7a2aa",8);p.rot=null;}B(p,300,209,70,70,"#edbf65");for(let i=0;i<11;i++)D(p,300+Math.cos(i*2.4)*37,209+Math.sin(i*2.4)*37,6,"#b8854d");}finally{p.g.restore();}}
export function fxBiji(p,t,o={}){p.rot=[-.48,225,286];B(p,225,286,119,213,"#b98e63");p.rot=null;p.rot=[.38,401,325];B(p,401,325,108,187,"#d1a77a");B(p,401,325,83,153,"#f2ddae",6);L(p,[[380,370],[401,330],[415,271]],"#8eaa67",22);p.rot=null;}
export function fxPadi(p,t,o={}){padiLama(p,t,o);}
export function fxJagung(p,t,o={}){jagungLama(p,t,o);}
export function fxKelapa(p,t,o={}){kelapaLama(p,t,o);}
export function fxApel(p,t,o={}){B(p,225,317,157,168,"#d87568");B(p,369,317,157,168,"#d87568");B(p,296,369,182,133,"#d87568",0);L(p,[[299,183],[312,77]],"#98704e",23);daun(p,380,116,92,36,"#88ab66",-.45);A(p,222,298,83,118,128,237,10,"#f0aaa0");}
export function fxPisang(p,t,o={}){for(let i=0;i<4;i++){const x=80+i*76;P(p,[[x+20,154],[x+47,322],[x+135,413],[x+246,397],[x+219,454],[x+104,469],[x+5,387],[x-16,219]],i%2?"#f1cf78":"#e8bf61",9);}L(p,[[96,153],[160,99]],"#a68a58",26);}
export function fxWortel(p,t,o={}){p.g.save();p.g.translate(300,300);p.g.scale(0.94,0.94);p.g.translate(-300,-300);try{for(const a of [-.55,0,.55]){p.rot=[a,300,176];B(p,300,104,29,68,"#8db368",8);p.rot=null;}P(p,[[201,185],[399,185],[374,313],[300,529],[234,314]],"#e6a05e",10);for(let i=0;i<5;i++)S(p,[[253+i*9,239+i*46],[306+i*3,251+i*46]],7,"#b67c49");}finally{p.g.restore();}}
