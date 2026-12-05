// Smoke test kategori objek. Tidak mengunci proses cerita.
import {start,kameraOtomatis,fxCard} from "../kartun.js";
import {tanah} from "../bahan/dasar/tanah.js";
import {fxGajah} from "../bahan/efek/hewan_darat_basic_02.js";
import {fxHiu} from "../bahan/efek/hewan_laut_basic_02.js";
import {fxDna} from "../bahan/efek/anatomi_basic_02.js";
import {fxMangga} from "../bahan/efek/tanaman_basic_02.js";
import {fxMagnet} from "../bahan/efek/teknologi_basic_02.js";
import {fxSikatGigi} from "../bahan/efek/benda_umum_basic_02.js";
tanah(0,0,{bukit:false});const k=fxCard(),SHOTS=[],CAPTIONS=[],subjek={at:[0,0,0],tinggi:2,lebar:2};
const f=[fxGajah,fxHiu,fxDna,fxMangga,fxMagnet,fxSikatGigi],n=["gajah", "hiu", "dna", "mangga", "magnet", "sikat_gigi"];f.forEach((fn,i)=>{const a=i*2,pose=(lt,T)=>{k.draw(i+"|"+Math.floor(lt*12),p=>fn(p,lt,{}));k.place(0,1,0,{scale:2});};SHOTS.push(...kameraOtomatis({a,b:a+2,mood:"siang",pose,beats:[{subjek,jenis:"full",gerakan:"dorong"}]}));CAPTIONS.push([a,n[i],a+2]);});start(12,SHOTS,CAPTIONS);
