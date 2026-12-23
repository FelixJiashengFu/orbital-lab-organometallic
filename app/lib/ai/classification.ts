import { CO_SYMMETRY } from "../../data/experiments.ts";
import { REACTIONS } from "../../data/reactions.ts";
import { formatSubscriptNumber } from "../chemistry.ts";
import { fieldModel } from "../models.ts";
import { mean } from "./numeric.ts";

type SpinPoint = { d:number; ratio:number; low:boolean };
export type SpinFeature = "d" | "ratio";
function spinGrid(ratios:number[]): SpinPoint[] {
  return [4,5,6,7].flatMap(d=>ratios.map(ratio=>({d,ratio,low:ratio>1})));
}
function vote(points: SpinPoint[]) {
  return mean(points.map(p=>Number(p.low)));
}
function impurity(points: SpinPoint[]) {
  const f=vote(points);
  return 2*f*(1-f);
}

export function spinTree(feature:SpinFeature,weakOnly:boolean) {
  const train=spinGrid([.58,.72,.87,.96,1.04,1.13,1.28,1.42]).filter(p=>!weakOnly || p.ratio<1);
  const test=spinGrid([.61,.79,.9,.98,1.02,1.1,1.21,1.39]);
  const values=[...new Set(train.map(p=>p[feature]))].sort((a,b)=>a-b);
  let threshold:number|null=null;
  let left=train,right=train;
  let score=impurity(train);
  for(let i=1;i<values.length;i++) {
    const mid=(values[i-1]+values[i])/2;
    const a=train.filter(p=>p[feature]<mid), b=train.filter(p=>p[feature]>=mid);
    const after=(a.length*impurity(a)+b.length*impurity(b))/train.length;
    if(after<score-1e-12) { threshold=mid; score=after; left=a;right=b; }
  }
  // A tied leaf abstains. Report both coverage and correct predictions out of all test rows.
  function predict(d:number,ratio:number) {
    const value=feature==="ratio"?ratio:d;
    const leaf=threshold===null?train:value<threshold?left:right;
    const fraction=vote(leaf);
    const predicted=fraction===.5?null:fraction>.5;
    const actual=ratio===1?null:ratio>1;
    const unpaired=actual===null?null:fieldModel(d,"oct",actual).unpaired;
    return {fraction,predicted,actual,unpaired,size:leaf.length,formula:"d"+formatSubscriptNumber(d),
      outside:ratio<Math.min(...train.map(p=>p.ratio)) || ratio>Math.max(...train.map(p=>p.ratio))};
  }
  const results=test.map(p=>predict(p.d,p.ratio));
  return {threshold, train, results, predict, score, correct:results.filter(r=>r.predicted===r.actual).length,
    skipped:results.filter(r=>r.predicted===null).length};
}

export const SPECTRA = CO_SYMMETRY.map(entry=>({
  ...entry,
  features:[entry.modes.filter(m=>m.ir).length,entry.modes.filter(m=>m.raman).length,
    entry.sites.length,entry.sites.reduce((s,n)=>s+n,0)],
}));

// Nearest ideal prototype. Hamming distance counts disagreements in observed
// features. All tied candidates survive. It is a retrieval model, not a posterior.
export function rankEvidence<T extends {features:number[]}>(templates:T[],query:(number|null)[]) {
  return templates.map(entry=>{
    const conflicts=query.flatMap((value,i)=>value!==null && value!==entry.features[i] ? [i]:[]);
    return {entry, conflicts, score:conflicts.length};
  }).sort((a,b)=>a.score-b.score);
}

// Uniform prior over eight ideal skeletons. Only IR detection is uncertain.
// Other selected counts are conditioned on exactly, and hidden evidence is marginalised.
export function bandLikelihood(n:number, observed:number, p:number) {
  if(observed>n || observed<0) return 0;
  let choose=1;
  for(let i=1;i<=observed;i++) choose*= (n-i+1)/i;
  return choose*p**observed*(1-p)**(n-observed);
}

export function identifyCO(index:number,mask:boolean[],missingPeak:boolean, detection:number) {
  const sample=SPECTRA[index];
  const query=sample.features.map((n,i)=>mask[i] ? (i===0&&missingPeak? n-1:n) : null);
  const raw=SPECTRA.map(entry=>{
    const consistent=query.every((value,i)=>i===0 || value===null || value===entry.features[i]);
    const likelihood=consistent ? query[0]===null ? 1 : bandLikelihood(entry.features[0],query[0],detection) : 0;
    return {entry,likelihood};
  });
  const evidence=raw.reduce((s,r)=>s+r.likelihood,0);
  const ranked=raw.map(r=>({...r,probability:evidence ? r.likelihood/evidence : 0}))
    .sort((a,b)=>b.probability-a.probability);
  const candidates=ranked.filter(r=>r.likelihood>0);
  return {sample,query,ranked,candidates,posterior:ranked.find(r=>r.entry===sample)!.probability};
}

// Signatures for the specific animations, including a transient ring-slip flag. No intermediate energies,
// product names or class-labelled words are used as numerical features.
// ΔOS, ΔVEC, new C–C, new M–H, loss of H–H, ring slip, transfer from B,
// acyl product, release of a terminal CO. A zero means absent in this example.
const signatures = {
  substitution: [0,0,0,0,0,0,0,0,1],
  "oxidative-addition": [2,2,0,1,1,0,0,0,0],
  "reductive-elimination": [-2,-2,1,0,0,0,0,0,0],
  "migratory-insertion": [0,-2,1,0,0,0,0,1,0],
  "beta-hydride": [0,2,0,1,0,0,0,0,0],
  hapticity: [0,0,0,0,0,1,0,0,1],
  "sigma-metathesis": [0,0,0,1,1,0,0,0,0],
  transmetalation: [0,0,0,0,0,0,1,0,0],
  "alkene-insertion": [0,-2,0,0,0,0,0,0,0],
};

export const STEP_TEMPLATES=REACTIONS.map(r=>({id:r.id,name:r.name,features:signatures[r.id]}));
export function identifyStep(index:number,stage: number) {
  const sample=STEP_TEMPLATES[index];
  const n=[2,5,9][stage];
  const query=sample.features.map((v,i)=>i<n?v:null);
  const ranked=rankEvidence(STEP_TEMPLATES,query);
  return {sample,query,ranked,candidates:ranked.filter(r=>r.score===0)};
}
