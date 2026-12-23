import test from "node:test";
import assert from "node:assert/strict";
import { LESSONS, TOPICS } from "../app/data/lessons.ts";
import { QUIZ_QUESTIONS, COUNTING_CASES } from "../app/data/countingQuiz.ts";
import { SOURCES } from "../app/data/sources.ts";
import { COMPLEXES } from "../app/data/complexes.ts";
import { CATALYTIC_CYCLES } from "../app/data/cycles.ts";
import { REACTIONS } from "../app/data/reactions.ts";
import { EXPERIMENTS } from "../app/data/experiments.ts";
import { LIGAND_LIBRARY, countElectrons, D_BLOCK_METALS } from "../app/lib/chemistry.ts";
import { answerOrder, matches, readProgress, progressFor, searchKey } from "../app/lib/study.ts";

const targets = new Set([
  ...COMPLEXES.map(c=>"complex/"+c.id),
  ...CATALYTIC_CYCLES.map(c=>"cycle/"+c.id),
  ...REACTIONS.map(c=>"reaction/"+c.id),
  ...EXPERIMENTS.map(c=>"experiment/"+c.id),
  "counting","orbitals",
]);
const unique = (items) => assert.equal(new Set(items.map(i=>i.id)).size,items.length);
const bilingual = t => {for(const k of ["en","zh"])assert.ok(t[k]?.trim().length);};
test("complete curriculum has unique identifiers and balanced topics",()=>{
  for (const a of [LESSONS, TOPICS, EXPERIMENTS, COMPLEXES, CATALYTIC_CYCLES,
    REACTIONS, QUIZ_QUESTIONS, LIGAND_LIBRARY, CATALYTIC_CYCLES.flatMap(c=>c.nodes)]) unique(a);
  assert.equal(LESSONS.length,54);
  assert.equal(QUIZ_QUESTIONS.length,30);
  assert.equal(LIGAND_LIBRARY.length,28);
  assert.equal(REACTIONS.length,9);
  assert.equal(CATALYTIC_CYCLES.length,9);
  assert.equal(EXPERIMENTS.length,6);
  for(const t of TOPICS) assert.equal(LESSONS.filter(l=>l.topic===t.id).length,6);
  for(const e of EXPERIMENTS) for(const k of e.sources) assert.ok(SOURCES[k]);
  for(const k of Object.keys(SOURCES)) {
    assert.ok(LESSONS.some(l=>l.sources.includes(k)),k);
    assert.equal(new URL(SOURCES[k].url).protocol,"https:");
    bilingual(SOURCES[k]);
  }
});

for(const l of LESSONS) test(l.id + ": reading, assessment, sources and live destination",()=>{
  for(const item of [l.title,l.principle,l.worked,l.pitfall,l.prompt,l.explanation,...l.choices]) bilingual(item);
  for(const language of ["en","zh"]) assert.equal(new Set(l.choices.map(x=>x[language])).size,3);
  assert.ok(l.choices[l.answer]);
  assert.ok(l.sources.length && l.destinations.length);
  for(const key of l.sources) assert.ok(SOURCES[key],key);
  for(const dest of l.destinations) assert.ok(targets.has(dest),dest);
  for(const round of [0,1,5,100]) assert.deepEqual(answerOrder(l.id,round).toSorted(),[0,1,2]);
  assert.ok(matches(l,l.title.zh) && matches(l,l.title.en));
});

test("keyboard chemistry and bilingual searches",()=>{
  for(const [q,id] of [["d6","spin"],["Fe(CN)6","spin"],["beta-H","beta"],["η5-Cp","cbc"],
    ["eta5-Cp","cbc"],["反位影响","trans-effect"],["Kubas","dihydrogen"],["ΔG","eyring"]]){
    assert.ok(matches(LESSONS.find(l=>l.id===id),q),q);
  }
  assert.equal(searchKey("[Fe(CN)₆]⁴⁻"),searchKey("Fe(CN)6^4-"));
  assert.equal(searchKey("metal"),"metal");
});
test("a correct retry clears review, saved status survives reload, malformed data is ignored",()=>{
  const lesson=LESSONS[0];
  const miss={saved:true,choice:(lesson.answer+1)%3,attempts:1};
  const record=readProgress(JSON.stringify({[lesson.id]:miss,bogus:miss}));
  assert.deepEqual(Object.keys(record),[lesson.id]);
  assert.equal(progressFor(lesson,record),"review");
  record[lesson.id].choice=lesson.answer;
  assert.equal(progressFor(lesson,record),"solved");
  assert.equal(readProgress(JSON.stringify(record))[lesson.id].saved,true);
  for(const value of ["{",null,"[]","null",'{"charge":{"choice":27}}','{"charge":{"choice":null}}'])
    assert.equal(progressFor(lesson,readProgress(value)),"new");
});

const basePresets = ["cp2ticl2","zeise","mn2co10","schrock-mo","cobaltocene","vaska","vco6",
  "ferrocenium","cr-arene-co3","rh-co2-i2","co2co8","tico6","cymantrene"];
