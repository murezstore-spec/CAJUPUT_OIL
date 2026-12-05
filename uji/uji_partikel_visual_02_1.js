// Uji setiap objek dengan kamera otomatis, 2 detik per objek.
import {start,kameraOtomatis,fxCard} from "../kartun.js";
import {tanah} from "../bahan/dasar/tanah.js";
import {fxSerpihan,fxUap,fxSinarCahaya,fxGelombangSuara,fxPercikanListrik} from "../bahan/efek/partikel_visual_basic_02.js";
tanah(0,0,{bukit:false});const k=fxCard(),SHOTS=[],CAPTIONS=[],subjek={at:[0,0,0],tinggi:2,lebar:2};
const fungsi=[fxSerpihan,fxUap,fxSinarCahaya,fxGelombangSuara,fxPercikanListrik],nama=["serpihan", "uap", "sinar cahaya", "gelombang suara", "percikan listrik"];fungsi.forEach((fn,i)=>{const a=i*2,pose=(lt,T)=>{k.draw(i+"|"+Math.floor(lt*12),p=>fn(p,lt,{}));k.place(0,1,0,{scale:2});};SHOTS.push(...kameraOtomatis({a,b:a+2,mood:"siang",pose,beats:[{subjek,jenis:"full",gerakan:"dorong"}]}));CAPTIONS.push([a,nama[i],a+2]);});start(fungsi.length*2,SHOTS,CAPTIONS);
