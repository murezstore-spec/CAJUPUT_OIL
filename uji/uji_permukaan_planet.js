// Uji dua permukaan planet, ilustrasi astronot berhelm. Kamera otomatis, bukan koordinat kamera manual.
import { start,fxCard,kameraOtomatis } from '../kartun.js';
import { permukaanBulan } from '../bahan/preset/permukaan_bulan.js';
import { permukaanMars } from '../bahan/preset/permukaan_mars.js';
import { fxAstronotPria,fxAstronotWanita } from '../bahan/efek/astronot_berhelm.js';
import { fxRoverMars } from '../bahan/efek/transportasi_antariksa.js';
const L=permukaanBulan(0,0),M=permukaanMars(300,0),k=fxCard(),v=fxCard();
const pose=(x,fn,rover)=>(lt,T)=>{k.draw(fn.name+'|'+Math.floor(lt*12),p=>fn(p,lt,{}));k.place(x,1.2,2,{scale:2.4,shadow:false});if(rover){v.draw('rover',p=>fxRoverMars(p,0,{}));v.place(x+2,1.1,1,{scale:2.6,shadow:false});}};
const A={at:[0,0,2],tinggi:2.4,lebar:2.4},B={at:[300,0,2],tinggi:2.4,lebar:2.4},V={at:[302,0,1],tinggi:2.6,lebar:2.6};
const SHOTS=[...kameraOtomatis({a:0,b:3,mood:'malam',pose:pose(0,fxAstronotPria,false),beats:[{subjek:L.subjek,jenis:'wide',gerakan:'diam'}]}),...kameraOtomatis({a:3,b:6,mood:'malam',pose:pose(0,fxAstronotPria,false),beats:[{subjek:A,jenis:'full',gerakan:'dorong'}]}),...kameraOtomatis({a:6,b:9,mood:'senja',pose:pose(300,fxAstronotWanita,true),beats:[{subjek:M.subjek,jenis:'wide',gerakan:'diam'}]}),...kameraOtomatis({a:9,b:12,mood:'senja',pose:pose(300,fxAstronotWanita,true),beats:[{subjek:[B,V],jenis:'full',gerakan:'geser'}]})];start(12,SHOTS,[[0,'Permukaan Bulan'],[6,'Permukaan Mars',12]]);
