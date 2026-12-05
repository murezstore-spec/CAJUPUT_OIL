// Uji ilustrasi mandiri dengan kamera otomatis, bukan animasi cerita.
import {start,kameraOtomatis,fxCard} from "../kartun.js";
import {tanah} from "../bahan/dasar/tanah.js";
import {fxBanaspati,fxJelangkung} from "../bahan/efek/hantu_indonesia_04.js";
tanah(0,0,{bukit:false});const kartu=fxCard(),shots=[],caps=[],subjek={at:[0,0,0],tinggi:2,lebar:2};
const fungsi=[fxBanaspati,fxJelangkung],nama=["banaspati", "jelangkung"];
fungsi.forEach((fn,i)=>{const a=i*4;const pose=(lt,T)=>{kartu.draw("folklor|"+i,p=>fn(p,lt,{}));kartu.place(0,1,0,{scale:2});};shots.push(...kameraOtomatis({a,b:a+4,mood:"malam",pose,beats:[{subjek,jenis:"full",gerakan:"dorong"}]}));caps.push([a,nama[i],a+4]);});
start(fungsi.length*4,shots,caps);
