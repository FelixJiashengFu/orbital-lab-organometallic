import records from "../../data/ai/tmqm.json" with { type: "json" };
import { D_BLOCK_METALS } from "../chemistry.ts";
import { mean, metrics } from "./numeric.ts";

export type Features = "identity" | "environment" | "geometry";
export type Property = "charge" | "gap";
export const HARTREE_TO_EV = 27.211386245981;
type Row = [string,string,string, ...number[]];
const positions = new Map(D_BLOCK_METALS.map(m=>[m.symbol,[m.group,m.period]]));
export const TM_SAMPLE = (records as Row[]).map((r,i) => {
  const [code,metal,formula,q,mnd,size] = r;
  const identity = [...positions.get(metal)!,q];
  const environment = [...identity,mnd,size,...r.slice(6,12) as number[]];
  const distances = r.slice(12,16) as number[];
  const geometry = [...environment,...distances];
  const index = i % 120;
  return {
    code,metal,formula,q,mnd,size,distances,
    features:{ identity, environment, geometry },
    charge:r[16] as number, gap:(r[17] as number)*HARTREE_TO_EV,
    split:index < 72 ? "fit" : index<96 ? "calibrate" : "test",
  };
});
export type Sample = typeof TM_SAMPLE[number];
export const METALS = [...new Set(TM_SAMPLE.map(r=>r.metal))];

export function partition(metal: string, unseen: boolean) {
  if (!METALS.includes(metal)) throw new RangeError("Unknown metal");
  const pool = TM_SAMPLE.filter(r=>!unseen || r.metal!==metal);
  return {
    train:pool.filter(r=>r.split==="fit"),
    calibration:pool.filter(r=>r.split==="calibrate"),
    test:TM_SAMPLE.filter(r=>r.split==="test" && r.metal===metal),
  };
}

export function neighborModel(train: Sample[], key: Features, property: Property, k: number) {
  if (!Number.isInteger(k) || k<1 || k>train.length) throw new RangeError("Invalid k");
  const inputs=train.map(r=>r.features[key]);
  const sd=inputs[0].map((_,j)=>{
    const avg=mean(inputs.map(x=>x[j]));
    return Math.sqrt(mean(inputs.map(x=>(x[j]-avg)**2))) || 1;
  });
  const baseline=mean(train.map(r=>r[property]));
  function predict(row:Sample) {
    const x=row.features[key];
    const sorted=train.map((r,i)=>{
      let sum=0;
      for(let j=0;j<x.length;j++) sum+=((inputs[i][j]-x[j])/sd[j])**2;
      return {row:r,d2:sum};
    }).sort((a,b)=>a.d2-b.d2);
    // Equal-distance ties are common for coarse descriptors. Keep all items
    // on the boundary, independent of the order of the input file.
    const cutoff=sorted[k-1].d2+1e-12;
    const neighbors=sorted.filter(n=>n.d2<=cutoff);
    const predicted=mean(neighbors.map(n=>n.row[property]));
    return {row, predicted, actual:row[property], neighbors, distance: Math.sqrt(sorted[0].d2)};
  }
  return {predict, sd, baseline};
}

export function tmExperiment(metal:string, unseen:boolean, key:Features, property:Property, k:number, calibrate=false) {
  const split=partition(metal,unseen);
  const model=neighborModel(split.train,key,property,k);
  const points=split.test.map(model.predict);
  const errors=calibrate ? split.calibration.map(row=>{
    const p=model.predict(row);
    return Math.abs(p.actual-p.predicted);
  }).sort((a,b)=>a-b) : [];
  return {split,points,errors, ...metrics(points),
    baseline: model.baseline,
    baselineMAE:mean(points.map(p=>Math.abs(p.actual-model.baseline)))};
}

// Split conformal prediction using calibration residuals exclusively.
// A coverage target too high for the calibration size gives an unbounded set.
export function intervals(scores: number[], points: {actual:number;predicted:number}[], level: number) {
  if (!scores.length || !points.length || !(level>0 && level<1)) throw new RangeError("Invalid coverage inputs");
  const rank=Math.ceil((scores.length+1)*level);
  const radius=[...scores].sort((a,b)=>a-b)[rank-1] ?? Infinity;
  const included=points.map(p=>Math.abs(p.actual-p.predicted)<=radius);
  const hits=included.filter(Boolean).length;
  return {rank,radius,included,hits,coverage:hits/points.length};
}
