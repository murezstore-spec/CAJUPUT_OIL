// POTONGAN: roket berdiri di landasan, model generik non-merek. Bukan kendaraan bergerak.
import { THREE, scene, lam } from '../../kartun.js';
export const INFO={jenis:'potongan',nama:'roket_statis',versi:1};
export function roketStatis(x=0,z=0,opsi={}){
  const s=Math.max(.5,Math.min(1.5,opsi.skala??1)),g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);scene.add(g);
  const m=(id,c)=>lam('mrz_roket_'+id+'_'+c,()=>({color:c}));const body=m('badan',opsi.warna??'#eae6db'),accent=m('aksen','#d7684b'),metal=m('logam','#7c8794'),dark=m('gelap','#384656');
  const put=(geo,mat,a,b,c)=>{const o=new THREE.Mesh(geo,mat);o.position.set(a,b,c);o.castShadow=o.receiveShadow=true;g.add(o);return o;};
  put(new THREE.CylinderGeometry(.94,1.02,7.4,24),body,0,4.7,0);
  put(new THREE.ConeGeometry(.95,2.3,24),accent,0,9.55,0);
  for(const y of [2.1,7.2])put(new THREE.CylinderGeometry(1.035,1.035,.27,24),accent,0,y,0);
  put(new THREE.CylinderGeometry(.66,.93,.85,20),metal,0,.575,0);put(new THREE.CylinderGeometry(.49,.58,.14,20),dark,0,.13,0);
  for(let i=0;i<4;i++){const a=i*Math.PI/2;const fin=new THREE.Mesh(new THREE.BoxGeometry(.17,1.8,.85),accent);fin.position.set(Math.sin(a)*1.1,1.05,Math.cos(a)*1.1);fin.rotation.y=a;fin.rotation.x=.22;g.add(fin);}
  put(new THREE.SphereGeometry(.32,16,12),metal,0,7.85,.85);put(new THREE.SphereGeometry(.24,16,12),dark,0,7.88,1.03);
  return {grup:g,subjek:{at:[x,0,z],tinggi:10.7*s,lebar:3.1*s},jejak:[x-1.6*s,z-1.6*s,x+1.6*s,z+1.6*s]};
}
