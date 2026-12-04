// Uji preset lingkungan, kamera otomatis.
import {start,kameraOtomatis,humanCard,act,subjekManusia} from "../kartun.js";
import {sungaiBasic} from "../bahan/preset/sungai_basic.js";
import {danauBasic} from "../bahan/preset/danau_basic.js";
const kartu=humanCard(),SHOTS=[],CAPTIONS=[];
{const R=sungaiBasic(0,0),a=0,A=R.area.tepiDepan,at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2],orang=subjekManusia(at),pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik.sungai,jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"sungai basic",a+6]);}
{const R=danauBasic(300,0),a=6,A=R.area.tepiDanau,at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2],orang=subjekManusia(at),pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik.danau,jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"danau basic",a+6]);}
start(12,SHOTS,CAPTIONS);
