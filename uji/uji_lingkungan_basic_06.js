// Uji preset lingkungan, kamera otomatis.
import {start,kameraOtomatis,humanCard,act,subjekManusia} from "../kartun.js";
import {ruangTamuBasic} from "../bahan/preset/ruang_tamu_basic.js";
import {kelasBasic} from "../bahan/preset/kelas_basic.js";
const kartu=humanCard(),SHOTS=[],CAPTIONS=[];
{const R=ruangTamuBasic(0,0),a=0,A=R.area.tengah,at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2],orang=subjekManusia(at),pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"ruangan",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"ruangan",pose,beats:[{subjek:R.titik.sofa,jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"ruang tamu basic",a+6]);}
{const R=kelasBasic(300,0),a=6,A=R.area.depanKelas,at=[(A[0]+A[2])/2,0,(A[1]+A[3])/2],orang=subjekManusia(at),pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]]});
SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"ruangan",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+6,mood:"ruangan",pose,beats:[{subjek:R.titik.papan,jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"kelas basic",a+6]);}
start(12,SHOTS,CAPTIONS);
