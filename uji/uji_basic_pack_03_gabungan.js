// Smoke test lintas kategori: nelayan dan kapal, montir dan kendaraan.
import {start,kameraOtomatis,humanCard,fxCard,act,subjekManusia} from "../kartun.js";
import {tanah} from "../bahan/dasar/tanah.js";
import "../bahan/pemeran/nelayan.js";
import "../bahan/pemeran/montir.js";
import {fxKapalNelayan,fxExcavator} from "../bahan/efek/kendaraan_basic_03.js";
tanah(0,0,{bukit:false});const h=humanCard(),k=fxCard(),shots=[],caps=[];
const manusia=subjekManusia([-2,0,0]),objek={at:[1,0,0],tinggi:2.5,lebar:2.5};
for(const [i,who,fn] of [[0,"nelayan",fxKapalNelayan],[1,"montir",fxExcavator]]){const a=i*6,pose=(lt,T)=>{act(h,who,"smile",lt,T,{at:[-2,0],wave:.5});k.draw(who,p=>fn(p,lt,{}));k.place(1,1.25,0,{scale:2.5});};shots.push(...kameraOtomatis({a,b:a+6,mood:"siang",pose,beats:[{subjek:[manusia,objek],jenis:"full"},{subjek:objek,jenis:"full"}]}));caps.push([a,who,a+3],[a+3,i===0?"kapal nelayan":"ekskavator",a+6]);}
start(12,shots,caps);
