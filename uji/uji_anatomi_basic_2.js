// Uji objek mandiri, kamera otomatis, 2 detik per objek.
import {start,kameraOtomatis,fxCard} from "../kartun.js";
import {tanah} from "../bahan/dasar/tanah.js";
import {fxTelinga, fxGigi, fxTulang, fxOtot, fxSelDarahMerah, fxSelDarahPutih} from "../bahan/efek/anatomi_basic.js";
tanah(0,0,{bukit:false});const k=fxCard(),SHOTS=[],CAPTIONS=[],subjek={at:[0,0,0],tinggi:2,lebar:2};
const fungsi=[fxTelinga, fxGigi, fxTulang, fxOtot, fxSelDarahMerah, fxSelDarahPutih],nama=["telinga", "gigi", "tulang", "otot", "sel darah merah", "sel darah putih"];fungsi.forEach((fn,i)=>{const a=i*2,pose=(lt,T)=>{k.draw(i+"|"+Math.floor(lt*12),p=>fn(p,lt,{}));k.place(0,1,0,{scale:2});};SHOTS.push(...kameraOtomatis({a,b:a+2,mood:"siang",pose,beats:[{subjek,jenis:"full",gerakan:"dorong"}]}));CAPTIONS.push([a,nama[i],a+2]);});start(fungsi.length*2,SHOTS,CAPTIONS);
