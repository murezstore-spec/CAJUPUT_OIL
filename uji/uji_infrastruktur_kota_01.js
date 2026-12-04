// Uji dua lingkungan infrastruktur; kamera otomatis, tanpa koordinat kamera.
import {start,kameraOtomatis,humanCard,act,subjekManusia} from "../kartun.js";
import { jalanUtilitasKota } from "../bahan/preset/jalan_utilitas_kota.js";
import { jembatanSungaiKota } from "../bahan/preset/jembatan_sungai_kota.js";
const kartu=humanCard(), SHOTS=[], CAPTIONS=[];
{ const R=jalanUtilitasKota(0,0), a=0, [x0,z0,x1,z1]=Object.values(R.area)[0], at=[(x0+x1)/2,0,(z0+z1)/2], orang=subjekManusia(at), pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
 SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik.tiang,jenis:"full",gerakan:"geser"}]})); CAPTIONS.push([a,"jalan utilitas kota"]); }
{ const R=jembatanSungaiKota(300,0), a=6, [x0,z0,x1,z1]=Object.values(R.area)[0], at=[(x0+x1)/2,0,(z0+z1)/2], orang=subjekManusia(at), pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
 SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"siang",pose,beats:[{subjek:R.titik.jembatan,jenis:"full",gerakan:"geser"}]})); CAPTIONS.push([a,"jembatan sungai kota"]); }
start(12,SHOTS,CAPTIONS);
