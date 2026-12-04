// UJI preset desa; kamera otomatis.
import {start,kameraOtomatis,humanCard,act,subjekManusia} from "../kartun.js";
import { perkampunganDesa } from "../bahan/preset/perkampungan_desa.js";
import { persawahanDesa } from "../bahan/preset/persawahan_desa.js";
const kartu=humanCard(), SHOTS=[], CAPTIONS=[];
{const R=perkampunganDesa(0,0), a=0, [x0,z0,x1,z1]=R.area.jalan, at=[(x0+x1)/2,0,(z0+z1)/2], orang=subjekManusia(at),pose=(lt,T)=>act(kartu,"petani","smile",lt,T,{at:[at[0],at[2]]});
 SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik.rumahKiri,jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"perkampungan desa"]);}
{const R=persawahanDesa(300,0), a=6, [x0,z0,x1,z1]=R.area.pematangTengah, at=[(x0+x1)/2,0,(z0+z1)/2], orang=subjekManusia(at),pose=(lt,T)=>act(kartu,"petani","smile",lt,T,{at:[at[0],at[2]]});
 SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik.sawahKiri,jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"persawahan desa"]);}
start(12,SHOTS,CAPTIONS);
