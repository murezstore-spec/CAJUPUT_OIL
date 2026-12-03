// Uji 4 rumah baru, total 8 detik. Masing-masing berada 100 m terpisah.
import { start, humanCard, act } from "../kartun.js";
import { rumahModern } from "../bahan/lokasi/rumah_modern.js";
import { rumahDuaLantai } from "../bahan/lokasi/rumah_dua_lantai.js";
import { rumahKayu } from "../bahan/lokasi/rumah_kayu.js";
import { rumahMewah } from "../bahan/lokasi/rumah_mewah.js";
const DURATION = 8;
const R = [rumahModern(0,0),rumahDuaLantai(100,0),rumahKayu(200,0),rumahMewah(300,0,{dinding:"#ecd8bd",pohon:false})];
const tokoh=humanCard();
const SHOTS=R.map((r,i)=>({a:i*2,b:(i+1)*2,mood:["siang","siang","senja","malam"][i],cInf:0,
  keys:[[0,r.kamera.depan.pos,r.kamera.depan.lihat,43],[2,r.kamera.serong.pos,r.kamera.serong.lihat,43]],
  pose:(lt,T)=>{r.lampu(i===3);const [x,y,z]=r.teras;act(tokoh,"ibu","smile",lt,T,{at:[x,z],y});}
}));
start(DURATION,SHOTS,[[0,"Rumah modern"],[2,"Rumah dua lantai"],[4,"Rumah kayu"],[6,"Rumah mewah",8]]);
