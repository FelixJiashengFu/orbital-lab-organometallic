import { AI_CASES, type AICase } from "../../data/ai/cases.ts";
import { CONCEPTS } from "../../data/ai/concepts.ts";
import { AI_TOPICS } from "../../data/ai/topics.ts";
import { TOPICS, type TopicId } from "../../data/lessons.ts";
import { searchKey, matches, type Progress } from "../study.ts";

export type Filter = "topic" | "all" | "review" | "saved" | "new";
export function caseStatus(c:AICase, progress:Progress) {
  const value=progress[c.lesson.id]?.choice;
  return value===undefined?"new":value===c.answer?"solved":"review";
}

const index=new Map(AI_CASES.map(c=>{
  const t=AI_TOPICS[c.lesson.topic];
  const words=[c.title,c.situation,c.question,c.reason,...c.options,t.method,t.title,t.how,t.research,t.origin,t.limits,
    ...CONCEPTS[c.lesson.topic].flatMap(v=>[v.term,v.definition])];
  const extra={count:"OLS linear regression VEC",field:"decision stump Gini classification",
    bond:"tmQM kNN MLP neural network 深度学习 神经网络 HOMO LUMO 近邻 自然电荷",spectra:"Bayes IR Raman Bayesian",steps:"fingerprint 反应指纹",
    cycles:"GP UCB Bayesian optimization active learning 主动学习", rates:"Eyring ln k 艾林",
    cases:"split conformal prediction uncertainty 不确定性 置信区间",symmetry:"equivariance spherical harmonics 等变性 球谐函数"};
  return [c.lesson.id, searchKey([extra[c.lesson.topic], ...words.flatMap(w=>[w.zh,w.en])].join("|"))];
}));

export function filterCases(topic:TopicId, filter:Filter, query:string, data:Progress) {
  const key=searchKey(query);
  return AI_CASES.filter(c=>{
    if(key && !index.get(c.lesson.id)?.includes(key) && !matches(c.lesson,query)) return false;
    if(filter==="topic") return key!=="" || topic===c.lesson.topic;
    if(filter==="all") return true;
    if(filter==="saved") return data[c.lesson.id]?.saved;
    return caseStatus(c,data)===filter;
  });
}

export function isTopic(id:string):id is TopicId {
  return TOPICS.some(t=>t.id===id);
}

// When a structure or pathway occurs in several lessons, prefer the worked
// example that actually uses its chemistry. Keep the return link reciprocal.
const preferred:Record<string,string> = {
  "complex/ferrocene":"redox-pairs", "complex/crco6":"ir-active",
  "complex/memnco5":"migration", "complex/grubbs2":"chauvin",
  "complex/zeise":"dcd", "complex/vaska":"oa",
  "experiment/angular":"aom", "experiment/field":"spin", "experiment/kinetics":"selectivity",
  "experiment/symmetry":"cis-trans", "experiment/isotope":"mass",
  "cycle/wilkinson":"hydrogenation", "cycle/monsanto":"monsanto", "cycle/chauvin":"chauvin",
  "cycle/heck":"heck", "cycle/polymerization":"growth", "cycle/hydroformylation":"aldehyde",
  "cycle/amination":"last-bond", "reaction/alkene-insertion":"aldehyde",
  "reaction/oxidative-addition":"oa", "reaction/reductive-elimination":"re",
};
export function pairedCase(target:string) {
  const linked=AI_CASES.filter(c=>c.lesson.destinations.includes(target));
  return linked.find(c=>c.lesson.id===preferred[target]) ?? linked[0];
}
