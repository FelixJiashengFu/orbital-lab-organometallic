// Small dense least-squares and Gaussian-process systems, all computed locally.
export const mean = (xs: number[]) => xs.reduce((a,b) => a+b, 0) / xs.length;
export const dot = (a: number[], b: number[]) => a.reduce((s,x,j) => s+x*b[j],0);
export function metrics(points: {actual: number; predicted: number}[]) {
  if (!points.length) throw new RangeError("At least one test point is required");
  const residuals = points.map(p => p.predicted-p.actual);
  return {
    mae: mean(residuals.map(Math.abs)),
    rmse: Math.sqrt(mean(residuals.map(r=>r*r))),
    bias: mean(residuals),
  };
}

// The caller supplies a positive-definite matrix (the linear models use a
// tiny diagonal penalty and the GP uses a positive observation noise).
export function cholesky(matrix: number[][]) {
  const l = matrix.map(row => row.map(()=>0));
  for (let i=0;i<l.length;i++) {
    for (let j=0;j<=i;j++) {
      let value = matrix[i][j];
      for (let k=0;k<j;k++) value -= l[i][k]*l[j][k];
      if (i===j) {
        if (!(value>0)) throw new RangeError("Matrix is not positive definite");
        l[i][j] = Math.sqrt(value);
      } else l[i][j] = value/l[j][j];
    }
  }
  return l;
}

export function forward(l: number[][], b: number[]) {
  const x = [...b];
  for (let i=0;i<l.length;i++) {
    for (let j=0;j<i;j++) x[i]-=l[i][j]*x[j];
    x[i]/=l[i][i];
  }
  return x;
}

export function solve(l: number[][], b: number[]) {
  const x = forward(l,b);
  for (let i=l.length-1;i>=0;i--) {
    for (let j=i+1;j<l.length;j++) x[i]-=l[j][i]*x[j];
    x[i]/=l[i][i];
  }
  return x;
}

/** Fit an unpenalised intercept after centring the training rows only. */
export function fitLinear(rows: {x:number[]; y:number}[], lambda = 1e-8) {
  if (!rows.length) throw new RangeError("Empty training set");
  const center = rows[0].x.map((_,i) => mean(rows.map(row=>row.x[i])));
  const target = mean(rows.map(row=>row.y));
  const inputs = rows.map(row => row.x.map((v,i) => v-center[i]));
  const gram = center.map((_,i)=>center.map((_,j)=>
    inputs.reduce((s,x)=>s+x[i]*x[j],0) + (i===j ? lambda : 0)));
  const rhs = center.map((_,i) => inputs.reduce((s,x,r)=>s+x[i]*(rows[r].y-target),0));
  const coefficients = solve(cholesky(gram),rhs);
  const intercept = target-dot(center,coefficients);
  return { coefficients, intercept, predict: (x:number[]) => dot(x,coefficients)+intercept };
}
