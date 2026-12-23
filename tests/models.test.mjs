import test from "node:test";
import assert from "node:assert/strict";
import { carbonylMode, fieldModel, competingRates, betaGeometry, GAS_R } from "../app/lib/models.ts";
import { ORBITALS, DIRECTIONS, amplitude, angularModel } from "../app/lib/angular.ts";
import { CO_SYMMETRY, ALKYLS } from "../app/data/experiments.ts";
import { COMPLEXES } from "../app/data/complexes.ts";
import { REACTIONS } from "../app/data/reactions.ts";
import { profileAt } from "../app/lib/energy.ts";

const close = (x,y,eps=1e-9) => assert.ok(Math.abs(x-y)<eps, `${x} ≠ ${y}`);
for (const [shape, low, spins] of [
  ["oct",false,[0,1,2,3,4,5,4,3,2,1,0]],
  ["oct",true, [0,1,2,3,2,1,0,1,2,1,0]],
  ["tet",false,[0,1,2,3,4,5,4,3,2,1,0]],
  ["square",true,[0,1,2,1,0,1,0,1,0,1,0]],
]) {
  for (let d=0; d<=10;d++) test(`${shape} d${d}, strong=${low}: occupations, moment and electron conservation`,()=>{
    const m = fieldModel(d,shape,low);
    const orbitals = m.levels.flatMap(l=>l.occupation);
    assert.equal(orbitals.length,5);
    assert.ok(orbitals.every(x=>[0,1,2].includes(x)));
    assert.equal(orbitals.reduce((s,n)=>s+n,0),d);
    assert.equal(m.unpaired,spins[d]);
    assert.equal(m.unpaired + m.pairs*2,d);
    close(m.moment**2,spins[d]*(spins[d]+2));
    assert.ok(m.extraPairs>=0);
    if(shape==="square") assert.equal(m.cfse,null);
    else close(m.levels.reduce((s,l)=>s+l.energy*l.occupation.length,0),0);
  });
}
test("octahedral d⁶ and tetrahedral d⁸ reference results",()=>{
  assert.equal(fieldModel(6,"oct",false).cfse,-0.4);
  assert.equal(fieldModel(6,"oct",true).cfse,-2.4);
  assert.equal(fieldModel(6,"oct",true).extraPairs,2);
  assert.equal(fieldModel(6,"oct",false).extraPairs,0);
  assert.equal(fieldModel(8,"tet",false).cfse,-0.8);
  assert.equal(fieldModel(5,"oct",false).cfse,0);
  for(const [d,low] of [[4,false],[7,true],[9,false]]) assert.equal(fieldModel(d,"oct",low).strongJT,true);
  assert.throws(()=>fieldModel(11,"oct",true),RangeError);
});

test("real d functions have the expected nodes and parity",()=>{
  const k=1/Math.sqrt(3);
  close(amplitude(0,[1,0,0]),0);
  close(amplitude(4,[k,k,k]),0);
  close(amplitude(4,[0,0,1]),1);
  close(amplitude(4,[1,0,0]),-.5);
  close(amplitude(3,[Math.SQRT1_2,Math.SQRT1_2,0]),0);
  close(amplitude(0,[k,k,k]),-amplitude(0,[k,-k,k]));
  for(const v of [...DIRECTIONS.tet,...DIRECTIONS.oct,[.6,0,.8]]) {
    close(ORBITALS.reduce((s,_,i)=>s+amplitude(i,v)**2,0),1);
    for(let i=0;i<5;i++) close(amplitude(i,v),amplitude(i,v.map(x=>-x)));
  }
});
test("angular overlap model: ligand sum rules, 4/9 ratio and π signs",()=>{
  for(const [shape,axes] of Object.entries(DIRECTIONS)){
    const rows=angularModel(shape,0);
    close(rows.reduce((s,x)=>s+x.sigma,0),axes.length);
    close(rows.reduce((s,x)=>s+x.pi,0),2*axes.length);
  }
  for(const ratio of [-.5,-.25,0,.25,.5]){
    const oct=angularModel("oct",ratio);
    for(const row of oct.slice(0,3)) close(row.energy,4*ratio);
    for(const row of oct.slice(3)) close(row.energy,3);
    close(oct[4].energy-oct[1].energy,3-4*ratio);
  }
  const tet=angularModel("tet",0);
  close(tet[3].energy,0);close(tet[0].energy/3,4/9);
  const square=angularModel("square",0);
  close(square[3].energy,3);close(square[4].energy,1);
});

