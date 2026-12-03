// Uji opsional tiga gedung; 8 detik, tanpa caption. Core engine tidak diubah.
import { start, humanCard, act } from "../kartun.js";
import { gedungKantor } from "../bahan/lokasi/gedung_kantor.js";
import { gedungSekolah } from "../bahan/lokasi/gedung_sekolah.js";
import { gedungApartemen } from "../bahan/lokasi/gedung_apartemen.js";
const R=[gedungKantor(0,0),gedungSekolah(100,0),gedungApartemen(200,0,{lampu:true})];
const tokoh=humanCard(), batas=[0,2.7,5.4,8];
const SHOTS=R.map((r,i)=>({a:batas[i],b:batas[i+1],mood:["siang","siang","senja"][i],cInf:0,
  keys:[[0,r.kamera.depan.pos,r.kamera.depan.lihat,43],[batas[i+1]-batas[i],r.kamera.serong.pos,r.kamera.serong.lihat,43]],
  pose:(lt,T)=>{r.lampu(i===2);const [x,y,z]=r.teras;act(tokoh,"guru","smile",lt,T,{at:[x,z],y});}
}));
start(8,SHOTS,[]);
