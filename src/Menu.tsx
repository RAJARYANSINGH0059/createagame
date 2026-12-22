import {useEffect,useState} from 'react';
import './menu.css';

const CARS=['Morningstar Hatch','Wayfarer Sedan','Fieldnote SUV'];
const TIMES:[number,string][]=[[9,'Morning'],[17.4,'Golden hour'],[21,'Night']];
const REPO='https://github.com/RAJARYANSINGH0059/createagame';

type Props={quality:number;setQuality:(n:number)=>void;live:()=>Promise<string>;rain:boolean;setRain:(r:boolean)=>void;car:number;setCar:(n:number)=>void;route:string;setRoute:(r:string)=>void;session:string;setSession:(s:string)=>void;time:number;setTime:(t:number)=>void;best:number;start:()=>void};
type Item={name:string;sub:string;run:()=>void};

export default function Menu(p:Props){
  const [sel,setSel]=useState(0),[info,setInfo]=useState('');
  const circuit=p.route==='circuit';
  const ti=TIMES.findIndex(t=>t[0]===p.time);
  const go=(route:string,session:string)=>{p.setRoute(route);p.setSession(session);p.start()};
  const best=p.best?`${(p.best/1000).toFixed(2)} s`:'No lap set yet';
  const main:Item[]=[
    {name:'Drive',sub:circuit?'Practice on the club circuit':'Free roam in the city',run:()=>go(p.route,'practice')},
    {name:'Time trial',sub:'3 laps, club circuit',run:()=>go('circuit','time')},
    {name:'Free roam',sub:'Fuel, cafe, garage, parking',run:()=>go('district','practice')}];
  const grid:Item[]=[
    {name:circuit?'Circuit':'City',sub:circuit?'OpenRoad Club':'District 01',run:()=>p.setRoute(circuit?'district':'circuit')},
    {name:'Car',sub:CARS[p.car],run:()=>p.setCar((p.car+1)%3)},
    {name:'Conditions',sub:`${TIMES[ti]?.[1]}`,run:()=>p.setTime(TIMES[(ti+1)%3][0])},
    {name:'Weather',sub:p.rain?'Rain':'Clear',run:()=>p.setRain(!p.rain)},
    {name:'Graphics',sub:['Low','Medium','High'][p.quality],run:()=>p.setQuality((p.quality+1)%3)},
    {name:'Live weather',sub:'From Open-Meteo',run:()=>{p.live().then(setInfo)}},
    {name:'Lap times',sub:best,run:()=>setInfo(`Best lap this visit: ${best}`)},
    {name:'Controls',sub:'Keyboard layout',run:()=>setInfo('W/S drive and brake, A/D steer, C camera, R reset, H help, E interact, Esc pause')},
    {name:'Credits',sub:'Original procedural content',run:()=>setInfo('Built with Three.js and React Three Fiber. Fictional cars and places.')}];
  const all=[...main,...grid];

  useEffect(()=>{
    const key=(e:KeyboardEvent)=>{
      const step=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;
      if(step){e.preventDefault();setSel(s=>(s+step+all.length)%all.length)}
      if(e.key==='Enter'){e.preventDefault();all[sel].run()}
    };
    window.addEventListener('keydown',key);
    return()=>window.removeEventListener('keydown',key);
  });

  const button=(it:Item,i:number)=><button key={i} className={sel===i?'on':''} onMouseEnter={()=>setSel(i)} onClick={it.run}><b>{it.name}</b><small>{it.sub}</small></button>;

  return <div className="lm">
    <div className="lm-brand">OPEN<em>ROAD</em></div>
    <nav>
      <div className="lm-main">{main.map(button)}</div>
      <div className="lm-grid">{grid.map((it,i)=>button(it,i+3))}</div>
      <div className="lm-links"><a href={REPO} target="_blank" rel="noreferrer">GitHub</a><a href={REPO+'/issues'} target="_blank" rel="noreferrer">Feedback</a></div>
      {info&&<p role="status">{info}</p>}
    </nav>
    <aside>
      <h2>{circuit?'OpenRoad Club Circuit':'District 01'}</h2>
      <dl><dt>Car</dt><dd>{CARS[p.car]}</dd><dt>Session</dt><dd>{circuit?(p.session==='time'?'Time trial':'Practice'):'Free roam'}</dd><dt>Time</dt><dd>{TIMES[ti]?.[1]}</dd><dt>Best lap</dt><dd>{best}</dd></dl>
    </aside>
    <footer><kbd>↑↓←→</kbd> Move <kbd>Enter</kbd> Select</footer>
  </div>;
}
