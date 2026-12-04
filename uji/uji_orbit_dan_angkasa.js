// Uji dek orbit dan ruang hampa. Efek tanpa kaki atau tanah.
import { start,fxCard,kameraOtomatis } from '../kartun.js';
import { orbitBumi } from '../bahan/preset/orbit_bumi.js';
import { ruangAngkasaDalam } from '../bahan/preset/ruang_angkasa_dalam.js';
import { fxSatelit,fxPesawatAntariksa } from '../bahan/efek/transportasi_antariksa.js';
const O=orbitBumi(0,0),S=ruangAngkasaDalam(300,0),k=fxCard();
const pose=(x,fn)=>(lt,T)=>{k.draw(fn.name+'|'+Math.floor(lt*12),p=>fn(p,lt,{}));k.place(x,2.8,1,{scale:3,shadow:false});};
const A={at:[0,1.3,1],tinggi:3,lebar:3},B={at:[300,1.3,1],tinggi:3,lebar:3};
const SHOTS=[...kameraOtomatis({a:0,b:3,mood:'malam',pose:pose(0,fxSatelit),beats:[{subjek:O.subjek,jenis:'wide',gerakan:'diam'}]}),...kameraOtomatis({a:3,b:6,mood:'malam',pose:pose(0,fxSatelit),beats:[{subjek:O.titik.bumi,jenis:'full',gerakan:'dorong'}]}),...kameraOtomatis({a:6,b:9,mood:'malam',pose:pose(300,fxPesawatAntariksa),beats:[{subjek:B,jenis:'full',gerakan:'geser'}]}),...kameraOtomatis({a:9,b:12,mood:'malam',pose:pose(300,fxPesawatAntariksa),beats:[{subjek:S.titik.langitBintang,jenis:'wide',gerakan:'diam'}]})];start(12,SHOTS,[[0,'Orbit Bumi'],[6,'Ruang angkasa dalam',12]]);
