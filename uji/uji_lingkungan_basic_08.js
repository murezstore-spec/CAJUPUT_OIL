// Uji preset lingkungan, kamera otomatis.
import {start,kameraOtomatis,humanCard,act,subjekManusia} from "../kartun.js";
import {rumahSakitBasic} from "../bahan/preset/rumah_sakit_basic.js";
const kartu=humanCard(),SHOTS=[],CAPTIONS=[];
{const R=rumahSakitBasic(0,0),a=0,A=R.area.sisiRanjang,at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2],orang=subjekManusia(at),pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"ruangan",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"ruangan",pose,beats:[{subjek:R.titik.ranjang,jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"rumah sakit basic",a+6]);}
start(6,SHOTS,CAPTIONS);
