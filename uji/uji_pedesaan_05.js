// UJI preset desa; kamera otomatis.
import {start,kameraOtomatis,humanCard,act,subjekManusia} from "../kartun.js";
import { pasarDesa } from "../bahan/preset/pasar_desa.js";
const kartu=humanCard(), SHOTS=[], CAPTIONS=[];
{const R=pasarDesa(0,0), a=0, [x0,z0,x1,z1]=R.area.lorongPasar, at=[(x0+x1)/2,0,(z0+z1)/2], orang=subjekManusia(at),pose=(lt,T)=>act(kartu,"petani","smile",lt,T,{at:[at[0],at[2]]});
 SHOTS.push(...kameraOtomatis({a,b:a+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:a+3,b:a+9,mood:"siang",pose,beats:[{subjek:R.titik.warung,jenis:"full",gerakan:"geser"}]}));CAPTIONS.push([a,"pasar desa"]);}
start(9,SHOTS,CAPTIONS);
