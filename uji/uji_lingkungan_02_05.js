import {start,kameraOtomatis,humanCard,fxCard,act} from "../kartun.js";
import {restoranBasic} from "../bahan/preset/restoran_basic.js";
import {supermarketBasic} from "../bahan/preset/supermarket_basic.js";
const kartu=humanCard(),k=fxCard(),SHOTS=[],CAPTIONS=[];
{const R=restoranBasic(0,0),a=0,A=R.area["lorong"],at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2];const pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"ruangan",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"ruangan",pose,beats:[{subjek:R.titik["mejaKiri"],jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"restoran basic",a+6]);}
{const R=supermarketBasic(300,0),a=6,A=R.area["lorongTengah"],at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2];const pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"ruangan",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"ruangan",pose,beats:[{subjek:R.titik["rakKiri"],jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"supermarket basic",a+6]);}
start(12,SHOTS,CAPTIONS);
