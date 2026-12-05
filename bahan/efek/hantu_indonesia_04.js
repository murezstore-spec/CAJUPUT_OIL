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

export const INFO={jenis:"efek",nama:"hantu_indonesia_04",versi:1};

/** Pocong folklor Indonesia berbalut kain kafan terikat, untuk kisah horor atau tradisi cerita rakyat. */
export function fxPocong(p,t,opsi={}){
P(p,[[268,115],[225,65],[278,74],[300,103],[331,66],[377,62],[339,118]],C.cloth,9);B(p,300,149,35,24,C.cloth);P(p,[[253,201],[347,201],[385,286],[367,416],[334,507],[300,539],[265,507],[232,416],[216,286]],C.cloth,10);B(p,300,196,86,97,C.cloth,10);B(p,300,201,57,70,'#9dada1',8);muka(p,300,202,48,'#bdcabc',true);A(p,300,293,72,15,0,180,7,'#8e8e9a');P(p,[[232,350],[370,348],[367,369],[233,373]],'#a7a4ad',6);P(p,[[278,366],[251,390],[296,375],[343,391],[321,365]],C.cloth,5);S(p,[[250,299],[266,335]],5,'#a3a3a9');S(p,[[337,388],[318,480]],6,'#a3a3a9');P(p,[[279,509],[322,509],[349,537],[302,529],[254,538]],C.cloth,8);
}

/** Kuntilanak folklor Indonesia, sosok perempuan berambut hitam panjang dan gaun putih kusam. */
export function fxKuntilanak(p,t,opsi={}){
rambut(p,300,173,91);jubah(p,300,260,270,266,C.cloth);lengan(p,246,287,-1,C.cloth,'#cad4c6');lengan(p,354,287,1,C.cloth,'#cad4c6');muka(p,300,179,72,'#d4d8ca',true);poni(p,300,172,76);P(p,[[219,140],[198,223],[181,376],[235,355],[248,211]],C.hair,8);P(p,[[374,133],[399,215],[419,383],[360,350],[352,214]],C.hair,8);S(p,[[208,245],[203,327]],5,'#756779');S(p,[[389,245],[401,337]],5,'#756779');
}

/** Tuyul dalam cerita rakyat, makhluk kecil berkepala botak, telinga lebar dan tubuh kehijauan. */
export function fxTuyul(p,t,opsi={}){
L(p,[[252,403],[226,472],[245,508]],'#a3bda0',41);L(p,[[348,403],[372,472],[353,508]],'#a3bda0',41);B(p,300,361,100,102,'#a8bd95');lengan(p,225,322,-1,'#a8bd95','#a8bd95');lengan(p,375,322,1,'#a8bd95','#a8bd95');P(p,[[208,390],[392,390],[361,465],[301,445],[238,465]],'#c7b69c',8);B(p,181,211,39,48,'#a6be99');B(p,419,211,39,48,'#a6be99');muka(p,300,196,125,'#b6c8a2',true);A(p,300,253,37,19,12,168,6);S(p,[[274,83],[298,71],[325,82]],4,'#74886e');B(p,238,514,41,17,'#a6be99',7);B(p,362,514,41,17,'#a6be99',7);
}

/** Genderuwo folklor Jawa, raksasa berbulu gelap dengan tubuh besar dan wajah garang. */
export function fxGenderuwo(p,t,opsi={}){
L(p,[[247,399],[222,485]],'#655060',68);L(p,[[355,399],[379,485]],'#655060',68);B(p,225,505,56,25,'#745d68');B(p,377,505,56,25,'#745d68');bulu(p,300,313,143,136,'#725666');for(const k of [-1,1]){L(p,[[300+k*117,259],[300+k*178,335],[300+k*178,409]],'#725666',57);B(p,300+k*178,427,35,42,'#987d77');for(let i=0;i<3;i++)S(p,[[300+k*(148+i*15),410],[300+k*(147+i*15),439]],4);}B(p,300,175,103,102,'#68515e');P(p,[[219,130],[205,65],[262,104]],'#b7a381',8);P(p,[[381,130],[395,65],[338,104]],'#b7a381',8);B(p,300,202,74,58,'#987d77',7);for(const k of [-1,1]){E(p,300+k*42,175,19,12,'#d8ad6c',5);D(p,300+k*42,175,6);}S(p,[[266,229],[300,238],[334,229]],7);for(const k of [-1,1])P(p,[[300+k*46,231],[300+k*26,231],[300+k*35,258]],'#e5dbc1',5);
}

/** Sundel bolong dari folklor Indonesia; sosok bergaun panjang dilihat dari belakang dengan lubang kain gelap simbolis tanpa gore. */
export function fxSundelBolong(p,t,opsi={}){
jubah(p,300,245,270,285,'#e1ddd9');lengan(p,248,278,-1,'#e1ddd9','#cbd1c8');lengan(p,352,278,1,'#e1ddd9','#cbd1c8');E(p,300,362,42,69,'#554353',8);E(p,300,362,27,49,'#302a38',3);S(p,[[257,311],[241,329],[252,388]],6,'#aaa1ae');rambut(p,300,163,92);B(p,300,165,94,89,C.hair);P(p,[[208,165],[214,316],[255,286],[290,307],[308,270],[351,315],[391,291],[392,165]],C.hair,8);for(let i=0;i<5;i++)S(p,[[229+i*32,126],[222+i*35,210],[235+i*30,276]],4,'#786a7a');
}

