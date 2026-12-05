// Uji efek mandiri dengan kamera otomatis.
import {start,kameraOtomatis,fxCard} from "../kartun.js";
import {tanah} from "../bahan/dasar/tanah.js";
import {fxKeretaRangkaian} from "../bahan/efek/kendaraan_basic_03.js";
import {fxExcavator} from "../bahan/efek/kendaraan_basic_03.js";
import {fxBulldozer} from "../bahan/efek/kendaraan_basic_03.js";
import {fxTrukSampah} from "../bahan/efek/kendaraan_basic_03.js";
tanah(0,0,{bukit:false});const k=fxCard(),shots=[],caps=[],subjek={at:[0,0,0],tinggi:2,lebar:2};
const fungsi=[fxKeretaRangkaian,fxExcavator,fxBulldozer,fxTrukSampah],nama=["kereta rangkaian", "excavator", "bulldozer", "truk sampah"];
fungsi.forEach((fn,i)=>{const a=i*3,pose=(lt,T)=>{k.draw("objek|"+i,p=>fn(p,lt,{}));k.place(0,1,0,{scale:2});};shots.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek,jenis:"full",gerakan:"dorong"}]}));caps.push([a,nama[i],a+3]);});
start(fungsi.length*3,shots,caps);
