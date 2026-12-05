// Uji efek mandiri dengan kamera otomatis.
import {start,kameraOtomatis,fxCard} from "../kartun.js";
import {tanah} from "../bahan/dasar/tanah.js";
import {fxBecak} from "../bahan/efek/kendaraan_basic_03.js";
import {fxBajaj} from "../bahan/efek/kendaraan_basic_03.js";
import {fxMobilPolisi} from "../bahan/efek/kendaraan_basic_03.js";
import {fxMobilPemadam} from "../bahan/efek/kendaraan_basic_03.js";
tanah(0,0,{bukit:false});const k=fxCard(),shots=[],caps=[],subjek={at:[0,0,0],tinggi:2,lebar:2};
const fungsi=[fxBecak,fxBajaj,fxMobilPolisi,fxMobilPemadam],nama=["becak", "bajaj", "mobil polisi", "mobil pemadam"];
fungsi.forEach((fn,i)=>{const a=i*3,pose=(lt,T)=>{k.draw("objek|"+i,p=>fn(p,lt,{}));k.place(0,1,0,{scale:2});};shots.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek,jenis:"full",gerakan:"dorong"}]}));caps.push([a,nama[i],a+3]);});
start(fungsi.length*3,shots,caps);
