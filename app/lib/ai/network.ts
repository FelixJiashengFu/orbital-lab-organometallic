import { mean, metrics } from "./numeric.ts";
import { partition, type Features, type Property } from "./tmqm.ts";

// Full-batch, one-hidden-layer tanh network. A fixed seed makes each reset
// reproducible. Initialisation and all fitted statistics are train-only.
export const WIDTH = 12;
export const SEED = 723;
export const RATE = .02;
export const MAX_EPOCHS = 120;

function scale(xs:number[]) {
  const offset=mean(xs);
  const spread=Math.sqrt(mean(xs.map(x=>(x-offset)**2))) || 1;
  return {offset,spread};
}

export function networkFor(metal:string, unseen:boolean, features:Features, target:Property) {
  const {train,test}=partition(metal,unseen);
  const dim=train[0].features[features].length;
  const stats=Array.from({length:dim},(_,j)=>scale(train.map(row=>row.features[features][j])));
  const {offset,spread}=scale(train.map(row=>row[target]));
  const normalize=(x:number[])=>x.map((v,j)=>(v-stats[j].offset)/stats[j].spread);
  const X=train.map(r=>normalize(r.features[features]));
  const Y=train.map(r=>(r[target]-offset)/spread);
  const stride=dim+1;
  const outStart=stride*WIDTH;
  const bias=outStart+WIDTH;
  const count=bias+1;
  let seed=SEED;
  const rand=()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return (seed/4294967296)*2-1;
  };
  const w=new Float64Array(count);
  for (let j=0;j<outStart;j++) if (j%stride<dim) w[j]=rand()*Math.sqrt(6/(dim+WIDTH));
  for (let j=0;j<WIDTH;j++) w[outStart+j]=rand()*Math.sqrt(6/(WIDTH+1));
  const first=new Float64Array(count);
  const second=new Float64Array(count);
  const gradient=new Float64Array(count);
  const hidden=new Float64Array(WIDTH);
  let epochs=0;

  function forward(x:number[]) {
    let value=w[bias];
    for(let j=0;j<WIDTH;j++){
      const start=j*stride;
      let v=w[start+dim];
      for(let a=0;a<dim;a++) v+=w[start+a]*x[a];
      hidden[j]=Math.tanh(v);
      value+=hidden[j]*w[outStart+j];
    }
    return value;
  }

  function lossAndGradient() {
    gradient.fill(0);
    let s=0;
    for(let row=0;row<X.length;row++){
      const input=X[row];
      const error=forward(input)-Y[row];
      s+=error*error;
      const d=2*error/X.length;
      gradient[bias]+=d;
      for(let j=0;j<WIDTH;j++){
        gradient[outStart+j]+=d*hidden[j];
        const delta=d*w[outStart+j]*(1-hidden[j]**2);
        const start=j*stride;
        gradient[start+dim]+=delta;
        for(let a=0;a<dim;a++) gradient[start+a]+=delta*input[a];
      }
    }
    return s/X.length;
  }

  const history=[lossAndGradient()];
  function advance(n:number) {
    if (!Number.isInteger(n) || n<1 || epochs+n>MAX_EPOCHS) throw new RangeError("Invalid training duration");
    for(let t=0;t<n;t++){
      // The gradient at the current weights was computed alongside the last loss.
      epochs++;
      const correction1=1-.9**epochs, correction2=1-.999**epochs;
      for(let j=0;j<count;j++){
        first[j]=.9*first[j]+.1*gradient[j];
        second[j]=.999*second[j]+.001*gradient[j]**2;
        w[j]-=RATE*(first[j]/correction1)/(Math.sqrt(second[j]/correction2)+1e-8);
      }
      history.push(lossAndGradient());
    }
  }
  function report() {
    const points=test.map(row=>({
      row,actual:row[target],predicted:offset+spread*forward(normalize(row.features[features])),
    }));
    const trainRMSE=spread*Math.sqrt(history[epochs]);
    return {epochs,points,dim,count,trainSize:train.length,...metrics(points),trainRMSE,
      history:history.map(x=>Math.sqrt(x)*spread)};
  }
  return {advance,report};
}

export type NetworkReport = ReturnType<ReturnType<typeof networkFor>["report"]>;
