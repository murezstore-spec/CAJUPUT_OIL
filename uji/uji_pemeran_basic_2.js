import {start,kameraOtomatis,humanCard,act,subjekManusia} from "../kartun.js";
import {tanah} from "../bahan/dasar/tanah.js";
import "../bahan/pemeran/pekerja.js";
import "../bahan/pemeran/pedagang.js";
import "../bahan/pemeran/petani_wanita.js";
tanah(0,0,{bukit:false});const kartu=humanCard(),SHOTS=[],CAPTIONS=[],subjek=subjekManusia([0,0,0]);
const nama=["pekerja", "pedagang", "petani_wanita"];nama.forEach((who,i)=>{const a=i*3,pose=(lt,T)=>act(kartu,who,"smile",lt,T,{at:[0,0],wave:.5});SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek,jenis:"full",gerakan:"dorong"}]}));CAPTIONS.push([a,who,a+3]);});start(nama.length*3,SHOTS,CAPTIONS);
