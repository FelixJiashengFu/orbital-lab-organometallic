import { test } from "node:test";
import assert from "node:assert/strict";
import { spinTree, SPECTRA, bandLikelihood, identifyCO, identifyStep, STEP_TEMPLATES } from "../app/lib/ai/classification.ts";
import { countExperiment, rateExperiment, orbitalExperiment } from "../app/lib/ai/regression.ts";
import { BUDGET, CANDIDATES, START, observe, propose, playPolicy } from "../app/lib/ai/design.ts";
import { cholesky, solve, fitLinear } from "../app/lib/ai/numeric.ts";

const close = (a,b,tol=1e-8) => assert.ok(Math.abs(a-b)<tol, a+" vs "+b);
test("Numerical primitives handle correlated inputs and expose invalid fits",()=>{
  const x=solve(cholesky([[2,1],[1,2]]),[4,5]);
  close(x[0],1);
  close(x[1],2);
  assert.throws(()=>cholesky([[1,2],[2,1]]),RangeError);
  assert.throws(()=>fitLinear([]),RangeError);
  const fit=fitLinear([1,2,3].map(t=>({x:[t,1],y:2*t+5})));
  close(fit.predict([5,1]),15,1e-6);
});

test("Formal counting leaves all replicate signatures out before recovering g + D − Q + B",()=>{
  const full=countExperiment("full");
  assert.equal(full.points.length,40);
  for(const p of full.points) {
    const [g,d,q,b]=p.x;
    assert.equal(p.train,full.points.filter(a=>a.x.join("/")!==p.x.join("/")).length);
    assert.equal(p.actual,g+d-q+b);
    close(p.actual,p.predicted,1e-6);
    [1,1,-1,1].forEach((target,i)=>close(p.coefficients[i],target,1e-6));
  }
  close(countExperiment("count").mae,1.072763617083314);
  close(countExperiment("donation").mae,.616866592385666);
});

test("Spin classification abstains on balanced votes and flags out-of-range Δ/P",()=>{
  const d=spinTree("d",false), good=spinTree("ratio",false), weak=spinTree("ratio",true);
  assert.equal(d.threshold,null);
  assert.equal(d.skipped,32);
  assert.equal(good.threshold,1);
  assert.equal(good.correct,32);
  assert.equal(good.predict(6,1).actual,null);
  assert.equal(good.predict(6,.9).unpaired,4);
  assert.equal(good.predict(6,1.1).unpaired,0);
  const unfamiliar=weak.predict(6,1.1);
  assert.ok(unfamiliar.outside && unfamiliar.actual && !unfamiliar.predicted);
  assert.equal(weak.correct,16);
});

test("Spectral inference normalises incomplete evidence and preserves genuine ambiguity",()=>{
  const hidden=[false,false,false,false], shown=hidden.map(()=>true);
  for(const [i,entry] of SPECTRA.entries()) {
    const n=entry.features[0];
    close(Array.from({length:n+1},(_,j)=>bandLikelihood(n,j,.8)).reduce((a,b)=>a+b),1);
    close(identifyCO(i,hidden,true,.8).posterior,1/SPECTRA.length);
    const exact=identifyCO(i,shown,false,1);
    assert.ok(exact.posterior>0);
    close(exact.posterior*exact.candidates.length,1);
    const partial=identifyCO(i,shown,true,.8);
    assert.ok(partial.posterior>0);
    close(partial.ranked.reduce((s,r)=>s+r.probability,0),1);
  }
  assert.equal(identifyCO(1,shown,false,1).candidates.length,2);
  assert.equal(identifyCO(0,shown,true,1).candidates.length,0);
  close(bandLikelihood(3,2,.8),.384);
});

test("Reaction fingerprint evidence removes ties without changing the target",()=>{
  assert.equal(STEP_TEMPLATES.length,9);
  for(const [i,step] of STEP_TEMPLATES.entries()){
    const stages=[0,1,2].map(t=>identifyStep(i,t));
    const present=stages.map(s=>s.query.filter(v=>v!==null).length);
    assert.deepEqual(present,[2,5,9]);
    assert.ok(stages[0].candidates.length>=stages[1].candidates.length);
    assert.deepEqual(stages[2].candidates.map(c=>c.entry.id),[step.id]);
  }
  assert.ok(identifyStep(0,0).candidates.length>1);
});

test("GP-UCB replays from the same four samples without peeking or reusing a candidate",()=>{
  assert.equal(CANDIDATES.length,49);
  for(const b of [0,.5,2,4]) {
    const history=playPolicy(b);
    assert.deepEqual(history.slice(0,4),START.map(observe));
    assert.equal(history.length,BUDGET);
    assert.equal(new Set(history.map(h=>h.id)).size,BUDGET);
    for(let i=4;i<BUDGET;i++){
      const model=propose(history.slice(0,i),b);
      assert.equal(model.next.id,history[i].id);
      assert.equal(model.grid.filter(c=>c.observed!==undefined).length,i);
      assert.ok(model.grid.every(c=>c.sigma>=0 && c.sigma<=24));
      close(model.next.ucb,Math.max(...model.grid.filter(c=>c.observed===undefined).map(c=>c.mu+b*c.sigma)));
    }
  }
  const best=b=>propose(playPolicy(b),b).best.id;
  assert.equal(best(2),33);
  assert.equal(best(4),40);
  assert.throws(()=>propose([observe(3),observe(3)],1),RangeError);
});

test("Mechanistic temperature transform recovers the Eyring activation parameters in both splits",()=>{
  for(const outside of [true,false]) {
    const r=rateExperiment("eyring",0,outside);
    close(r.estimates.enthalpy,65);
    close(r.estimates.entropy,-25);
    close(r.mae,0);
    const held=r.points.filter(p=>p.held).map(p=>p.t);
    assert.deepEqual(held,outside?[360,370,380]:[290,320,350]);
    assert.ok(rateExperiment("temperature",0,outside).mae>1e-4);
    const noisy=rateExperiment("eyring",.5,outside);
    assert.ok(noisy.mae>r.mae);
    assert.ok(noisy.points.filter(p=>p.held).every(p=>p.label===p.actual));
  }
});

test("Signed d harmonics require cross terms, including in hemisphere transfer",()=>{
  for (const north of [true,false]) {
    for(let j=0;j<5;j++) {
      const fit=orbitalExperiment(j,"quadratic",north);
      assert.equal(fit.points.length,240);
      close(fit.mae,0,1e-6);
      for(const p of fit.slice) close(p.predicted,p.actual,1e-6);
      assert.ok(orbitalExperiment(j,"linear",north).mae>.1);
    }
    assert.ok(orbitalExperiment(0,"folded",north).mae>.1);
    close(orbitalExperiment(3,"folded",north).mae,0,1e-6);
  }
});
