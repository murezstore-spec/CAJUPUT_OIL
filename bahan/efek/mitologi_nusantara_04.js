// Ilustrasi folklor original, 2D transparan. Objek mandiri (bukan aktor CAST).
import {blob,ell,INK} from "../../kartun.js";
const B=(p,x,y,rx,ry,c,w=9)=>blob(p,ell(x,y,rx,ry,56),c,Math.max(rx,ry),w);
const E=(p,x,y,rx,ry,c,w=7)=>p.ell(x,y,rx,ry,c,w);
const P=(p,a,c,w=8)=>p.poly(a,c,w);
const S=(p,a,w=6,c=INK)=>p.stroke(a,w,c);
const L=(p,a,c,w=16)=>p.line(a,c,w);
const D=(p,x,y,r,c=INK)=>p.dot(x,y,r,c);
const A=(p,x,y,rx,ry,a,b,w=5,c=INK)=>p.arc(x,y,rx,ry,a,b,w,c);
const R=(p,x,y,w,h,c,k=7)=>P(p,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c,k);
const C={cloth:'#e7e3d6',shadow:'#a8a8ae',hair:'#443a48',skin:'#e3c6a4',pale:'#c9d6c8',dark:'#423a50',gold:'#d5b16a'};
function muka(p,x,y,r,c=C.skin,seram=false){B(p,x,y,r,r*1.08,c,8);for(const k of [-1,1]){E(p,x+k*r*.37,y-r*.06,r*.12,r*.17,INK,0);if(seram)S(p,[[x+k*r*.59,y-r*.30],[x+k*r*.20,y-r*.19]],5);}A(p,x,y+r*.36,r*.24,r*.13,seram?195:15,seram?345:165,5);S(p,[[x,y],[x-r*.04,y+r*.16],[x+r*.08,y+r*.17]],3,'#968b87');}
function rambut(p,x,y,r){B(p,x,y-12,r*1.20,r*1.18,C.hair,8);P(p,[[x-r*1.15,y-15],[x-r*1.14,y+r*1.7],[x-r*.53,y+r*1.36],[x+r*.6,y+r*1.44],[x+r*1.15,y+r*1.7],[x+r*1.13,y-15]],C.hair,8);}
function poni(p,x,y,r){P(p,[[x-r*.99,y-r*.34],[x-r*.91,y-r*.91],[x-r*.38,y-r*1.12],[x+r*.45,y-r*1.04],[x+r*.97,y-r*.65],[x+r*.96,y+r*.26],[x+r*.60,y-r*.17],[x+r*.24,y-r*.62],[x-r*.14,y-r*.20],[x-r*.53,y-r*.53]],C.hair,6);}
function jubah(p,x,y,w,h,c){P(p,[[x-w*.30,y],[x+w*.30,y],[x+w*.48,y+h*.74],[x+w*.53,y+h],[x+w*.20,y+h*.92],[x,y+h],[x-w*.25,y+h*.94],[x-w*.54,y+h]],c,9);for(const k of [-1,1])S(p,[[x+k*w*.22,y+30],[x+k*w*.32,y+h*.76]],5,'#a6a4b1');}
function lengan(p,x,y,arah,c,skin=C.skin){L(p,[[x,y],[x+arah*42,y+48],[x+arah*68,y+82]],c,30);B(p,x+arah*71,y+84,19,23,skin,6);}
function sayap(p,x,y,k,c,d){P(p,[[x,y],[x+k*55,y-86],[x+k*140,y-142],[x+k*176,y-117],[x+k*140,y-51],[x+k*170,y-10],[x+k*118,y+1],[x+k*127,y+48],[x+k*71,y+20],[x+k*30,y+35]],c,9);for(let i=0;i<4;i++)S(p,[[x+k*34,y-7],[x+k*(75+i*17),y-48+i*13],[x+k*(139-i*6),y-101+i*29]],5,d);}
function kuku(p,x,y,c='#554650'){B(p,x,y,30,15,c,7);S(p,[[x,y-7],[x,y+9]],4);}
function ekor(p,pts,c,w=34){L(p,pts,c,w);}
function bintang(p,x,y,r,c){const pts=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.42:r;pts.push([x+Math.cos(a)*q,y+Math.sin(a)*q]);}P(p,pts,c,5);}
function bulu(p,x,y,rx,ry,c){B(p,x,y,rx,ry,c,8);for(let i=0;i<4;i++)S(p,[[x-rx*.62+i*rx*.39,y+ry*.36],[x-rx*.44+i*rx*.39,y+ry*.64]],4,'#786171');}

export const INFO={jenis:"efek",nama:"mitologi_nusantara_04",versi:1};

/** Naga Jawa bergaya ilustrasi folklor dengan tubuh memanjang, mahkota dan sisik hijau emas, bukan naga bersayap Barat. */
export function fxNagaJawa(p,t,opsi={}){
L(p,[[410,410],[488,441],[471,498],[341,510],[170,467],[111,416],[168,351],[343,371],[435,320],[391,267],[300,278]],'#7f9d81',65);L(p,[[409,417],[470,445],[453,481],[340,490],[183,448],[141,414],[185,380],[340,398],[428,323]],'#c5b47d',25);for(let i=0;i<6;i++)A(p,182+i*40,450+(i%2)*17,17,12,0,180,4,'#688779');for(let i=0;i<5;i++)A(p,204+i*44,376+(i%2)*15,16,10,180,360,4,'#688779');B(p,259,205,105,83,'#8ea688');B(p,178,242,87,47,'#a9b48a');P(p,[[187,168],[178,103],[223,132],[254,58],[285,132],[329,91],[341,168]],'#d5b66f',9);B(p,254,147,15,16,'#a46f82',5);E(p,230,195,25,19,'#e5c77d',6);D(p,230,195,9);D(p,126,235,8);S(p,[[101,254],[175,268],[224,253]],6);for(let i=0;i<3;i++)P(p,[[129+i*27,257],[143+i*27,257],[137+i*27,280]],'#e5dac1',4);L(p,[[111,248],[65,224],[59,183]],'#c9ab70',10);L(p,[[190,264],[137,301],[83,300]],'#c9ab70',10);
}

