// Uji empat efek selama 3.5 detik per efek, tanpa posisi kamera manual.
import { start,fxCard,kameraOtomatis } from '../kartun.js';
import { fxRotasiBumi,fxRevolusiBumi,fxSiklusFaseBulan,fxOrbitSatelit } from '../bahan/efek/proses_orbit.js';
const F=[fxRotasiBumi,fxRevolusiBumi,fxSiklusFaseBulan,fxOrbitSatelit], nama=["Rotasi Bumi", "Revolusi Bumi", "Siklus fase Bulan", "Orbit satelit"];
const k=fxCard(),subjek={at:[0,.5,0],tinggi:2,lebar:2},D=14;
const SHOTS=F.flatMap((f,i)=>kameraOtomatis({a:i*3.5,b:(i+1)*3.5,mood:'malam',beats:[{subjek,jenis:'full',gerakan:'diam'}],pose:(lt,T)=>{k.draw(f.name+'|'+Math.floor(lt*12),p=>f(p,lt,{}));k.place(0,1.5,0,{scale:2,shadow:false});}}));
start(D,SHOTS,nama.map((s,i)=>[i*3.5,s,(i+1)*3.5]));
