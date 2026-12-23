// Evaluation grid for the optional, independent NumPy check (verify-ai.py).
import { METALS, tmExperiment, intervals } from "../app/lib/ai/tmqm.ts";
import { networkFor } from "../app/lib/ai/network.ts";
import { playPolicy, propose } from "../app/lib/ai/design.ts";

const neighbors = [], networks = [], policies = [];
for (const m of METALS) for (const excluded of [false,true]) {
  for (const key of ["identity","environment","geometry"]) for (const target of ["charge","gap"]) {
    for (const k of [1,3,5,9,15]) {
      const r=tmExperiment(m,excluded,key,target,k,true);
      const c=intervals(r.errors,r.points,.9);
      neighbors.push([m,excluded,key,target,k,r.mae,c.radius,c.hits]);
    }
    if (!["Fe","Pd","Au","Rh"].includes(m)) continue;
    const model=networkFor(m,excluded,key,target);
    let previous=0;
    for (const epoch of [0,1,10,30,60,120]) {
      if (epoch) model.advance(epoch-previous);
      previous=epoch;
      const r=model.report();
      networks.push([m,excluded,key,target,epoch,r.trainRMSE,r.rmse,r.mae]);
    }
  }
}
for (const beta of [0,1,2,3,4]) {
  const observations=playPolicy(beta);
  for (let i=4;i<observations.length;i++) {
    const {next}=propose(observations.slice(0,i),beta);
    policies.push([beta,i,next.id,next.mu,next.sigma]);
  }
}
console.log(JSON.stringify({neighbors,networks,policies}));