/** Garuda mitologis dalam cerita Nusantara, burung besar berkepala berjambul dan hiasan emas; bukan lambang negara. */
export function fxGarudaMitologis(p,t,opsi={}){
sayap(p,247,303,-1,'#b89a77','#866b62');sayap(p,353,303,1,'#b89a77','#866b62');for(let i=0;i<5;i++){const x=300+(i-2)*24;P(p,[[x-21,377],[x-35+(i-2)*9,482],[x,534],[x+35+(i-2)*9,482],[x+21,377]],i%2?'#c7aa7a':'#a48870',7);}B(p,300,337,105,116,'#bb986f');B(p,300,341,64,76,'#dfc69d',6);for(const k of [-1,1]){L(p,[[300+k*39,400],[300+k*58,451]],'#d2aa69',20);for(let i=0;i<3;i++)S(p,[[300+k*58,450],[300+k*(43+i*15),475]],8,'#d2aa69');}B(p,300,196,77,77,'#dfc69d');P(p,[[246,139],[240,90],[279,119],[300,56],[321,119],[360,90],[354,139]],'#d7b76d',9);P(p,[[350,196],[408,217],[351,248],[361,226]],'#d6ab6d',8);E(p,323,191,20,15,'#7f624f',5);D(p,325,190,7);P(p,[[247,272],[353,272],[333,300],[300,321],[267,300]],'#d7b76d',7);E(p,300,289,15,14,'#769f9d',4);
}

/** Buto atau raksasa dalam cerita rakyat Nusantara, badan besar, rambut gelap, pakaian tradisional dan taring kecil. */
export function fxRaksasa(p,t,opsi={}){
L(p,[[239,404],[219,493]],'#b7a17b',67);L(p,[[361,404],[381,493]],'#b7a17b',67);B(p,217,515,57,23,'#b7a17b');B(p,383,515,57,23,'#b7a17b');B(p,300,319,143,131,'#b7a17b');for(const k of [-1,1]){L(p,[[300+k*116,262],[300+k*175,342],[300+k*176,417]],'#b7a17b',57);B(p,300+k*176,435,31,36,'#b7a17b');}P(p,[[190,343],[410,343],[381,445],[219,445]],'#a67c69',9);for(let i=0;i<5;i++){P(p,[[213+i*36,371],[231+i*36,354],[249+i*36,371],[231+i*36,389]],'#d2b27c',3);}R(p,190,343,220,23,'#d2b27c',6);B(p,300,170,104,94,'#b7a17b');P(p,[[204,137],[181,94],[224,104],[239,66],[270,86],[300,58],[330,86],[361,66],[376,104],[419,94],[396,137]],'#554752',9);for(const k of [-1,1]){E(p,300+k*42,170,19,14,'#e2cd9e',5);D(p,300+k*42,170,7);S(p,[[300+k*65,142],[300+k*23,152]],8);P(p,[[300+k*43,220],[300+k*19,220],[300+k*31,246]],'#e7d7ba',5);}B(p,300,202,29,22,'#a88575',6);S(p,[[261,226],[339,226]],6);
}

/** Barong Bali sebagai tokoh pelindung dalam tradisi, ilustrasi kostum berkepala singa, bulu berlapis dan hiasan emas. */
export function fxBarong(p,t,opsi={}){
ekor(p,[[432,365],[495,322],[513,267]],'#bba990',28);B(p,513,246,19,31,'#c4b398');for(const x of [207,270,369,433]){L(p,[[x,391],[x,490]],'#bba990',43);kuku(p,x,505,'#8e7165');}B(p,340,358,149,106,'#c8b398');for(let i=0;i<5;i++)P(p,[[252+i*33,280],[277+i*33,320],[272+i*33,405],[250+i*33,432],[236+i*33,399]],i%2?'#ddd0b6':'#b9a991',5);P(p,[[160,188],[101,227],[68,303],[97,399],[142,437],[197,424],[237,448],[276,390],[292,303],[255,219]],'#d1c2a8',9);for(let i=0;i<7;i++)P(p,[[97+i*26,339],[87+i*26,399],[112+i*26,432],[127+i*26,390]],'#e0d2b9',5);B(p,180,285,102,88,'#bb826b');P(p,[[102,220],[118,160],[150,188],[180,121],[210,188],[242,160],[258,220]],'#dbba73',9);for(const k of [-1,1]){E(p,180+k*42,270,31,29,'#e4d2ab',6);D(p,180+k*42,270,12);P(p,[[180+k*60,333],[180+k*32,327],[180+k*48,366]],'#e5d8bf',5);}B(p,180,307,30,24,'#9c6561',6);E(p,180,345,55,22,'#705362',5);for(let i=0;i<4;i++)E(p,140+i*27,220,8,10,'#80a6a1',4);P(p,[[278,285],[424,285],[448,323],[410,344],[270,332]],'#bd846f',7);for(let i=0;i<5;i++)bintang(p,293+i*29,310,13,'#e1c582');
}
