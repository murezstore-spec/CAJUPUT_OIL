// Smoke test empat kategori folklor.
import {start,kameraOtomatis,fxCard} from "../kartun.js";
import {tanah} from "../bahan/dasar/tanah.js";
import {fxPocong} from "../bahan/efek/hantu_indonesia_04.js";
import {fxVampir} from "../bahan/efek/hantu_barat_04.js";
import {fxNaga} from "../bahan/efek/mitologi_dunia_04.js";
import {fxNagaJawa} from "../bahan/efek/mitologi_nusantara_04.js";
tanah(0,0,{bukit:false});const k=fxCard(),shots=[],caps=[],subjek={at:[0,0,0],tinggi:2,lebar:2};
const f=[fxPocong,fxVampir,fxNaga,fxNagaJawa],nama=["pocong", "vampir", "naga", "naga_jawa"];
f.forEach((fn,i)=>{const a=i*3,pose=(lt,T)=>{k.draw("uji|"+i,p=>fn(p,lt,{}));k.place(0,1,0,{scale:2});};shots.push(...kameraOtomatis({a,b:a+3,mood:"malam",pose,beats:[{subjek,jenis:"full",gerakan:"dorong"}]}));caps.push([a,nama[i],a+3]);});start(12,shots,caps);
