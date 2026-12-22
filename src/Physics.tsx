import {useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import {RigidBody,CuboidCollider,BallCollider,RapierRigidBody} from '@react-three/rapier';
import {BOXES} from './Extras';

export function World({positions}:{positions:React.RefObject<number[][]>}){
  const cars=useRef<(RapierRigidBody|null)[]>([]);
  useFrame(()=>positions.current!.forEach(([x,z],i)=>cars.current[i]?.setNextKinematicTranslation({x,y:1,z})));
  return <>
    <RigidBody type="fixed" colliders={false}>{BOXES.map(([x,z,w,d],i)=><CuboidCollider key={i} position={[x,1,z]} args={[w-1.4,2,d-1.4]}/>)}</RigidBody>
    {[0,1,2,3].map(i=><RigidBody key={i} ref={b=>{cars.current[i]=b}} type="kinematicPosition" colliders={false} position={[200+i*5,1,200]}><BallCollider args={[1.5]}/></RigidBody>)}
  </>;
}
