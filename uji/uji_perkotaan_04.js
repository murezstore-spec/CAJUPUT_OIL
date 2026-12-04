// Uji dua lingkungan kota, wide lalu full pemeran, kamera otomatis.
import {start,kameraOtomatis,humanCard,act,subjekManusia} from "../kartun.js";
import { kawasanIndustri } from "../bahan/preset/kawasan_industri.js";
import { stasiunKereta } from "../bahan/preset/stasiun_kereta.js";
const A=kawasanIndustri(0,0), B=stasiunKereta(300,0), kartu=humanCard();
const SHOTS=[], CAPTIONS=[];
for(const [i,R,nama] of [[0,A,"kawasan industri"],[1,B,"stasiun kereta"]]){
 const [x0,z0,x1,z1]=Object.values(R.area)[0], at=[(x0+x1)/2,0,(z0+z1)/2], orang=subjekManusia(at), pose=(lt,T)=>act(kartu,"bapak","smile",lt,T,{at:[at[0],at[2]],wave:.5});
 SHOTS.push(...kameraOtomatis({a:i*6,b:i*6+3,mood:"siang",pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}),...kameraOtomatis({a:i*6+3,b:i*6+6,mood:"siang",pose,beats:[{subjek:orang,jenis:"full",gerakan:"geser"}]}));
 CAPTIONS.push([i*6,nama]);
}
start(12,SHOTS,CAPTIONS);
