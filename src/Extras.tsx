import {useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import * as T from 'three';

// [x, z, halfWidth, halfDepth], padded by the car radius
const BOXES:number[][]=[
  ...[[-54,-40],[52,36],[-50,45],[56,-40],...[-82,82].flatMap(x=>[-28,0,28].map(z=>[x,z])),...[-22,22].flatMap(x=>[-82,82].map(z=>[x,z]))].map(([x,z])=>[x,z,7.7,7.2])];
export const hitsBuilding=(x:number,z:number)=>BOXES.some(([bx,bz,w,d])=>Math.abs(x-bx)<w&&Math.abs(z-bz)<d);

// Square loops around the outer roads, driving on the left
function lane(s:number,r:number,dir:number):[number,number,number]{
  const side=2*r,d=((s%(4*side))+4*side)%(4*side),i=Math.floor(d/side),t=d-i*side-r;
  const [x,z,yaw]=[[t,-r,Math.PI/2],[r,t,0],[-t,r,-Math.PI/2],[-r,-t,Math.PI]][i];
  return dir>0?[x,z,yaw]:[z,x,Math.PI/2-yaw];
}
const CARS=[{s:40,r:63,dir:1,c:'#c95c45'},{s:290,r:63,dir:1,c:'#d8b13c'},{s:120,r:57,dir:-1,c:'#4f7ea8'},{s:350,r:57,dir:-1,c:'#e8e6df'}];

export function Traffic({player,positions,active}:{player:React.RefObject<T.Group|null>;positions:React.RefObject<number[][]>;active:boolean}){
  const refs=useRef<(T.Group|null)[]>([]),dist=useRef(CARS.map(c=>c.s));
  useFrame((_,dt)=>{CARS.forEach((c,i)=>{
    const g=refs.current[i];if(!g)return;
    const [x,z,yaw]=lane(dist.current[i],c.r,c.dir),p=player.current?.position;
    const blocked=!!p&&Math.hypot(p.x-x,p.z-z)<9&&(p.x-x)*Math.sin(yaw)+(p.z-z)*Math.cos(yaw)>0;
    if(active&&!blocked)dist.current[i]+=Math.min(dt,.05)*8;
    g.position.set(x,0,z);g.rotation.y=yaw;positions.current![i]=[x,z];
  })});
  return <>{CARS.map((c,i)=><group key={i} ref={e=>{refs.current[i]=e}}>
    <mesh position={[0,.75,0]} castShadow><boxGeometry args={[1.9,.7,4]}/><meshStandardMaterial color={c.c}/></mesh>
    <mesh position={[0,1.35,-.2]}><boxGeometry args={[1.7,.6,2]}/><meshStandardMaterial color="#30444a"/></mesh>
    {[-1,1].flatMap(a=>[-1.3,1.3].map(b=><mesh key={a+':'+b} position={[a*.95,.38,b]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.38,.38,.3,12]}/><meshStandardMaterial color="#161818"/></mesh>))}
  </group>)}</>;
}

const DROPS=new Float32Array(3600).map((_,i)=>i%3===1?Math.random()*25:Math.random()*60-30);
export function Rain(){
  const ref=useRef<T.Points>(null);
  useFrame(({camera},dt)=>{const g=ref.current;if(!g)return;const a=g.geometry.attributes.position;
    for(let i=0;i<a.count;i++){const y=a.getY(i)-dt*22;a.setY(i,y<0?25:y)}
    a.needsUpdate=true;g.position.set(camera.position.x,0,camera.position.z)});
  return <points ref={ref} frustumCulled={false}><bufferGeometry><bufferAttribute attach="attributes-position" args={[DROPS,3]}/></bufferGeometry><pointsMaterial color="#b9cbe0" size={.12} transparent opacity={.7}/></points>;
}
