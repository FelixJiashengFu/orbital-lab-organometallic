import type { FieldShape } from "./models";

export type Axis = [number,number,number];
type Matrix = [Axis,Axis,Axis];
const h = Math.sqrt(3)/2;
const t = 1/Math.sqrt(3);
export const DIRECTIONS: Record<FieldShape, Axis[]> = {
  oct: [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],
  square: [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]],
  tet: [[t,t,t],[-t,-t,t],[t,-t,-t],[-t,t,-t]],
};

// Real l = 2 harmonics on the unit sphere, with the common √(5/4π) omitted.
// Symmetric traceless tensors all have the same squared norm Tr(Q²) = 3/2.
export const ORBITALS = [
  { name:"dxy", fn:"√3 xy", nodes:"x = 0, y = 0", q:[[0,h,0],[h,0,0],[0,0,0]] },
  { name:"dxz", fn:"√3 xz", nodes:"x = 0, z = 0", q:[[0,0,h],[0,0,0],[h,0,0]] },
  { name:"dyz", fn:"√3 yz", nodes:"y = 0, z = 0", q:[[0,0,0],[0,0,h],[0,h,0]] },
  { name:"dx²−y²", fn:"(√3/2)(x²−y²)", nodes:"x = y, x = −y", q:[[h,0,0],[0,-h,0],[0,0,0]] },
  { name:"dz²", fn:"(3z²−1)/2", nodes:"z = ±1/√3", q:[[-.5,0,0],[0,-.5,0],[0,0,1]] },
] satisfies { name:string; fn:string; nodes:string; q:Matrix }[];

function dot(a: Axis, b: Axis) {
  return a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
}

function transform(i: number, n: Axis): Axis {
  const q = ORBITALS[i].q;
  return [dot(q[0],n), dot(q[1],n), dot(q[2],n)];
}

export function amplitude(i: number, n: Axis) {
  return dot(n, transform(i,n));
}

// Identical donors, isotropic π pair, eδ = 0. In these high-symmetry
// frames the real d basis diagonalises the sum of local ligand projectors.
// σ projects on the bond axis. The two π projections span its tangent plane.
export function angularWeights(i: number, shape: FieldShape) {
  let sigma = 0, pi = 0;
  for (const n of DIRECTIONS[shape]) {
    const v = transform(i,n);
    const s = dot(n,v) ** 2;
    sigma += s;
    pi += 4/3 * Math.max(0,dot(v,v) - s);
  }
  return {sigma, pi};
}

export function angularModel(shape: FieldShape, piRatio: number) {
  return ORBITALS.map(({name},i) => {
    const {sigma,pi} = angularWeights(i, shape);
    return {name,sigma,pi,energy:sigma+piRatio*pi};
  });
}
