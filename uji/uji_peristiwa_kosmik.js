// Uji empat efek selama 3.5 detik per efek, tanpa posisi kamera manual.
import { start,fxCard,kameraOtomatis } from '../kartun.js';
import { fxTabrakanAsteroid,fxPenggabunganBlackHole,fxGelombangGravitasi,fxSupernova } from '../bahan/efek/peristiwa_kosmik.js';
const F=[fxTabrakanAsteroid,fxPenggabunganBlackHole,fxGelombangGravitasi,fxSupernova], nama=["Tabrakan asteroid", "Penggabungan black hole", "Gelombang gravitasi", "Supernova"];
const k=fxCard(),subjek={at:[0,.5,0],tinggi:2,lebar:2},D=14;
const SHOTS=F.flatMap((f,i)=>kameraOtomatis({a:i*3.5,b:(i+1)*3.5,mood:'malam',beats:[{subjek,jenis:'full',gerakan:'diam'}],pose:(lt,T)=>{k.draw(f.name+'|'+Math.floor(lt*12),p=>f(p,lt,{}));k.place(0,1.5,0,{scale:2,shadow:false});}}));
start(D,SHOTS,nama.map((s,i)=>[i*3.5,s,(i+1)*3.5]));
