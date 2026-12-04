// POTONGAN: bintang deterministik dan globe Bumi bergaya low-poly, tanpa aset luar.
import { THREE, scene, lam } from '../../kartun.js';
export const INFO={jenis:'potongan',nama:'latar_angkasa',versi:1};
export function latarAngkasa(ox=0,oz=0,opsi={}){
  const g=new THREE.Group();g.position.set(ox,0,oz);scene.add(g);
  const mat=(id,color)=>lam('mrz_angkasa_'+id,()=>({color,fog:false}));
  const mStar=mat('bintang','#f4e6bf'),mBlue=mat('laut','#4b91ca'),mLand=mat('benua','#7cb477'),mIce=mat('es','#e9ece1');
  const put=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o;};
  const rnd=i=>{const a=Math.sin(i*127.1+311.7)*43758.5453;return a-Math.floor(a);};
  if(opsi.bintang!==false)for(let i=0;i<54;i++){
    const x=(rnd(i+4)-.5)*45,y=2+rnd(i+79)*23,z=-18-rnd(i+181)*8;
    const r=.055+rnd(i+231)*.09;put(new THREE.IcosahedronGeometry(r,0),mStar,x,y,z);
  }
  let bumi=null;
  if(opsi.bumi){
    const cx=opsi.xBumi??-3.8,cy=opsi.yBumi??4.8,cz=opsi.zBumi??-12,r=opsi.radius??3.7;
    const G=new THREE.Group();G.position.set(cx,cy,cz);g.add(G);
    const mesh=(geo,m)=>{const o=new THREE.Mesh(geo,m);G.add(o);return o;};
    mesh(new THREE.SphereGeometry(r,40,28),mBlue);
    // Kontur benua ilustratif, bukan peta ukur. Grid sferis dibungkus pada permukaan globe.
    const polys=[ [[-62,38],[-40,58],[-8,42],[-12,15],[-35,5],[-50,18]], [[-35,4],[-8,-4],[-17,-42],[-35,-58],[-48,-14]], [[15,38],[38,55],[66,43],[80,19],[50,8],[32,22],[10,16]], [[20,14],[47,8],[51,-22],[31,-43],[12,-14]], [[57,-32],[77,-24],[85,-43],[64,-52]] ];
    const inside=(x,y,p)=>{let v=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)v=!v;}return v;};
    const xyz=(lo,la,R)=>{const a=lo*Math.PI/180,b=la*Math.PI/180;return [R*Math.cos(b)*Math.sin(a),R*Math.sin(b),R*Math.cos(b)*Math.cos(a)];};
    const verts=[],ice=[];const step=5;
    for(let lo=-180;lo<180;lo+=step)for(let la=-90;la<90;la+=step){
      const pole=Math.abs(la+step/2)>72,land=polys.some(p=>inside(lo+step/2,la+step/2,p));if(!pole&&!land)continue;
      const v=pole?ice:verts;const a=xyz(lo,la,r+.045),b=xyz(lo+step,la,r+.045),c=xyz(lo+step,la+step,r+.045),d=xyz(lo,la+step,r+.045);v.push(...a,...b,...c,...a,...c,...d);
    }
    for(const [v,m] of [[verts,mLand],[ice,mIce]]){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.computeVertexNormals();mesh(geo,m);}
    bumi={at:[ox+cx,cy-r,oz+cz],tinggi:2*r,lebar:2*r};
  }
  return {grup:g,bumi};
}
