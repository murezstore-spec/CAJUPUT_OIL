// Uji kabin, dua pemeran awak tanpa helm, dan landasan roket statis.
import { start,humanCard,act,kameraOtomatis,subjekManusia } from '../kartun.js';
import '../bahan/pemeran/astronot_pria.js';
import '../bahan/pemeran/astronot_wanita.js';
import { stasiunAntariksa } from '../bahan/preset/stasiun_antariksa.js';
import { landasanRoket } from '../bahan/preset/landasan_roket.js';
const S=stasiunAntariksa(0,0),L=landasanRoket(300,0),k=humanCard(),v=humanCard();
const A=subjekManusia([-1.1,0,1]),B=subjekManusia([1.1,0,1]);
const pose=(lt,T)=>{act(k,'astronot_pria','smile',lt,T,{at:[-1.1,1]});act(v,'astronot_wanita','smile',lt,T,{at:[1.1,1],flip:true});};
const SHOTS=[...kameraOtomatis({a:0,b:3,mood:'malam',pose,beats:[{subjek:S.subjek,jenis:'wide',gerakan:'diam'}]}),...kameraOtomatis({a:3,b:6,mood:'ruangan',pose,beats:[{subjek:[A,B],jenis:'full',gerakan:'diam'}]}),...kameraOtomatis({a:6,b:9,mood:'siang',pose:()=>{},beats:[{subjek:L.subjek,jenis:'wide',gerakan:'diam'}]}),...kameraOtomatis({a:9,b:12,mood:'siang',pose:()=>{},beats:[{subjek:L.titik.roket,jenis:'full',gerakan:'dorong'}]})];start(12,SHOTS,[[0,'Kabin stasiun'],[6,'Landasan roket',12]]);
