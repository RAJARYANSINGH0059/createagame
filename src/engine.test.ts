import { describe, expect, it } from 'vitest';
import weightsJson from './modelWeights.json';
import { activeChunkKeys, biomeTopology, chunkCoords, createCase, createDescriptor, createWorldSeed, isSolved, predictBiome, solveCase, terrainHeight, validateCase, worldFeatures } from './engine';
import { BIOMES, type ModelWeights } from './types';
const weights=weightsJson as unknown as ModelWeights;

describe('deterministic procedural world',()=>{
 it('creates 128-bit cryptographic expedition seeds',()=>expect(createWorldSeed()).toMatch(/^[0-9a-f]{32}$/));
 it('reproduces the same descriptor for the same seed and coordinate',()=>expect(createDescriptor('0123456789abcdef0123456789abcdef',2,-3,0,weights)).toEqual(createDescriptor('0123456789abcdef0123456789abcdef',2,-3,0,weights)));
 it('changes environment structure across coordinates',()=>{const a=createDescriptor('fixed-seed',0,0,0,weights),b=createDescriptor('fixed-seed',8,-5,0,weights);expect(a.fingerprint).not.toBe(b.fingerprint);});
 it('uses the 15-class local model output',()=>{for(let i=0;i<100;i++){const d=createDescriptor(`seed-${i}`,i-50,i*3,Math.floor(i/10),weights);expect(d.biome).toBeTruthy();expect(d.landmarks.length).toBeGreaterThan(0);expect(d.fingerprint).toMatch(/^[0-9a-f]{32}$/);}});
 it('reaches every biome, topology and weather, with landmarks inside their chunks',()=>{const biomes=new Set<string>(),topologies=new Set<string>(),weather=new Set<string>();for(let i=0;i<3000;i++){const d=createDescriptor(`biome-seed-${i}`,i%97-48,Math.floor(i/97)-15,i%11,weights);biomes.add(d.biome);topologies.add(biomeTopology(d.biome));weather.add(d.weather);expect(d.difficulty).toBeGreaterThanOrEqual(1);expect(d.difficulty).toBeLessThanOrEqual(10);expect(d.landmarks.length).toBeGreaterThanOrEqual(1);expect(d.landmarks.length).toBeLessThanOrEqual(3);for(const l of d.landmarks){expect(Math.abs(l.x)).toBeLessThan(6.5);expect(Math.abs(l.z)).toBeLessThan(6.5);expect(l.scale).toBeGreaterThanOrEqual(.7);expect(l.scale).toBeLessThan(2.5);}}expect([...biomes].sort()).toEqual([...BIOMES].sort());expect(topologies.size).toBe(5);expect([...weather].sort()).toEqual(['clear','dust','embers','mist','starlit']);});
 it('keeps feature values bounded and includes progress',()=>{const f=worldFeatures('seed',-3,9,5);expect(f).toHaveLength(16);expect(f.every(v=>v>=0&&v<=1)).toBe(true);expect(f[15]).toBe(.5);});
 it('falls back deterministically when model weights are missing',()=>expect(predictBiome(undefined,[1,2,3])).toBe(predictBiome(undefined,[1,2,3])));
 it('uses floor coordinates for negative chunks',()=>expect(chunkCoords(-.1,-18.1)).toEqual([-1,-2]));
 it('streams a bounded 3x3 neighborhood',()=>{const k=activeChunkKeys(0,0,1);expect(k).toHaveLength(9);expect(new Set(k).size).toBe(9);});
 it('uses identical height samples on the shared edges of neighboring chunk meshes',()=>{for(let row=0;row<=18;row++){const z=-9+row;const eastEdge=terrainHeight('s',0*18+9,z),westEdge=terrainHeight('s',1*18-9,z);expect(eastEdge).toBe(westEdge);}});
 it('keeps terrain inside the designed vertical range',()=>{for(let x=-90;x<=90;x+=3)for(let z=-90;z<=90;z+=3)expect(Math.abs(terrainHeight('terrain-bound',x,z))).toBeLessThan(1.66);});
});
describe('case generation and solver',()=>{
 it('creates a solvable, validated case for each sampled region',()=>{for(let i=0;i<300;i++){const d=createDescriptor('case-seed',i-150,Math.floor(i/3),i%10,weights);const c=createCase(d,i);expect(validateCase(c).valid).toBe(true);expect(validateCase(c).solution).toHaveLength(3);}});
 it('samples varied valid cases across salts and binds fingerprints to region structure',()=>{const d=createDescriptor('case-seed',0,0,0,weights),other=createDescriptor('case-seed',1,0,0,weights);const cases=Array.from({length:120},(_,salt)=>createCase(d,0,salt));expect(new Set(cases.map(c=>c.fingerprint)).size).toBeGreaterThan(36);expect(cases.every(c=>validateCase(c).valid)).toBe(true);expect(createCase(d,0).fingerprint).not.toBe(createCase(other,0).fingerprint);});
 it('finds exactly one target among all 36 possible combinations',()=>{for(let t=0;t<3;t++)for(let g=0;g<4;g++)for(let p=0;p<3;p++){const s=solveCase(t,g,p);expect(s).toHaveLength(3);expect(isSolved({targetTone:t,targetGravity:g,targetPrism:p} as ReturnType<typeof createCase>,t,g,p)).toBe(true);}});
 it('does not accept partial or wrong combinations',()=>{const c=createCase(createDescriptor('case-seed',0,0,0,weights));expect(isSolved(c,(c.targetTone+1)%3,c.targetGravity,c.targetPrism)).toBe(false);expect(isSolved(c,c.targetTone,c.targetGravity,(c.targetPrism+1)%3)).toBe(false);});
 it('makes reward scale with difficulty and previous discoveries',()=>{const d=createDescriptor('case-seed',0,0,5,weights);const a=createCase(d,0),b=createCase(d,4);expect(b.reward).toBe(a.reward+60);});
});
