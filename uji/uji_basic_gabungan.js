// Smoke test lintas kategori. Bukan proses ilmiah yang dikunci dalam resource.
import {start,kameraOtomatis,humanCard,fxCard,act,subjekManusia} from "../kartun.js";
import {hutanBasic} from "../bahan/preset/hutan_basic.js";
import {dapurBasic} from "../bahan/preset/dapur_basic.js";
import {laboratoriumBasic} from "../bahan/preset/laboratorium_basic.js";
import {fxBurung} from "../bahan/efek/hewan_basic.js";
import {fxJagung} from "../bahan/efek/tanaman_basic.js";
import {fxPopcorn} from "../bahan/efek/makanan_basic.js";
import {fxVirus} from "../bahan/efek/mikroorganisme_basic.js";
import {fxMolekulAir} from "../bahan/efek/partikel_ilmiah_basic.js";
import "../bahan/pemeran/dokter.js";
const R=hutanBasic(0,0), D=dapurBasic(300,0), L=laboratoriumBasic(600,0);
const k=fxCard(), manusia=humanCard(), SHOTS=[], CAPTIONS=[];
function lokasi(a,R,mood,at,who,nama){const pose=(lt,T)=>act(manusia,who,"smile",lt,T,{at:[at[0],at[2]]});SHOTS.push(...kameraOtomatis({a,b:a+3,mood,pose,beats:[{subjek:R.subjek,jenis:"wide",gerakan:"dorong"}]}));CAPTIONS.push([a,nama,a+3]);}
function objek(a,fn,at,nama,mood="siang"){const s={at:[at[0],at[1]-1,at[2]],tinggi:2,lebar:2},pose=(lt,T)=>{k.draw(nama+"|"+Math.floor(lt*12),p=>fn(p,lt,{}));k.place(...at,{scale:2});};SHOTS.push(...kameraOtomatis({a,b:a+3,mood,pose,beats:[{subjek:s,jenis:"full",gerakan:"dorong"}]}));CAPTIONS.push([a,nama,a+3]);}
lokasi(0,R,"siang",[0,0,7],"bapak","Hutan");
objek(3,fxBurung,[0,1.3,7],"Burung");
lokasi(6,D,"ruangan",[300,0,0],"ibu","Dapur");
objek(9,fxJagung,[300,1,0],"Jagung","ruangan");
objek(12,fxPopcorn,[300,1,0],"Popcorn","ruangan");
lokasi(15,L,"ruangan",[600,0,0],"dokter","Laboratorium");
objek(18,fxVirus,[600,1,0],"Virus","ruangan");
objek(21,fxMolekulAir,[600,1,0],"Molekul air","ruangan");
start(24,SHOTS,CAPTIONS);
