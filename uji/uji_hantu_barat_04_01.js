// Uji ilustrasi mandiri dengan kamera otomatis, bukan animasi cerita.
import {start,kameraOtomatis,fxCard} from "../kartun.js";
import {tanah} from "../bahan/dasar/tanah.js";
import {fxVampir,fxZombie,fxMumi,fxWerewolf} from "../bahan/efek/hantu_barat_04.js";
tanah(0,0,{bukit:false});const kartu=fxCard(),shots=[],caps=[],subjek={at:[0,0,0],tinggi:2,lebar:2};
const fungsi=[fxVampir,fxZombie,fxMumi,fxWerewolf],nama=["vampir", "zombie", "mumi", "werewolf"];
fungsi.forEach((fn,i)=>{const a=i*3;const pose=(lt,T)=>{kartu.draw("folklor|"+i,p=>fn(p,lt,{}));kartu.place(0,1,0,{scale:2});};shots.push(...kameraOtomatis({a,b:a+3,mood:"malam",pose,beats:[{subjek,jenis:"full",gerakan:"dorong"}]}));caps.push([a,nama[i],a+3]);});
start(fungsi.length*3,shots,caps);
