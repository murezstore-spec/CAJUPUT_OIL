import {start,kameraOtomatis,humanCard,fxCard,act} from "../kartun.js";
import {kamarMandiBasic} from "../bahan/preset/kamar_mandi_basic.js";
import {perpustakaanBasic} from "../bahan/preset/perpustakaan_basic.js";
const kartu=humanCard(),k=fxCard(),SHOTS=[],CAPTIONS=[];
{const R=kamarMandiBasic(0,0),a=0,A=R.area["depanWastafel"],at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2];const pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"ruangan",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"ruangan",pose,beats:[{subjek:R.titik["perabotMandi"],jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"kamar mandi basic",a+6]);}
{const R=perpustakaanBasic(300,0),a=6,A=R.area["lorong"],at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2];const pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"ruangan",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"ruangan",pose,beats:[{subjek:R.titik["rakKiri"],jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"perpustakaan basic",a+6]);}
start(12,SHOTS,CAPTIONS);
