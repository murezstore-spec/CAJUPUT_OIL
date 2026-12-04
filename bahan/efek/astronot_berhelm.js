// EFEK: ilustrasi astronot berhelm lengkap, mandiri. Bukan CAST yang dapat berjalan.
import { blob, ell, INK } from '../../kartun.js';
export const INFO={jenis:'efek',nama:'astronot_berhelm',versi:1};
const suit='#e7e6da',shade='#a9b7c3',navy='#465b78',orange='#d78d56';
const E=(p,x,y,a,b,c,w=7)=>blob(p,ell(x,y,a,b,48),c,Math.max(a,b),w);
const B=(p,pts,c,w=7)=>blob(p,pts,c,75,w);
function astronot(p,t,wanita){const y=3*Math.sin(t*1.8);const q=pts=>pts.map(([a,b])=>[a,b+y]);const e=(x,b,a,r,c,w)=>E(p,x,b+y,a,r,c,w);const b=(pts,c,w)=>B(p,q(pts),c,w);b([[212,215],[388,215],[412,378],[189,378]],shade);for(const x of [246,354]){b([[x-39,352],[x+35,352],[x+37,462],[x+22,504],[x-43,504],[x-48,469]],suit);e(x-8,494,51,24,navy,6);p.stroke(q([[x-28,436],[x+29,436]]),7,shade);}
  b([[207,241],[174,244],[146,301],[121,368],[148,392],[188,366],[222,299]],suit);e(135,380,29,28,navy,6);
  const w=11*Math.sin(t*2.2);b([[392,242],[428,252],[463,314+w],[481,292+w],[505,312+w],[484,363+w],[452,367+w],[406,310]],suit);e(489,302+w,28,26,navy,6);
  b([[218,239],[382,239],[390,355],[364,391],[236,391],[210,355]],suit);p.poly(q([[254,274],[346,274],[346,338],[254,338]]),navy,5);p.poly(q([[267,286],[333,286],[333,307],[267,307]]),'#8ebfc9',3);for(let i=0;i<3;i++)e(272+i*27,321,7,7,i===1?orange:'#a3d1c2',2);p.stroke(q([[224,359],[376,359]]),9,orange);
  e(300,232,101,26,shade,7);e(300,159,112,107,suit,9);e(300,161,91,79,navy,7);e(300,165,75,65,'#a9c5d3',4);
  const skin=wanita?'#d9a480':'#edc39d';e(300,169,50,49,skin,4);p.clip(ell(300,165+y,75,65,48),()=>{if(wanita){e(263,175,16,43,'#563b37',0);e(337,176,16,42,'#563b37',0);}b([[253,153],[258,130],[280,118],[317,118],[340,132],[347,150],[318,144],[289,136],[275,150]],wanita?'#563b37':'#41333a',3);});
  e(281,168,5,7,INK,0);e(318,168,5,7,INK,0);p.arc(300,183+y,17,10,20,160,4,INK);p.stroke(q([[239,141],[252,123],[275,110]]),7,'#eaf2e7');e(198,159,13,28,shade,6);e(402,159,13,28,shade,6);
}
export function fxAstronotPria(p,t,opsi={}){astronot(p,t,false);}
export function fxAstronotWanita(p,t,opsi={}){astronot(p,t,true);}
