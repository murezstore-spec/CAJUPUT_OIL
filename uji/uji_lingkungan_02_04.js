import {start,kameraOtomatis,humanCard,fxCard,act} from "../kartun.js";
import {pabrikInteriorBasic} from "../bahan/preset/pabrik_interior_basic.js";
import {bengkelBasic} from "../bahan/preset/bengkel_basic.js";
const kartu=humanCard(),k=fxCard(),SHOTS=[],CAPTIONS=[];
{const R=pabrikInteriorBasic(0,0),a=0,A=R.area["lorong"],at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2];const pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"ruangan",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"ruangan",pose,beats:[{subjek:R.titik["mesinKiri"],jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"pabrik interior basic",a+6]);}
{const R=bengkelBasic(300,0),a=6,A=R.area["lorong"],at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2];const pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"ruangan",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"ruangan",pose,beats:[{subjek:R.titik["meja"],jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"bengkel basic",a+6]);}
start(12,SHOTS,CAPTIONS);
