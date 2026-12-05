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
export const INFO={jenis:"efek",nama:"tanaman_basic_02",versi:1};

export function fxBambu(p,t,o={}){withScale(p,0.85,()=>{for(const [x,h] of [[140,370],[250,450],[369,400],[463,320]]){R(p,x-18,520-h,36,h,"#8fa66a");for(let y=520-h+60;y<510;y+=75)R(p,x-24,y,48,11,"#b0c184",5);for(let i=0;i<3;i++){const y=520-h+35+i*85,s=i%2?1:-1;S(p,[[x,y],[x+s*63,y-45]],7,"#668759");leaf(p,x+s*32,y-24,s*82,-37,"#9ab67b");leaf(p,x+s*60,y-43,s*44,-58,"#86a366");}}});}
export function fxKaktus(p,t,o={}){withScale(p,0.93,()=>{L(p,[[300,460],[300,146]],"#83af84",92);L(p,[[265,330],[175,330],[160,213]],"#83af84",65);L(p,[[342,390],[443,369],[449,256]],"#83af84",65);for(const x of [285,313])S(p,[[x,144],[x,459]],5,"#5e8b68");for(let i=0;i<6;i++){const y=150+i*50;S(p,[[270,y],[250,y-13]],5);S(p,[[330,y],[350,y-13]],5);}P(p,[[170,453],[430,453],[391,535],[209,535]],"#be917a");E(p,300,454,131,24,"#b48b74");});}
export function fxRumput(p,t,o={}){withScale(p,0.93,()=>{for(let i=0;i<16;i++){const x=100+i*26,h=130+rnd(i)*280,dx=(rnd(i+20)-.5)*160;P(p,[[x-13,497],[x+dx*.65,497-h*.64],[x+dx,497-h],[x+dx*.85+9,497-h*.65],[x+13,497]],i%2?"#90ad70":"#719d68",6);}E(p,300,503,208,23,"#a8a77b",5);});}
export function fxDurian(p,t,o={}){withScale(p,0.93,()=>{L(p,[[300,133],[283,69]],"#8f795b",29);const pts=Array.from({length:80},(_,i)=>{const a=i*Math.PI/40,r=i%2?172:197;return [300+Math.cos(a)*r,320+Math.sin(a)*r*1.04]});P(p,pts,"#a6a66c");for(let i=0;i<32;i++){const a=i*2.399,r=Math.sqrt(rnd(i))*155,x=300+Math.cos(a)*r,y=320+Math.sin(a)*r;P(p,[[x-14,y+10],[x,y-18],[x+16,y+10]],"#c4bf81",4);}});}
export function fxMangga(p,t,o={}){withScale(p,0.93,()=>{L(p,[[309,150],[321,75]],"#987b54",19);leaf(p,320,85,146,28,"#7ca06d");const pts=[[299,122],[374,119],[433,172],[458,254],[449,355],[403,444],[326,502],[248,490],[180,444],[153,369],[169,291],[215,227],[232,151]];blob(p,pts,"#e4b66a",195,10);B(p,349,205,61,50,"#e8c77d",0);for(let i=0;i<12;i++)D(p,235+rnd(i)*139,261+rnd(i+11)*164,3,"#b99360");});}
export function fxJeruk(p,t,o={}){withScale(p,0.93,()=>{B(p,207,292,145,150,"#e8a65d");L(p,[[207,144],[215,100]],"#8b7956",17);leaf(p,214,106,127,-31,"#85a66e");for(let i=0;i<30;i++){const a=i*2.4,r=Math.sqrt(rnd(i))*124;D(p,207+Math.cos(a)*r,292+Math.sin(a)*r,3,"#c88954");}B(p,403,363,126,126,"#e4a267");E(p,403,363,109,109,"#f4d99a",5);for(let i=0;i<9;i++){const a=i*Math.PI*2/9;P(p,[[403,363],[403+98*Math.cos(a+.04),363+98*Math.sin(a+.04)],[403+98*Math.cos(a+.65),363+98*Math.sin(a+.65)]],"#eab86d",3);}});}
export function fxSemangka(p,t,o={}){withScale(p,0.93,()=>{B(p,250,267,192,151,"#86ac77");for(let i=-2;i<=2;i++)A(p,250+i*48,267,39,144,88,272,17,"#527f67");P(p,[[149,374],[533,328],[480,447],[382,499],[258,478]],"#79a66e");P(p,[[164,370],[520,331],[467,430],[378,476],[268,455]],"#e4dbc1",4);P(p,[[178,367],[506,334],[454,416],[376,459],[278,438]],"#df8687",5);for(let i=0;i<10;i++){const x=254+i%5*39,y=383+Math.floor(i/5)*30;E(p,x,y,5,11,"#715763",0);}});}
