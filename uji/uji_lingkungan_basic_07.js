// Uji preset lingkungan, kamera otomatis.
import {start,kameraOtomatis,humanCard,act,subjekManusia} from "../kartun.js";
import {kantorBasic} from "../bahan/preset/kantor_basic.js";
import {laboratoriumBasic} from "../bahan/preset/laboratorium_basic.js";
const kartu=humanCard(),SHOTS=[],CAPTIONS=[];
{const R=kantorBasic(0,0),a=0,A=R.area.lorong,at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2],orang=subjekManusia(at),pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"ruangan",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"ruangan",pose,beats:[{subjek:R.titik.meja,jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"kantor basic",a+6]);}
{const R=laboratoriumBasic(300,0),a=6,A=R.area.lorong,at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2],orang=subjekManusia(at),pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"ruangan",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"ruangan",pose,beats:[{subjek:R.titik.alatLab,jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"laboratorium basic",a+6]);}
start(12,SHOTS,CAPTIONS);
