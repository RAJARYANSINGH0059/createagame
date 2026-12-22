import type { Signal } from './types';
export type Result={correct:boolean;debt:number;progress:number;score:number;feedback:string};
export function resolveSignal(signal:Signal,action:'NOW'|'BATCH'|'MUTE',debt:number,progress:number):Result {
 const correct=signal.action===action;
 const nextDebt=Math.max(0,Math.min(100,debt+(correct?(action==='NOW'?5:action==='BATCH'?-3:-2):(action==='NOW'?12:action==='MUTE'?14:8))));
 const nextProgress=Math.min(100,progress+(correct?(action==='NOW'?18:22):4));
 return {correct,debt:nextDebt,progress:nextProgress,score:correct?100:Math.max(0,45-nextDebt),feedback:correct?signal.why:`${signal.why} ${action==='NOW'&&!signal.urgent?'That switch cost focus.':''}`.trim()};
}
export function validateScenarios(scenarios:{id:string;signals:Signal[]}[]):string[]{const errors:string[]=[];for(const s of scenarios){if(!s.signals.length)errors.push(`${s.id}: no signals`);for(const n of s.signals){if(!['NOW','BATCH','MUTE'].includes(n.action))errors.push(`${n.id}: invalid action`);if(n.urgent&&n.action!=='NOW')errors.push(`${n.id}: urgent signal not NOW`);if(!n.detail||!n.why)errors.push(`${n.id}: missing context`);}}return errors;}
