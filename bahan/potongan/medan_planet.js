// POTONGAN: batu dan bibir kawah dekoratif, tanpa alas dunia. Area aktivitas tetap bebas.
import { THREE, scene, lam } from '../../kartun.js';
export const INFO={jenis:'potongan',nama:'medan_planet',versi:1};
export function medanPlanet(x=0,z=0,opsi={}){
  const mars=opsi.jenis==='mars',g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
  const m=(id,c)=>lam('mrz_medan_'+id,()=>({color:c}));const rock=m(mars?'batu_mars':'batu_bulan',mars?'#8e4f3c':'#747784'),edge=m(mars?'bibir_mars':'bibir_bulan',mars?'#c67e59':'#b8b8bc'),dark=m(mars?'kawah_mars':'kawah_bulan',mars?'#92523c':'#777984');
  const put=(geo,mat,a,b,c)=>{const o=new THREE.Mesh(geo,mat);o.position.set(a,b,c);g.add(o);o.castShadow=o.receiveShadow=true;return o;};
  for(const [a,b,r] of [[-8,2,.6],[7,-4,.8],[-10,-5,1.2],[8,7,.45],[-7,8,.65],[10,-10,1.1],[-11,5,.8]]){const o=put(new THREE.DodecahedronGeometry(r,0),rock,a,r*.68,b);o.scale.set(1.35,.68,.94);o.rotation.y=a*.55;}
  for(const [a,b,r] of [[-7,-5,2.1],[9,3,1.7],[-10,8,1.4]]){const disk=put(new THREE.CylinderGeometry(r,r,.055,32),dark,a,.028,b);const rim=put(new THREE.TorusGeometry(r,.13,8,40),edge,a,.13,b);rim.rotation.x=-Math.PI/2;rim.scale.y=.82;disk.scale.z=.82;}
  return {grup:g,kawah:{at:[x-7,0,z-5],tinggi:.35,lebar:4.5},batu:{at:[x+7,0,z-4],tinggi:1.3,lebar:2.2}};
}