const modeKeys = [[1,2,1],[1,2,1],[2,3,2],[4,4,2],[1,2,1],[2,2,1],[3,3,2],[3,3,2]];
for(const [i, sample] of CO_SYMMETRY.entries()) test(sample.formula+" symmetry and static CO environments",()=>{
  const c = COMPLEXES.find(c=>c.id===sample.complex);
  const nCO = c.ligands3D.filter(l=>l.kind==="co").length;
  assert.equal(sample.modes.reduce((s,m)=>s+m.dimension,0),nCO);
  assert.equal(sample.sites.reduce((s,n)=>s+n,0),nCO);
  assert.deepEqual([sample.modes.filter(m=>m.ir).length, sample.modes.filter(m=>m.raman).length, sample.sites.length], modeKeys[i]);
  if(["O_h","D₄h"].includes(sample.pg)) assert.ok(sample.modes.every(m=>m.ir!==m.raman));
});

test("mass shift preserves force constant and inverts with square root of mass",()=>{
  const ref = carbonylMode(2000,12,16);
  close(ref.delta,0);close(ref.force,1616.04,.01);
  for(const c of [12,13]) for(const o of [16,18]){
    const v = carbonylMode(2000,c,o);
    close(v.force,ref.force);
    close((v.shifted/2000)**2*v.reducedMass,ref.reducedMass);
    assert.ok(v.delta<=0);
  }
  close(carbonylMode(2000,13,16).shifted,1955.55,.01);
  assert.throws(()=>carbonylMode(0,12,16),RangeError);
});
test("Eyring competition is symmetric under swapping pathways",()=>{
  const a = competingRates(70,75.7,298.15);
  const b = competingRates(75.7,70,298.15);
  close(a.ratio*b.ratio,1);close(a.fractionA+b.fractionA,1);
  close(a.kA,3.38682,.00001);close(a.fractionA,.90882,.00001);
  close(competingRates(70,70,298.15).fractionA,.5);
  close(competingRates(60,60+GAS_R*300*Math.log(10)/1000,300).ratio,10);
  assert.ok(competingRates(70,75.7,400).ratio < a.ratio);
  assert.throws(()=>competingRates(70,70,0),RangeError);
});

for(const c of ALKYLS) test(c.id+" Newman projection and cis site",()=>{
  let matches = 0;
  for(let a=0;a<360;a++){
    const sample = betaGeometry(c.back,a,true);
    if(sample.allowed) matches++;
    assert.equal(sample.allowed,betaGeometry(c.back,a-360,true).allowed);
    assert.equal(sample.allowed,betaGeometry(c.back,a+360,true).allowed);
    assert.equal(betaGeometry(c.back,a,false).allowed,false);
  }
  assert.equal(matches,c.h*31);
});
for(const r of REACTIONS) test(r.id+" has correct wells and maxima",()=>{
  const [start,ts,end]=r.energyProfile;
  close(profileAt(r,0),start);close(profileAt(r,1),end);
  const peaks = r.well?[.25,.75]:[.5];
  close(profileAt(r,peaks[0]),ts);
  for(const p of peaks) for(const h of [-.01,.01]) assert.ok(profileAt(r,p+h)<profileAt(r,p));
  if(r.well){
    close(profileAt(r,.5),r.well[0]);
    for(const p of [.49,.51]) assert.ok(profileAt(r,p)>profileAt(r,.5));
    close(profileAt(r,.75),r.well[1]);
  }
});
