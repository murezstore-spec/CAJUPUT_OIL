// Ilustrasi bayi terbungkus selimut; bukan aktor berjalan.
import {blob,ell,INK} from "../../kartun.js";
export const INFO={jenis:"efek",nama:"bayi_basic_03",versi:1};
export function fxBayi(p,t,o={}){
  blob(p,ell(300,352,145,192,64),"#a6bfcd",192,11);
  p.poly([[182,279],[278,407],[409,289],[438,398],[373,510],[300,540],[224,510],[167,398]],"#bfcfce",8);
  blob(p,ell(300,213,111,105,56),"#e8c29d",111,11);
  p.ell(191,222,16,25,"#e2b491",6);p.ell(409,222,16,25,"#e2b491",6);
  p.arc(265,223,18,8,10,170,6,INK);p.arc(335,223,18,8,10,170,6,INK);
  p.arc(300,253,16,10,20,160,6,INK);
  p.stroke([[285,131],[295,117],[311,124],[315,142]],9,"#7a594a");
  p.stroke([[186,337],[282,417],[412,324]],5,"#879da8");
  p.stroke([[211,420],[295,478],[387,421]],5,"#879da8");
}
