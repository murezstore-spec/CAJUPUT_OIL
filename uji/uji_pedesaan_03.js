// UJI preset desa; kamera otomatis.
import {start,kameraOtomatis,humanCard,act,subjekManusia} from "../kartun.js";
import { jalanPedesaan } from "../bahan/preset/jalan_pedesaan.js";
import { desaPesisir } from "../bahan/preset/desa_pesisir.js";
const kartu=humanCard(), SHOTS=[], CAPTIONS=[];
{const R=jalanPedesaan(0,0), a=0, [x0,z0,x1,z1]=R.area.jalan, at=[(x0+x1)/2,0,(z0+z1)/2], orang=subjekManusia(at),pose=(lt,T)=>act(kartu,"petani","smile",lt,T,{at:[at[0],at[2]]});
 SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik.jalan,jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"jalan pedesaan"]);}
{const R=desaPesisir(300,0), a=6, [x0,z0,x1,z1]=R.area.pantai, at=[(x0+x1)/2,0,(z0+z1)/2], orang=subjekManusia(at),pose=(lt,T)=>act(kartu,"petani","smile",lt,T,{at:[at[0],at[2]]});
 SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik.rumahKiri,jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"desa pesisir"]);}
start(12,SHOTS,CAPTIONS);
