// POTONGAN: modul habitat berpanel, pintu dan antena; tanpa tanah.
import { THREE, scene, lam } from '../../kartun.js';
export const INFO={jenis:'potongan',nama:'modul_antariksa',versi:1};
export function modulAntariksa(x=0,z=0,opsi={}){
  const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
  const m=(id,c)=>lam('mrz_modul_'+id+'_'+c,()=>({color:c}));
  const shell=m('kulit',opsi.warna??'#e5e3d9'),rim=m('rangka','#7d8b9e'),blue=m('panel','#356595'),glass=m('kaca','#78a9c1'),accent=m('aksen','#d99953');
  const put=(geo,mat,a,b,c)=>{const o=new THREE.Mesh(geo,mat);o.position.set(a,b,c);o.castShadow=o.receiveShadow=true;g.add(o);return o;};
  const box=(w,h,d,mat,a,b,c)=>put(new THREE.BoxGeometry(w,h,d),mat,a,b,c);
  const hull=put(new THREE.CylinderGeometry(1.6,1.6,5.6,12),shell,0,1.75,-1.1);hull.rotation.z=Math.PI/2;
  for(const a of [-2.4,-1.4,0,1.4,2.4]){const r=put(new THREE.CylinderGeometry(1.65,1.65,.14,12),rim,a,1.75,-1.1);r.rotation.z=Math.PI/2;}
  box(1.3,1.95,.18,rim,0,1.25,.47);box(1.05,1.68,.12,shell,0,1.25,.62);box(.68,.12,.14,accent,0,.52,.71);
  for(const a of [-1.65,1.65]){box(1.05,.7,.16,rim,a,2.05,.5);box(.82,.48,.08,glass,a,2.05,.62);}
  for(const a of [-1.85,1.85]){box(.35,.22,2.5,rim,a,.12,-1.1);box(.28,.18,.28,rim,a,.28,-1.1);}
  if(opsi.panel!==false){for(const s of [-1,1]){box(2,.12,.22,rim,s*3.6,2.55,-1.1);box(2.4,.12,1.8,blue,s*5.25,2.55,-1.1);for(let k=-2;k<=2;k++)box(.06,.06,1.8,rim,s*5.25+k*.4,2.64,-1.1);for(const k of [-.6,0,.6])box(2.4,.06,.06,rim,s*5.25,2.64,-1.1+k);}}
  box(.12,1.05,.12,rim,1.25,3.82,-1.1);put(new THREE.SphereGeometry(.16,12,8),accent,1.25,4.38,-1.1);
  return {grup:g,subjek:{at:[x,0,z-1.1],tinggi:4.6,lebar:opsi.panel===false?5.7:13},jejak:[x-(opsi.panel===false?2.9:6.5),z-2.8,x+(opsi.panel===false?2.9:6.5),z+.8],pintu:{at:[x,0,z+.74],tinggi:2,lebar:1.3}};
}