for(const [i,q] of QUIZ_QUESTIONS.entries()) test(q.id+" both counts reproduce the independent answer",()=>{
  for(const t of [q.name,q.hint,q.explanation]) bilingual(t);
  assert.equal(new Set(q.choices).size,4);
  assert.ok(q.choices.includes(q.correctVec));
  const additional=COUNTING_CASES.find(c=>"q-"+c.id===q.id);
  const preset = additional ? {metal:additional.metal,charge:additional.charge,
    ligands:additional.ligands.map(([id,count])=>({id,count}))} :
    q.id==="q-cp2zrmeplus" ? {metal:"Zr",charge:1,ligands:[{id:"Cp",count:2},{id:"R",count:1}]} :
    COMPLEXES.find(m=>m.id===basePresets[i]).countPreset;
  const result=countElectrons(preset.metal,preset.ligands,preset.charge,preset.metalMetalBonds);
  assert.equal(result.ionicTotal,q.correctVec);
  assert.equal(result.neutralTotal,q.correctVec);
});

const counts = {
  "mnco6-plus":[1,6,18,0], vco6:[0,5,17,1], "vco6-minus":[-1,6,18,0], tico6:[-2,6,18,0],
  feco6:[2,6,18,0], ferrocenium:[3,5,17,1], cobaltocene:[2,7,19,1], nickelocene:[2,8,20,2],
  hcoco4:[1,8,18,0], memnco5:[1,6,18,0],
  "mo-cis":[0,6,18,0], "mo-trans":[0,6,18,0], "mo-fac":[0,6,18,0], "mo-mer":[0,6,18,0],
  "fe-aqua":[2,6,18,4], ferrocyanide:[2,6,18,0], ferricyanide:[3,5,17,1],
  "ni-cl4":[2,8,16,2], "ni-cn4":[2,8,16,0], "cu-aqua":[2,9,21,1],
};
for(const [id,expected] of Object.entries(counts)) test(id+": formal oxidation state, d, VEC, unpaired and donor counts",()=>{
  const m=COMPLEXES.find(c=>c.id===id);
  const {metal,charge,ligands}=m.countPreset;
  const r=countElectrons(metal,ligands,charge);
  const u=m.dLevels.flatMap(l=>l.occupancy).filter(v=>v===1).length;
  assert.deepEqual([r.oxidationState,r.dCount,r.ionicTotal,u],expected);
  assert.equal(ligands.reduce((s,l)=>s+l.count,0),m.ligands3D.length);
  for(const l of m.dLevels) assert.equal(l.occupancy.length,l.orbitals);
  for(const t of [m.name,m.note,m.spectroscopy,m.highlight,m.ionicBreakdown,m.neutralBreakdown]) bilingual(t);
});

test("cis/trans and fac/mer donor positions have the stated number of opposing P pairs",()=>{
  for(const [id,pairs] of [["cis",0],["trans",1],["fac",0],["mer",1]]){
    const ps=COMPLEXES.find(c=>c.id==="mo-"+id).ligands3D.filter(l=>l.kind==="phosphine");
    const opposing = ps.flatMap((p,i)=>ps.slice(i+1).filter(q=>p.pos.every((x,j)=>Math.abs(x+q.pos[j])<1e-8)));
    assert.equal(opposing.length,pairs);
  }
});
test("every catalytic turnover balances stated OS, d counts and valence changes",()=>{
  function values(v) {
    const [,symbol,os,d] = v.os.normalize("NFKC").match(/^([A-Za-z]+)\(\+?(\w+)\) d(\d+)/);
    const n=["0","I","II","III","IV"].indexOf(os);
    const metal = D_BLOCK_METALS.find(m=>m.symbol===symbol);
    assert.equal(n+Number(d),metal.group,v.id);
    return [n,parseInt(v.vec)];
  }
  for(const cycle of CATALYTIC_CYCLES){
    for(const [i,v] of cycle.nodes.entries()) {
      const [,deltaOS,deltaVec]=v.stepDelta.replaceAll("−","-").match(/^OS ([+-]?\d+) · VEC ([+-]?\d+)$/);
      const [os,vec]=values(v);
      assert.deepEqual([os+Number(deltaOS),vec+Number(deltaVec)],values(cycle.nodes[(i+1)%cycle.nodes.length]),v.id);
    }
  }
});

test("all atlas entries have a matched comparison and a lesson", async () => {
  const {PAIRS} = await import("../app/data/pairs.ts");
  const listed=PAIRS.flatMap(pair=>pair.ids);
  assert.deepEqual(listed.toSorted(),COMPLEXES.map(c=>c.id).toSorted());
  for (const pair of PAIRS) {
    bilingual(pair.focus); bilingual(pair.conclusion);
  }
  for (const id of listed) assert.ok(LESSONS.some(l=>l.destinations.includes("complex/"+id)),id);
});
