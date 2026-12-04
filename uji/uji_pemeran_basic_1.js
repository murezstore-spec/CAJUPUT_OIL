import {start,kameraOtomatis,humanCard,act,subjekManusia} from "../kartun.js";
import {tanah} from "../bahan/dasar/tanah.js";
import "../bahan/pemeran/dokter.js";
import "../bahan/pemeran/polisi.js";
import "../bahan/pemeran/nenek.js";
import "../bahan/pemeran/kakek.js";
tanah(0,0,{bukit:false});const kartu=humanCard(),SHOTS=[],CAPTIONS=[],subjek=subjekManusia([0,0,0]);
const nama=["dokter", "polisi", "nenek", "kakek"];nama.forEach((who,i)=>{const a=i*3,pose=(lt,T)=>act(kartu,who,"smile",lt,T,{at:[0,0],wave:.5});SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek,jenis:"full",gerakan:"dorong"}]}));CAPTIONS.push([a,who,a+3]);});start(nama.length*3,SHOTS,CAPTIONS);
