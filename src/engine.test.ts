import { describe, expect, it } from 'vitest';
import { scenarios } from './data';
import { resolveSignal, validateScenarios } from './engine';

describe('scenario design data',()=>{
 it('has complete and consistent signals',()=>expect(validateScenarios(scenarios)).toEqual([]));
 it('has three distinct playable scenarios',()=>expect(new Set(scenarios.map(s=>s.id)).size).toBe(3));
 it('has enough correct decisions to finish a work session',()=>{for(const s of scenarios){let progress=0;for(const n of s.signals)progress=resolveSignal(n,n.action,0,progress).progress;expect(progress).toBe(100)}});
});
describe('decision system',()=>{
 const signal=scenarios[0].signals[0];
 it('batches correct messages without increasing debt',()=>{const r=resolveSignal(signal,'BATCH',10,20);expect(r.correct).toBe(true);expect(r.debt).toBe(7);expect(r.progress).toBe(42)});
 it('penalizes an unnecessary context switch',()=>{const r=resolveSignal(signal,'NOW',10,20);expect(r.correct).toBe(false);expect(r.debt).toBe(22);expect(r.progress).toBe(24)});
 it('clamps context debt to 0–100',()=>{expect(resolveSignal(signal,'BATCH',1,20).debt).toBe(0);expect(resolveSignal(signal,'NOW',95,20).debt).toBe(100)});
 it('clamps progress to 100',()=>expect(resolveSignal(signal,'BATCH',0,95).progress).toBe(100));
});
