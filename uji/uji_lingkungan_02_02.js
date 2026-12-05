import {start,kameraOtomatis,humanCard,fxCard,act} from "../kartun.js";
import {airTerjunBasic} from "../bahan/preset/air_terjun_basic.js";
import {kutubBasic} from "../bahan/preset/kutub_basic.js";
const kartu=humanCard(),k=fxCard(),SHOTS=[],CAPTIONS=[];
{const R=airTerjunBasic(0,0),a=0,A=R.area["tepian"],at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2];const pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik["airTerjun"],jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"air terjun basic",a+6]);}
{const R=kutubBasic(300,0),a=6,A=R.area["dataran"],at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2];const pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik["es"],jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"kutub basic",a+6]);}
start(12,SHOTS,CAPTIONS);
