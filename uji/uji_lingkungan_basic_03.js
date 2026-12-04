// Uji preset lingkungan, kamera otomatis.
import {start,kameraOtomatis,humanCard,act,subjekManusia} from "../kartun.js";
import {pantaiBasic} from "../bahan/preset/pantai_basic.js";
import {lautBasic} from "../bahan/preset/laut_basic.js";
const kartu=humanCard(),SHOTS=[],CAPTIONS=[];
{const R=pantaiBasic(0,0),a=0,A=R.area.pasir,at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2],orang=subjekManusia(at),pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik.laut,jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"pantai basic",a+6]);}
{const R=lautBasic(300,0),a=6,A=R.area.pulau,at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2],orang=subjekManusia(at),pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik.laut,jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"laut basic",a+6]);}
start(12,SHOTS,CAPTIONS);