/** Wewe Gombel dalam cerita rakyat, sosok perempuan tinggi berambut kusut dengan pakaian panjang gelap, ilustrasi tidak eksplisit. */
export function fxWeweGombel(p,t,opsi={}){
rambut(p,300,154,84);jubah(p,300,252,276,279,'#a695af');L(p,[[237,269],[159,346],[125,450]],'#a695af',31);L(p,[[363,269],[441,346],[475,450]],'#a695af',31);B(p,125,462,22,37,'#c8bca4');B(p,475,462,22,37,'#c8bca4');muka(p,300,158,69,'#c8bca4',true);poni(p,300,158,70);P(p,[[217,120],[171,142],[197,191],[168,270],[212,251],[225,313],[248,265],[241,191]],'#59495f',8);P(p,[[383,120],[429,142],[403,191],[432,270],[388,251],[375,313],[352,265],[359,191]],'#59495f',8);P(p,[[255,276],[345,276],[374,420],[226,420]],'#b9a6ba',6);S(p,[[243,424],[356,424]],6,'#80768a');
}

/** Leak folklor Bali, ilustrasi topeng mitologis bergigi taring, rambut menjurai dan hiasan emas, tanpa gore. */
export function fxLeak(p,t,opsi={}){
for(let i=0;i<9;i++){const a=Math.PI+i*Math.PI/8,x=300+Math.cos(a)*130,y=245+Math.sin(a)*120;P(p,[[300,250],[x-20,y-8],[x,y-52],[x+25,y],[300,310]],'#655063',7);}P(p,[[189,160],[149,266],[180,325],[157,448],[217,414],[240,530],[300,478],[360,530],[383,414],[443,448],[420,325],[451,266],[411,160]],'#5e4b61',9);B(p,300,269,125,119,'#c67e65');P(p,[[206,159],[220,105],[253,137],[300,69],[347,137],[380,105],[394,159]],C.gold,8);for(const k of [-1,1]){B(p,300+k*62,235,39,43,'#efe3bd');D(p,300+k*62,240,15);A(p,300+k*62,235,42,48,192,345,9);P(p,[[300+k*85,311],[300+k*45,306],[300+k*61,374]],'#e6d6b6',6);}B(p,300,283,25,33,'#a95c59');E(p,300,336,65,35,'#513b4a',6);P(p,[[279,350],[323,350],[336,401],[313,420],[280,410]],'#d194a0',7);for(let i=0;i<5;i++)E(p,253+i*24,169,9,10,'#87b1a3',4);
}

/** Kuyang dari folklor Kalimantan; kepala melayang berambut panjang dengan sulur mistis abstrak, tanpa organ atau gore. */
export function fxKuyang(p,t,opsi={}){
for(let i=0;i<5;i++){const x=232+i*34;L(p,[[x,279],[x+Math.sin(i)*28,361],[x-20,437],[x+15,522-i*13]],i%2?'#8f839f':'#b1a5bd',16);}
rambut(p,300,184,103);muka(p,300,192,85,'#b8cabd',true);poni(p,300,182,87);P(p,[[205,154],[172,227],[193,385],[223,344],[252,256]],C.hair,8);P(p,[[395,154],[428,227],[407,385],[377,344],[348,256]],C.hair,8);for(let i=0;i<4;i++)D(p,190+i*72,465+(i%2)*34,8,'#a99abb');
}

/** Banaspati folklor Jawa berupa bola api mistis dengan wajah, bukan api biasa. */
export function fxBanaspati(p,t,opsi={}){
P(p,[[300,58],[348,158],[382,109],[394,231],[476,179],[449,293],[515,340],[477,433],[423,487],[300,530],[176,491],[100,412],[86,324],[146,289],[123,198],[210,253],[211,137],[264,173]],'#d4845c',10);P(p,[[303,139],[351,248],[387,208],[412,315],[451,346],[424,429],[371,479],[294,501],[207,470],[156,403],[153,333],[210,313],[232,227],[267,254]],'#efb56b',8);B(p,300,358,111,101,'#f4d48b');for(const k of [-1,1]){P(p,[[300+k*21,326],[300+k*80,294],[300+k*70,351],[300+k*30,354]],'#774957',6);}A(p,300,408,47,25,195,345,8,'#874e56');for(const k of [-1,1])D(p,300+k*190,192,13,'#df9c6d');
}

/** Boneka jelangkung dari cerita rakyat Indonesia, rangka bambu bersilang, kepala tempurung dan pakaian kain. */
export function fxJelangkung(p,t,opsi={}){
L(p,[[300,191],[300,522]],'#b18a58',36);L(p,[[97,260],[503,260]],'#b18a58',32);P(p,[[236,244],[364,244],[407,330],[354,322],[367,478],[230,478],[242,322],[193,330]],'#b5a4bd',9);for(let i=0;i<5;i++)S(p,[[264,255+i*9],[336,255+i*9]],5,'#dfc697');B(p,300,155,100,87,'#ad8056');A(p,300,152,86,68,195,344,7,'#805c47');for(const k of [-1,1])E(p,300+k*33,157,14,19,'#51434a',5);S(p,[[262,195],[338,195]],7,'#51434a');S(p,[[281,191],[282,200]],4,'#ddc69d');S(p,[[319,191],[319,200]],4,'#ddc69d');
}
