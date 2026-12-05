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
export const INFO={jenis:"efek",nama:"arthropoda_basic_02",versi:1};

export function fxLebah(p,t,o={}){withScale(p,0.93,()=>{for(const s of [-1,1]){p.rot=[s*.6,300+s*97,219];B(p,300+s*97,219,63,118,"#c5dce0",6);p.rot=null;L(p,[[300+s*25,155],[300+s*65,99],[300+s*87,87]],"#726055",10);for(let i=0;i<3;i++)S(p,[[300+s*40,285+i*40],[300+s*110,306+i*42]],13);}B(p,300,362,98,144,"#e9bc63");for(const y of [310,370,430])E(p,300,y,92-(y===430?17:0),23,"#6c5960",0);P(p,[[280,489],[300,535],[320,489]],"#6e5b61",5);B(p,300,232,78,65,"#e7bc72");eye(p,270,225);eye(p,330,225);});}
export function fxLalat(p,t,o={}){withScale(p,0.93,()=>{for(const s of [-1,1]){p.rot=[s*.64,300+s*108,310];B(p,300+s*108,310,69,154,"#bbced3",6);p.rot=null;for(let i=0;i<3;i++)S(p,[[300+s*40,275+i*47],[300+s*135,285+i*52],[300+s*172,326+i*52]],10);}B(p,300,367,77,116,"#7c8580");B(p,300,252,91,82,"#92988e");for(const s of [-1,1]){B(p,300+s*43,198,53,61,"#c38d8a");for(let i=0;i<8;i++)D(p,300+s*43+Math.cos(i*2.4)*31,198+Math.sin(i*2.4)*39,4,"#aa7074");}S(p,[[300,172],[300,128]],8);});}
export function fxKecoa(p,t,o={}){withScale(p,0.93,()=>{for(const s of [-1,1]){for(let i=0;i<3;i++)S(p,[[300+s*64,258+i*72],[300+s*149,224+i*91],[300+s*193,282+i*82]],13,"#806351");A(p,300+s*68,148,75,86, s<0?180:270,s<0?270:360,8,"#705755");}B(p,300,326,100,193,"#a87b5d");P(p,[[300,214],[220,248],[229,419],[291,511],[300,398]],"#b68a66");P(p,[[300,214],[380,248],[371,419],[309,511],[300,398]],"#b68a66");B(p,300,169,63,56,"#886350");D(p,274,159,9);D(p,326,159,9);});}
export function fxLabaLaba(p,t,o={}){withScale(p,0.93,()=>{for(const s of [-1,1])for(let i=0;i<4;i++)L(p,[[300+s*43,236+i*39],[300+s*(116+i%2*22),162+i*79],[300+s*(216-i%2*18),205+i*82]],"#88716c",19);B(p,300,366,104,133,"#968078");B(p,300,223,79,83,"#ad9688");for(let i=0;i<4;i++)D(p,267+i*22,209+i%2*15,10-i%2*4);});}
export function fxUlat(p,t,o={}){withScale(p,0.93,()=>{for(let i=0;i<6;i++){const x=109+i*71,y=350-Math.sin(i*.55)*65;B(p,x,y,51,57,i%2?"#a7bc75":"#93ad68");E(p,x,y+45,21,22,"#809959",6);D(p,x,y+5,8,"#d5c985");}B(p,467,261,70,71,"#b1c980");for(const s of [-1,1])L(p,[[467+s*25,205],[467+s*47,150]],"#879b58",13);eye(p,441,250);eye(p,488,250);A(p,467,281,26,14,15,165,5);});}
export function fxCapung(p,t,o={}){withScale(p,0.93,()=>{for(const s of [-1,1]){for(const [y,a] of [[215,.19],[310,-.31]]){p.rot=[s*a,300+s*108,y];B(p,300+s*108,y,134,39,"#bdd8d8",6);S(p,[[300+s*20,y],[300+s*225,y]],4,"#8caeb5");p.rot=null;}}B(p,300,382,31,152,"#79a9a5");for(let i=0;i<5;i++)S(p,[[278,318+i*35],[322,318+i*35]],5,"#54847e");B(p,300,249,50,67,"#7a9f98");B(p,300,166,60,54,"#8bb6ab");E(p,271,159,29,35,"#a6c7a8");E(p,329,159,29,35,"#a6c7a8");D(p,263,152,9);D(p,337,152,9);});}
