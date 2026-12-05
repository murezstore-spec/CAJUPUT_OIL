import {start,kameraOtomatis,humanCard,fxCard,act} from "../kartun.js";
import {rawaBasic} from "../bahan/preset/rawa_basic.js";
import {padangRumputBasic} from "../bahan/preset/padang_rumput_basic.js";
const kartu=humanCard(),k=fxCard(),SHOTS=[],CAPTIONS=[];
{const R=rawaBasic(0,0),a=0,A=R.area["tepian"],at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2];const pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik["rawa"],jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"rawa basic",a+6]);}
{const R=padangRumputBasic(300,0),a=6,A=R.area["lapang"],at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2];const pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik["rumput"],jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"padang rumput basic",a+6]);}
start(12,SHOTS,CAPTIONS);
