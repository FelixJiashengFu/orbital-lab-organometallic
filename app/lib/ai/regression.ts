import { COMPLEXES } from "../../data/complexes.ts";
import { countElectrons } from "../chemistry.ts";
import { GAS_R } from "../models.ts";
import { amplitude, type Axis } from "../angular.ts";
import { fitLinear, metrics } from "./numeric.ts";

export type CountFeatures = "count" | "donation" | "full";
const BOOKKEEPING = COMPLEXES.map(c=>{
  const p=c.countPreset;
  const r=countElectrons(p.metal,p.ligands,p.charge,p.metalMetalBonds);
  const full=[r.metal.group,r.neutralLigandElectrons,p.charge,p.metalMetalBonds];
  return {c, y:c.electrons, full, signature:full.join("/"),
    donation:full.slice(0,2),count:[r.metal.group,p.ligands.reduce((n,l)=>n+l.count,0)]};
});

// Set aside an entire formal input signature so the same reference row is
// never copied into the training set under another ligand or isomer name.
export function countExperiment(features:CountFeatures) {
  const points=BOOKKEEPING.map(row=>{
    const train=BOOKKEEPING.filter(r=>r.signature!==row.signature);
    const model=fitLinear(train.map(r=>({x:r[features],y:r.y})));
    return {complex:row.c, x:row[features], actual:row.y, predicted:model.predict(row[features]),
      coefficients:model.coefficients, intercept:model.intercept, train:train.length};
  });
  return {points,...metrics(points)};
}

export type RateFeatures = "temperature" | "eyring";
export const K_B_OVER_H=1.380649e-23 / 6.62607015e-34;
export const RATE_TEMPERATURES=[270,280,290,300,310,320,330,340,350,360,370,380];
const RESIDUALS=[-.23,.85,-.87,.62,-.45,-.75,.36,.71,-.14,.46,-.20,-.92];

export function rateExperiment(mode:RateFeatures,noise:number,extrapolate:boolean) {
  // Hypothetical unimolecular reaction, ΔH‡=65 kJ/mol, ΔS‡=−25 J/(mol K).
  // Perturb the training log rates only. Never reuse noisy targets as truth.
  const feature=(t:number)=>mode==="eyring"?1000/t:t;
  const test=extrapolate?[9,10,11]:[2,5,8];
  const rows=RATE_TEMPERATURES.map((t,i)=>{
    const lnK=Math.log(K_B_OVER_H*t)-25/GAS_R-65000/(GAS_R*t);
    const held=test.includes(i);
    const label=held?lnK:lnK+noise*RESIDUALS[i];
    return {t,held,lnK,label,x:[feature(t)],y:label-(mode==="eyring"?Math.log(t):0)};
  });
  const model=fitLinear(rows.filter(r=>!r.held),0);
  function predict(t:number) {
    return model.predict([feature(t)]) + (mode==="eyring" ? Math.log(t):0);
  }
  const points=rows.map(r=>({...r,actual:r.lnK,predicted:predict(r.t)}));
  const estimates=mode==="eyring" ? {
    enthalpy:-model.coefficients[0]*GAS_R,
    entropy:(model.intercept-Math.log(K_B_OVER_H))*GAS_R,
  } : null;
  return {points,predict,estimates,...metrics(points.filter(p=>p.held))};
}

export type OrbitalBasis = "linear" | "quadratic" | "folded";
export function direction(i:number,n:number,hemisphere:boolean): Axis {
  const z=1-(i+.5)/n*(hemisphere ? 1 : 2);
  const angle=i*Math.PI*(3-Math.sqrt(5));
  return [Math.sqrt(1-z*z)*Math.cos(angle), Math.sqrt(1-z*z)*Math.sin(angle),z];
}
export function orbitalInput([x,y,z]:Axis,basis:OrbitalBasis) {
  if(basis==="linear") return [x,y,z];
  if(basis==="folded") return [x*x,y*y]; // phase-sensitive cross terms discarded
  return [x*x,y*y,x*y,x*z,y*z]; // z²=1−x²−y², with an intercept
}
export function orbitalExperiment(index:number,basis:OrbitalBasis, hemisphere:boolean) {
  const train=Array.from({length:96},(_,i)=>{
    const axis=direction(i,96,hemisphere);
    return {x:orbitalInput(axis,basis),y:amplitude(index,axis)};
  });
  const fit=fitLinear(train);
  const predict=(v:Axis)=>fit.predict(orbitalInput(v,basis));
  const points=Array.from({length:240},(_,i)=>{
    const axis=direction(i+.31,240,false);
    return {axis,actual:amplitude(index,axis),predicted:predict(axis)};
  });
  // Display a great-circle slice containing a lobe, not a full 3D isosurface.
  const slice=Array.from({length:181},(_,i)=>{
    const angle=2*Math.PI*i/180;
    const x=Math.cos(angle),y=Math.sin(angle);
    const v:Axis=index===2 ? [0,x,y] : index===0||index===3 ? [x,y,0] : [x,0,y];
    return {angle,actual:amplitude(index,v),predicted:predict(v)};
  });
  return {points,slice,predict,...metrics(points)};
}
