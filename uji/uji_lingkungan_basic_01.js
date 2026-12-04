// Uji preset lingkungan, kamera otomatis.
import {start,kameraOtomatis,humanCard,act,subjekManusia} from "../kartun.js";
import {hutanBasic} from "../bahan/preset/hutan_basic.js";
import {pegununganBasic} from "../bahan/preset/pegunungan_basic.js";
const kartu=humanCard(),SHOTS=[],CAPTIONS=[];
{const R=hutanBasic(0,0),a=0,A=R.area.jalur,at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2],orang=subjekManusia(at),pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik.pohonUtama,jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"hutan basic",a+6]);}
{const R=pegununganBasic(300,0),a=6,A=R.area.lembah,at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2],orang=subjekManusia(at),pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik.puncak,jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"pegunungan basic",a+6]);}
start(12,SHOTS,CAPTIONS);
