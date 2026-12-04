// Uji 4 efek transportasi; kartu diposisikan di area terbuka, tanpa kamera manual.
import {start,kameraOtomatis,fxCard} from "../kartun.js";
import {tanah} from "../bahan/dasar/tanah.js";
import {fxSepeda,fxKereta,fxAmbulans,fxLampuLaluLintas} from "../bahan/efek/transportasi_kota.js";
tanah(0,0);const k=fxCard(),subjek={at:[0,.1,0],tinggi:2.6,lebar:2.6}, SHOTS=[], CAPTIONS=[];
const efek=[[fxSepeda,"sepeda"],[fxKereta,"kereta"],[fxAmbulans,"ambulans"],[fxLampuLaluLintas,"lampu lalu lintas"]];
for(const [i,[fn,nama]] of efek.entries()){const pose=(lt,T)=>{k.draw(fn.name+"|"+Math.floor(lt*12),p=>fn(p,lt,{}));k.place(0,1.4,0,{scale:2.6,shadow:false});};SHOTS.push(...kameraOtomatis({a:i*3,b:i*3+3,mood:"siang",pose,beats:[{subjek,jenis:"full",gerakan:"diam"}]}));CAPTIONS.push([i*3,nama]);}
start(12,SHOTS,CAPTIONS);
