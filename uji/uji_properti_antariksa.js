// Uji galeri sembilan efek mandiri. Kunci gambar mengikuti waktu.
import { start,fxCard,kameraOtomatis } from '../kartun.js';
import { fxRoket,fxRoketMeluncur,fxKapsulAntariksa,fxSatelit,fxRoverMars,fxPesawatAntariksa,fxTeleskopAntariksa } from '../bahan/efek/transportasi_antariksa.js';
import { fxAstronotPria,fxAstronotWanita } from '../bahan/efek/astronot_berhelm.js';
const F=[fxRoket,fxRoketMeluncur,fxKapsulAntariksa,fxSatelit,fxRoverMars,fxPesawatAntariksa,fxTeleskopAntariksa,fxAstronotPria,fxAstronotWanita],names=['Roket','Roket meluncur','Kapsul','Satelit','Rover Mars','Pesawat antariksa','Teleskop','Astronot pria','Astronot wanita'];
const k=fxCard(),subjek={at:[0,.5,0],tinggi:2,lebar:2},D=12;
const SHOTS=F.flatMap((f,i)=>kameraOtomatis({a:i*D/F.length,b:(i+1)*D/F.length,mood:'malam',beats:[{subjek,jenis:'full',gerakan:'diam'}],pose:(lt,T)=>{k.draw(f.name+'|'+Math.floor(lt*12),p=>f(p,lt,{}));k.place(0,1.5,0,{scale:2,shadow:false});}}));start(D,SHOTS,names.map((s,i)=>[i*D/F.length,s,(i+1)*D/F.length]));
