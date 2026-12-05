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
export const INFO={jenis:"efek",nama:"anatomi_basic_02",versi:1};

export function fxGinjal(p,t,o={}){withScale(p,0.93,()=>{for(const s of [-1,1]){const x=300+s*126;const pts=[[x-s*5,126],[x+s*69,157],[x+s*93,239],[x+s*78,359],[x+s*25,408],[x-s*46,367],[x-s*23,286],[x-s*52,204]];blob(p,s<0?pts.slice().reverse():pts,"#c78c85",118,10);L(p,[[x-s*36,275],[300+s*43,316],[300+s*38,491]],"#e1b88c",14);L(p,[[300,239],[x-s*35,239]],"#cd797a",20);L(p,[[300,268],[x-s*34,269]],"#7b9fba",18);}L(p,[[300,143],[300,315]],"#be797f",22);});}
export function fxHati(p,t,o={}){withScale(p,0.93,()=>{const pts=[[80,227],[107,161],[186,128],[301,118],[465,157],[532,231],[490,303],[403,340],[333,398],[194,420],[102,367]];blob(p,pts,"#b77c76",220,12);S(p,[[331,137],[345,213],[333,302],[333,398]],8,"#956465");B(p,367,347,37,65,"#91aa78");L(p,[[369,384],[391,426],[392,479]],"#9fb084",17);A(p,210,248,112,72,195,285,8,"#d7a29a");});}
export function fxKulit(p,t,o={}){withScale(p,0.93,()=>{R(p,71,181,458,333,"#d6a991");R(p,71,181,458,55,"#d39384");R(p,71,236,458,169,"#ecc2a3");R(p,71,405,458,109,"#ebce87");for(let i=0;i<8;i++)E(p,105+i*56,452+(i%2)*20,23,23,"#f1db99",4);for(const x of [190,377]){B(p,x,325,29,79,"#b88479");S(p,[[x,374],[x-12,235],[x+19,76]],15,"#75574f");}S(p,[[96,366],[201,345],[296,375],[405,347],[506,372]],12,"#cb797f");S(p,[[96,389],[201,374],[296,395],[405,374],[506,393]],9,"#83a2ba");});}
export function fxRambut(p,t,o={}){withScale(p,0.93,()=>{for(let i=0;i<6;i++){const x=155+i*58;const pts=Array.from({length:36},(_,j)=>[x+Math.sin(j*.08+i*.5)*47,93+j*11]);S(p,pts,22,["#6c5349","#9b745c","#ba9577"][i%3]);B(p,pts[35][0],489,19,36,"#b78e7e",5);}});}
export function fxHidung(p,t,o={}){withScale(p,0.93,()=>{const pts=[[243,70],[356,70],[365,215],[423,353],[457,409],[432,459],[376,476],[300,452],[224,476],[166,459],[143,410],[180,354],[235,215]];blob(p,pts,"#dfb397",210,10);B(p,222,415,45,23,"#ad7c72",5);B(p,378,415,45,23,"#ad7c72",5);A(p,300,362,70,55,195,342,7,"#edc8ae");});}
export function fxLidah(p,t,o={}){withScale(p,0.93,()=>{B(p,300,198,206,104,"#8e5e69");for(let i=0;i<8;i++)R(p,121+i*45,119,40,57,"#e7dfd0",5);const pts=[[132,232],[201,197],[300,211],[399,197],[468,232],[451,351],[398,458],[300,523],[203,458],[149,351]];blob(p,pts,"#d8919d",220,11);S(p,[[300,239],[300,372],[300,462]],7,"#af687d");for(let i=0;i<38;i++){const x=195+rnd(i)*210,y=255+rnd(i+40)*153;D(p,x,y,4,"#bb7386");}});}
export function fxPembuluhDarah(p,t,o={}){withScale(p,0.93,()=>{P(p,[[102,133],[500,211],[500,459],[102,381]],"#b77378");E(p,102,257,61,124,"#d9a1a1");E(p,102,257,37,90,"#8b5366",7);E(p,500,335,61,124,"#d9a1a1");E(p,500,335,37,90,"#8b5366",7);P(p,[[145,200],[466,261],[466,403],[145,342]],"#d29a99",6);for(let i=0;i<6;i++){const x=178+i*50,y=260+i*12+(i%2)*35;p.rot=[.23,x,y];E(p,x,y,33,19,"#d77978",5);E(p,x,y,16,8,"#ac636c",0);p.rot=null;}});}
export function fxSaraf(p,t,o={}){withScale(p,0.89,()=>{const c="#d2b08a";for(let i=0;i<7;i++){const a=Math.PI*.45+i*Math.PI*.17,x=202+Math.cos(a)*130,y=233+Math.sin(a)*145;L(p,[[202,233],[x,y],[x+Math.cos(a+.4)*42,y+Math.sin(a+.4)*42]],c,18);S(p,[[x,y],[x+Math.cos(a-.5)*50,y+Math.sin(a-.5)*50]],9,"#b28d78");}B(p,202,233,87,85,c);B(p,202,233,35,36,"#ae91be");L(p,[[258,266],[320,307],[368,376],[444,427]],"#cfb38f",21);for(let i=0;i<4;i++){const x=310+i*39,y=302+i*40;p.rot=[.76,x,y];B(p,x,y,35,23,"#b9c8c1",5);p.rot=null;}for(const a of [-.7,0,.7])S(p,[[444,427],[490,427+Math.sin(a)*62],[525,427+Math.sin(a)*100]],12,"#c6a27d");});}
export function fxDna(p,t,o={}){withScale(p,0.93,()=>{const n=45;const pts=s=>Array.from({length:n},(_,i)=>[300+s*115*Math.sin(i*.18),68+i*10.5]);for(let i=0;i<n;i+=3){const a=pts(1)[i],b=pts(-1)[i];S(p,[a,b],13,["#d2a16e","#9fbaa0","#bd91b1"][i%3]);}L(p,pts(1),"#7fa7ba",23);L(p,pts(-1),"#c38eab",23);});}
