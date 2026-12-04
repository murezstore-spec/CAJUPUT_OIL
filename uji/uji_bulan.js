// Uji setiap varian bulan; galeri singkat 10 detik, kamera otomatis.
import { start, fxCard, kameraOtomatis } from "../kartun.js";
import { fxBulanBaru, fxBulanSabit, fxBulanSeparuh, fxBulanCembung, fxBulanPurnama } from "../bahan/efek/bulan.js";
const efek = [fxBulanBaru, fxBulanSabit, fxBulanSeparuh, fxBulanCembung, fxBulanPurnama];
const label = ["bulan baru", "bulan sabit", "bulan separuh", "bulan cembung", "bulan purnama"];
const DURATION = 10;
const kartu = fxCard();
const subjek = { at:[0,0.5,0], tinggi:2, lebar:2 };
const SHOTS = efek.flatMap((fn,i)=>kameraOtomatis({
  a: i*DURATION/efek.length, b:(i+1)*DURATION/efek.length, mood:"malam",
  beats:[{subjek,jenis:"full",gerakan:"diam"}],
  pose:(lt,T)=>{kartu.draw(label[i]+"|"+Math.floor(lt*12),(p)=>fn(p,lt,{}));kartu.place(0,1.5,0,{scale:2,shadow:false});}
}));
start(DURATION,SHOTS,label.map((s,i)=>[i*DURATION/efek.length,s,(i+1)*DURATION/efek.length]));
