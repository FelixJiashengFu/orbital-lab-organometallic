import test from "node:test";
import assert from "node:assert/strict";
import { COMPLEXES } from "../app/data/complexes.ts";
import { atlasConformer, berryPositions, ringBasisNormal } from "../app/lib/conformations.ts";
import { countElectrons } from "../app/lib/chemistry.ts";

const close = (a,b) => assert.ok(Math.abs(a-b)<1e-10);
test("Cp rings share an angular origin and rotate by half a pentagon step",()=>{
  const f=COMPLEXES.find(c=>c.id==="ferrocene");
  for(const eclipsed of [true,false]){
    const view=atlasConformer(f,false,eclipsed);
    const [top,bottom]=view.ligands3D;
    const upper=ringBasisNormal(top.normal), lower=ringBasisNormal(bottom.normal);
    upper.forEach((x,i)=>close(x,lower[i]));
    close(Math.cos(5*(bottom.twist-top.twist)),eclipsed?1:-1);
    assert.equal(view.pointGroup,eclipsed?"D₅h":"D₅d");
    assert.match(view.dLevels[0].label,eclipsed?/e₁″/:/e₁g/);
  }
});
test("Berry motion keeps radii constant and swaps axial pairs through a fourfold midpoint",()=>{
  for(let i=0;i<=100;i++)for(const v of berryPositions(i/100,1.56)) close(Math.hypot(...v),1.56);
  const start=berryPositions(0,1), end=berryPositions(1,1),mid=berryPositions(.5,1);
  for(let j=0;j<3;j++){
    close(start[0][j],-start[1][j]);close(end[3][j],-end[4][j]);
  }
  close(start[3][0],-.5);close(end[0][0],-.5);
  assert.deepEqual(mid[2],[1,0,0]);
  for(const i of [0,1,3,4])close(mid[i][0],mid[0][0]);
});
test("the two Co₂(CO)₈ geometries agree with local ligand count presets",()=>{
  const base=COMPLEXES.find(c=>c.id==="co2co8");
  for(const u of [true,false]){
    const c=atlasConformer(base,u,false);
    assert.equal(c.pointGroup,u?"D₃d":"C₂v");
    const p=c.countPreset;
    const n=Object.fromEntries(p.ligands.map(l=>[l.id,l.count]));
    assert.equal(n.CO,u?4:3);assert.equal(n.mu_CO??0,u?0:2);
    assert.equal(c.ligands3D.filter(l=>l.kind==="co").length,2*n.CO);
    assert.equal(c.ligands3D.filter(l=>l.kind==="mu-co").length,n.mu_CO??0);
    const result=countElectrons(p.metal,p.ligands,p.charge,p.metalMetalBonds);
    assert.equal(result.ionicTotal,18);assert.equal(result.neutralTotal,18);
  }
});
