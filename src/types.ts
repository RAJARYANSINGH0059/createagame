export const BIOMES = [
  'Celestial Archipelago','Forgotten Mechanical Forest','The Glass Desert','Resonance Caverns','Floating Ruined City','The Endless Library','Magnetic Wasteland','The Forgotten Ocean','Temporal Gardens','The Fractured Observatory','The Living Crystal Valley','The Silent Railway','Gravity Islands','The Inverted Cathedral','The Unwritten City'
] as const;
export type Biome = typeof BIOMES[number];
export type Vec3 = [number,number,number];
export type Difficulty = 1|2|3|4|5|6|7|8|9|10;
export type WorldSeed = string;
export interface WorldDescriptor { seed:string; chunkX:number; chunkZ:number; biome:Biome; difficulty:Difficulty; topology:'island'|'grove'|'arch'|'crystal'|'cavern'; landmarks:Array<{kind:string;x:number;z:number;scale:number}>; weather:'clear'|'dust'|'mist'|'embers'|'starlit'; sky:number; fingerprint:string; generationVersion:2; }
export type CaseFamily='resonance'|'gravity'|'light'|'time'|'deduction';
export interface FrontierCase { id:string; title:string; family:CaseFamily; description:string; targetTone:number; targetGravity:number; targetPrism:number; difficulty:Difficulty; fingerprint:string; solution:string[]; hints:[string,string,string]; reward:number; }
export interface ModelWeights { version:string; inputSize:number; hiddenSize:number; outputSize:number; w1:number[][]; b1:number[]; w2:number[][]; b2:number[]; }
