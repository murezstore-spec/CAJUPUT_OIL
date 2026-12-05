import {start,kameraOtomatis,humanCard,fxCard,act} from "../kartun.js";
import {bawahLautBasic} from "../bahan/preset/bawah_laut_basic.js";
import {gunungBerapiBasic} from "../bahan/preset/gunung_berapi_basic.js";
const kartu=humanCard(),k=fxCard(),SHOTS=[],CAPTIONS=[];
{const R=bawahLautBasic(0,0),a=0,A=R.area["ruangEfek"],at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2];const pose=()=>{};
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik["karang"],jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"bawah laut basic",a+6]);}
{const R=gunungBerapiBasic(300,0),a=6,A=R.area["observasi"],at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2];const pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik["gunung"],jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"gunung berapi basic",a+6]);}
start(12,SHOTS,CAPTIONS);
