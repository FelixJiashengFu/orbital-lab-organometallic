import { cholesky, dot, forward, solve } from "./numeric.ts";

// Unitless, constructed landscape. Coordinates are abstract ligand descriptors.
// No condition, yield or acquisition is a recommendation about a real reaction.
export const GRID = 7;
export const BUDGET = 12;
export const START = [8, 12, 37, 40];
export const CANDIDATES = Array.from({length:GRID*GRID},(_,i)=>({
  id:i, name:String.fromCharCode(65 + Math.floor(i/GRID)) + String(i%GRID+1),
  x:(i%GRID)/(GRID-1), y:Math.floor(i/GRID)/(GRID-1),
}));
type Candidate = typeof CANDIDATES[number];
export function syntheticScore(id:number) {
  const {x,y} = CANDIDATES[id];
  const peak = (a:number,b:number,w:number) => Math.exp(-((x-a)**2+(y-b)**2)/w);
  return 9 + 61*peak(.32,.32,.085) + 83*peak(.80,.71,.038) + 6*x;
}
const kernel=(a:Candidate,b:Candidate) => 24**2*Math.exp(-((a.x-b.x)**2+(a.y-b.y)**2)/(2*.25**2));
const prior=30;
export type Observation = {id:number;value:number};
export function propose(samples:Observation[], beta:number) {
  if (!samples.length || new Set(samples.map(s=>s.id)).size!==samples.length) throw new RangeError("Unique observations required");
  const seen=samples.map(s=>CANDIDATES[s.id]);
  const factor=cholesky(seen.map((a,i)=>seen.map((b,j)=>kernel(a,b)+(i===j ? 1 : 0))));
  const weights=solve(factor,samples.map(s=>s.value-prior));
  const grid=CANDIDATES.map(c=>{
    const cov=seen.map(s=>kernel(s,c));
    const v=forward(factor,cov);
    const mu=prior+dot(cov,weights);
    const sigma=Math.sqrt(Math.max(0,kernel(c,c)-dot(v,v)));
    const known=samples.find(s=>s.id===c.id);
    return {...c,mu,sigma,ucb:mu+beta*sigma,observed:known?.value};
  });
  const next=grid.filter(c=>c.observed===undefined).sort((a,b)=>b.ucb-a.ucb)[0];
  const best=samples.reduce((a,b)=>a.value>=b.value?a:b);
  return {grid,next,best};
}
export const observe=(id:number)=>({id,value:syntheticScore(id)});
export function playPolicy(beta:number) {
  const observations=START.map(observe);
  while(observations.length<BUDGET) {
    const {next}=propose(observations,beta);
    observations.push(observe(next.id));
  }
  return observations;
}
