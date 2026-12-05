// Uji CAST dengan shot otomatis, pose dan berjalan.
import {start,kameraOtomatis,humanCard,act,subjekManusia} from "../kartun.js";
import {tanah} from "../bahan/dasar/tanah.js";
import "../bahan/pemeran/nelayan.js";
import "../bahan/pemeran/pedagang_wanita.js";
import "../bahan/pemeran/montir.js";
import "../bahan/pemeran/koki.js";
tanah(0,0,{bukit:false});const k=humanCard(),shots=[],caps=[];
const ids=["nelayan", "pedagang_wanita", "montir", "koki"],anak=new Set([]);
ids.forEach((who,i)=>{const a=i*3,subjek=subjekManusia([0,0,0],anak.has(who)?"anak":""),ke=subjekManusia([1.2,0,0],anak.has(who)?"anak":"");
 const pose=(lt,T)=>act(k,who,"smile",lt,T,{side:true,walk:{t0:0,t1:3,from:[0,0],to:[1.2,0]}});
 shots.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek,jenis:"full",gerakan:"ikuti",ke}]}));caps.push([a,who.replaceAll("_"," "),a+3]);});
start(ids.length*3,shots,caps);
