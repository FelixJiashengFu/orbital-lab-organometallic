import { test } from "node:test";
import assert from "node:assert/strict";
import { AI_TOPICS, FEATURED_CASE, LAB_CHECKS } from "../app/data/ai/topics.ts";
import { AI_CASES, AI_BY_ID } from "../app/data/ai/cases.ts";
import { CONCEPTS } from "../app/data/ai/concepts.ts";
import { AI_SOURCES } from "../app/data/ai/reading.ts";
import { LESSONS, TOPICS } from "../app/data/lessons.ts";
import { answerOrder, readProgress } from "../app/lib/study.ts";
import { COMPLEXES } from "../app/data/complexes.ts";
import { CATALYTIC_CYCLES } from "../app/data/cycles.ts";
import { EXPERIMENTS } from "../app/data/experiments.ts";
import { REACTIONS } from "../app/data/reactions.ts";
import { caseStatus, filterCases, isTopic, pairedCase } from "../app/lib/ai/learning.ts";

test("Every topic has a local AI exercise, a featured example and usable sources", () => {
  assert.equal(TOPICS.length, 9);
  assert.deepEqual(new Set(Object.keys(AI_TOPICS)),new Set(TOPICS.map(t=>t.id)));
  const used = new Set();
  for (const {id} of TOPICS) {
    assert.ok(isTopic(id));
    const t = AI_TOPICS[id];
    for (const field of ["method","title","origin","tryIt","how","research","limits"]) {
      for (const lang of ["zh","en"]) assert.ok(t[field][lang].trim(), id+" "+field);
    }
    for (const lang of ["zh","en"]) {
      assert.equal(CONCEPTS[id].length,3);
      for (const concept of CONCEPTS[id]) {
        assert.ok(concept.term[lang] && concept.definition[lang].trim().length>12);
        const results=filterCases(id,"all",concept.term[lang],{});
        assert.equal(results.filter(c=>c.lesson.topic===id).length,6);
      }
      assert.ok(LAB_CHECKS[id].task[lang].length > 10);
      assert.ok(LAB_CHECKS[id].answer[lang].length > 40);
    }
    assert.ok(t.formula && t.readings.length >= 2);
    for (const key of t.readings) {
      const ref = AI_SOURCES[key];
      assert.ok(ref.en && ref.zh && new URL(ref.url).protocol === "https:", key);
      used.add(key);
    }
    assert.equal(AI_BY_ID.get(FEATURED_CASE[id]).lesson.topic,id);
    assert.equal(filterCases(id,"topic","",{}).length,6);
  }
  assert.deepEqual(used,new Set(Object.keys(AI_SOURCES)));
  assert.ok(!isTopic("constructor") && !isTopic("unknown"));
});

test("The casebook is a one-to-one companion, ordered by chemistry lesson", () => {
  assert.equal(AI_CASES.length,54);
  assert.equal(AI_BY_ID.size,LESSONS.length);
  assert.deepEqual(AI_CASES.map(c=>c.lesson.id),LESSONS.map(l=>l.id));
  for (const lang of ["zh","en"]) {
    assert.equal(new Set(AI_CASES.map(c=>c.title[lang])).size,LESSONS.length);
    for (const l of LESSONS) {
      const c = AI_BY_ID.get(l.id);
      assert.equal(c.lesson,l);
      assert.ok([0,1,2].includes(c.answer));
      const choices = c.options.map(opt=>opt[lang].trim());
      assert.equal(new Set(choices).size,3,l.id);
      assert.ok(choices.every(Boolean));
      assert.ok([c.title,c.situation,c.question,c.reason].every(s=>s[lang].trim()),l.id);
      assert.deepEqual(answerOrder("ai-"+l.id,0).toSorted(),[0,1,2]);
    }
  }
});

test("AI searches work with either language, lesson formulas and review filters", () => {
  const b=AI_BY_ID.get("carbonyl"), s=AI_BY_ID.get("spin");
  const progress=readProgress(JSON.stringify({
    carbonyl:{choice:b.answer,saved:true}, spin:{choice:(s.answer+1)%3,attempts:1},
  }));
  assert.equal(caseStatus(b,progress),"solved");
  assert.equal(caseStatus(s,progress),"review");
  assert.equal(caseStatus(s,{}),"new");
  const find=(query,filter="all")=>filterCases("bond",filter,query,progress);
  for(const query of ["神经网络","tmqm","MLP",b.title.en,b.title.zh,b.lesson.formula]) {
    assert.ok(find(query).includes(b),query);
  }
  assert.ok(find("Fe(CN)6").length>0);
  assert.equal(find("zz_nomatch").length,0);
  assert.deepEqual(find("","saved"),[b]);
  assert.deepEqual(find("","review"),[s]);
  assert.deepEqual(find("tmqm","review"),[]);
  assert.equal(find("","new").length,52);
  assert.equal(find("").length,54);
});

test("Every structure, mechanism, catalytic cycle and chemistry experiment has a reciprocal AI link",()=>{
  for(const [type,list] of Object.entries({complex:COMPLEXES,cycle:CATALYTIC_CYCLES,reaction:REACTIONS,experiment:EXPERIMENTS})) {
    for(const {id} of list) {
      const destination=type+"/"+id;
      const pair=pairedCase(destination);
      assert.ok(pair && pair.lesson.destinations.includes(destination),destination);
      assert.equal(pair,AI_BY_ID.get(pair.lesson.id));
    }
  }
  for(const [destination,id] of Object.entries({
    "complex/ferrocene":"redox-pairs","complex/crco6":"ir-active","complex/zeise":"dcd",
    "reaction/beta-hydride":"beta","cycle/heck":"heck","experiment/angular":"aom",
  })) assert.equal(pairedCase(destination).lesson.id,id);
  assert.equal(pairedCase("unknown"),undefined);
});
