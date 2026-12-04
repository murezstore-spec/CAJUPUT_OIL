// Uji setiap varian fenomena_angkasa; galeri singkat 11 detik, kamera otomatis.
import { start, fxCard, kameraOtomatis } from "../kartun.js";
import { fxBintang, fxAsteroid, fxKomet, fxMeteor, fxGalaksi, fxNebula, fxBlackHole, fxGerhanaMatahari, fxGerhanaBulan, fxMatahariTerbit, fxMatahariTerbenam } from "../bahan/efek/fenomena_angkasa.js";
const efek = [fxBintang, fxAsteroid, fxKomet, fxMeteor, fxGalaksi, fxNebula, fxBlackHole, fxGerhanaMatahari, fxGerhanaBulan, fxMatahariTerbit, fxMatahariTerbenam];
const label = ["bintang", "asteroid", "komet", "meteor", "galaksi", "nebula", "black hole", "gerhana matahari", "gerhana bulan", "matahari terbit", "matahari terbenam"];
const DURATION = 11;
const kartu = fxCard();
const subjek = { at:[0,0.5,0], tinggi:2, lebar:2 };
const SHOTS = efek.flatMap((fn,i)=>kameraOtomatis({
  a: i*DURATION/efek.length, b:(i+1)*DURATION/efek.length, mood:"malam",
  beats:[{subjek,jenis:"full",gerakan:"diam"}],
  pose:(lt,T)=>{kartu.draw(label[i]+"|"+Math.floor(lt*12),(p)=>fn(p,lt,{}));kartu.place(0,1.5,0,{scale:2,shadow:false});}
}));
start(DURATION,SHOTS,label.map((s,i)=>[i*DURATION/efek.length,s,(i+1)*DURATION/efek.length]));
