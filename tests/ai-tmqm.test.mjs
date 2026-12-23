import { test } from "node:test";
import assert from "node:assert/strict";
import records from "../app/data/ai/tmqm.json" with {type:"json"};
import { TM_SAMPLE, METALS, partition, neighborModel, tmExperiment, intervals } from "../app/lib/ai/tmqm.ts";
import { MAX_EPOCHS, networkFor } from "../app/lib/ai/network.ts";
import { metrics } from "../app/lib/ai/numeric.ts";

const close = (value,expected,tol=1e-9) => assert.ok(Math.abs(value-expected)<tol, value+" vs "+expected);

test("tmQM sample keeps separate labels, a single refcode per family and nested inputs",()=>{
  assert.equal(TM_SAMPLE.length,1440);
  assert.equal(new Set(TM_SAMPLE.map(r=>r.code.slice(0,6))).size,1440);
  assert.deepEqual(METALS,"Fe Ru Os Co Rh Ir Ni Pd Pt Cu Ag Au".split(" "));
  for (const [i,r] of TM_SAMPLE.entries()) {
    const raw=records[i];
    assert.equal(raw.length,18);
    assert.ok(r.formula.includes(r.metal) && raw.slice(3).every(Number.isFinite));
    assert.ok(r.distances[0]>0 && r.distances.every((d,j)=>!j||d>=r.distances[j-1]));
    assert.ok(raw.slice(6,12).reduce((a,b)=>a+b,0)<=4);
    const group=8+Math.floor(i/360), period=4+Math.floor(i/120)%3;
    for(const [key,n] of [["identity",3],["environment",11],["geometry",15]]) {
      assert.deepEqual(r.features[key],[group,period,...raw.slice(3,n+1)]);
    }
    assert.equal(r.charge,raw[16]);
    close(r.gap,raw[17]*27.211386245981);
  }
});

test("All twelve metal exclusions remove training AND calibration records while fixing test identity",()=>{
  for(const m of METALS) {
    const seen=partition(m,false), novel=partition(m,true);
    assert.equal(seen.train.length,864);
    assert.equal(seen.calibration.length,288);
    assert.equal(novel.train.length,792);
    assert.equal(novel.calibration.length,264);
    assert.deepEqual(novel.test,seen.test);
    assert.ok(novel.test.length===24 && novel.test.every(p=>p.metal===m));
    for(const key of ["train","calibration"]) {
      assert.deepEqual(seen[key].filter(p=>p.metal!==m),novel[key]);
    }
    for(const split of [seen,novel]) {
      const rows=[...split.train,...split.calibration,...split.test];
      assert.equal(new Set(rows.map(p=>p.code)).size,rows.length);
    }
  }
  assert.throws(()=>partition("XX",false),RangeError);
});

test("kNN standardises training features and includes every kth-distance tie",()=>{
  const make=(x,y)=>({features:{identity:[1,x]},charge:y});
  const train=[make(0,2),make(2,4),make(4,12)];
  for(const set of [train,train.toReversed()]) {
    const model=neighborModel(set,"identity","charge",1);
    const result=model.predict(make(1,1000));
    close(model.sd[1],Math.sqrt(8/3));
    close(model.sd[0],1);
    close(model.baseline,6);
    close(result.predicted,3);
    assert.equal(result.neighbors.length,2);
    assert.equal(result.actual,1000);
  }
  for (const k of [0,4,1.5]) assert.throws(()=>neighborModel(train,"identity","charge",k),RangeError);
});

test("Fe kNN predictions, calibration scores and empirical coverage match independent NumPy values",()=>{
  for(const [novel,property,mae,radius,hits] of [
    [false,"charge",.30829425,.44035,17],
    [true,"charge",.4243441666666667,.412206,13],
    [false,"gap",.4838842083036366,1.2618464,21],
    [true,"gap",.68594235687,1.258472,21],
  ]) {
    const r=tmExperiment("Fe",novel,"geometry",property,5,true);
    const c=intervals(r.errors,r.points,.9);
    close(r.mae,mae,1e-6);
    close(c.radius,radius,1e-6);
    assert.equal(c.hits,hits);
    assert.equal(c.rank,novel?239:261);
    assert.ok(r.points.every(p=>p.neighbors.every(n=>r.split.train.includes(n.row))));
    assert.ok(r.errors.length===r.split.calibration.length && r.errors.every(n=>n>=0));
  }
});

test("Finite-sample conformal rank uses calibration only, handles equality and insufficient data",()=>{
  const points=[{actual:1,predicted:4},{actual:1,predicted:5}];
  const r=intervals([3,1,2],points,.75);
  assert.deepEqual(r,{rank:3,radius:3,included:[true,false],hits:1,coverage:.5});
  assert.equal(intervals([2,1,3],points,.9).radius,Infinity);
  assert.throws(()=>intervals([],points,.9),RangeError);
  assert.throws(()=>intervals([1],points,1),RangeError);
  assert.throws(()=>metrics([]),RangeError);
  close(metrics(points).bias,3.5);
});

test("Tanh network reproduces NumPy training checkpoints and never fits held-out Fe labels",()=>{
  const init=()=>networkFor("Fe",false,"geometry","gap");
  const net=init(), before=net.report();
  assert.equal(before.epochs,0);
  assert.equal(before.count,205);
  close(before.rmse,1.1038205360344013);
  net.advance(30);
  const early=net.report();
  close(early.trainRMSE,.7120821579642304);
  close(early.rmse,.6334037411081113);
  net.advance(90);
  const late=net.report();
  close(late.trainRMSE,.6124044188050743);
  close(late.rmse,.6755636405875377);
  assert.equal(late.history.length,MAX_EPOCHS+1);
  assert.deepEqual(early.history,late.history.slice(0,31));
  const restart=init();
  restart.advance(120);
  assert.deepEqual(late,restart.report());
  assert.throws(()=>net.advance(1),RangeError);
  assert.throws(()=>restart.advance(-5),RangeError);
  const excluded=networkFor("Fe",true,"identity","charge").report();
  assert.equal(excluded.count,61);
  assert.equal(excluded.trainSize,792);
  assert.deepEqual(excluded.points.map(p=>p.row),partition("Fe",true).test);
});
