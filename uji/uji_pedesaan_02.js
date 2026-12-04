// UJI preset desa; kamera otomatis.
import {start,kameraOtomatis,humanCard,act,subjekManusia} from "../kartun.js";
import { perkebunanDesa } from "../bahan/preset/perkebunan_desa.js";
import { peternakanDesa } from "../bahan/preset/peternakan_desa.js";
const kartu=humanCard(), SHOTS=[], CAPTIONS=[];
{const R=perkebunanDesa(0,0), a=0, [x0,z0,x1,z1]=R.area.jalanKebun, at=[(x0+x1)/2,0,(z0+z1)/2], orang=subjekManusia(at),pose=(lt,T)=>act(kartu,"petani","smile",lt,T,{at:[at[0],at[2]]});
 SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik.kebunBuah,jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"perkebunan desa"]);}
{const R=peternakanDesa(300,0), a=6, [x0,z0,x1,z1]=R.area.halamanTernak, at=[(x0+x1)/2,0,(z0+z1)/2], orang=subjekManusia(at),pose=(lt,T)=>act(kartu,"petani","smile",lt,T,{at:[at[0],at[2]]});
 SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik.kandangKiri,jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"peternakan desa"]);}
start(12,SHOTS,CAPTIONS);
