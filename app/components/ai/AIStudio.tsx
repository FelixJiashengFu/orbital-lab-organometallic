"use client";

import { ArrowRight, Bookmark, Check, CircleAlert, FlaskConical, Search } from "lucide-react";
import { useState } from "react";
import { AI_CASES, AI_BY_ID, type AICase } from "../../data/ai/cases";
import { AI_TOPICS, FEATURED_CASE } from "../../data/ai/topics";
import { TOPICS } from "../../data/lessons";
import { primaryText, pickText, type Lang } from "../../lib/i18n";
import { caseStatus, filterCases, isTopic, type Filter } from "../../lib/ai/learning";
import type { Entry } from "../../lib/study";
import { LabLink, useLabRoute } from "../LabLink";
import { Duo } from "../StudyLinks";
import { StudyQuestion } from "../StudyQuestion";
import { useStudyProgress } from "../useStudyProgress";
import { AIWorkshop } from "./AIWorkshop";

function CaseQuestion({lang,example,record,onChange,next}:{
  lang:Lang; example:AICase; record:Entry; onChange:(patch:Entry)=>void; next?:AICase;
}) {
  const zh=lang==="zh";
  const [retry,setRetry]=useState(false);
  const lesson=example.lesson;
  const topic=AI_TOPICS[lesson.topic];
  return <article className="ai-case" tabIndex={-1} aria-labelledby="open-ai-case" data-lesson={lesson.id}>
    <header>
      <a className="ml-index" href="#ai-cases">↑ {zh?"AI 案例":"AI cases"} · {AI_CASES.indexOf(example)+1} / {AI_CASES.length}</a>
      <button type="button" className="ml-bookmark" aria-pressed={!!record.saved} onClick={()=>onChange({saved:!record.saved})}>
        <Bookmark size={15} fill={record.saved?"currentColor":"none"} aria-hidden/>
        {record.saved?(zh?"已收藏":"Saved"):(zh?"收藏":"Save")}
      </button>
    </header>
    <h3 id="open-ai-case"><Duo text={example.title} lang={lang}/></h3>
    <div className="ml-connect">
      <LabLink to={"lesson/"+lesson.id}>{zh?"原课":"Lesson"} · {primaryText(lang,lesson.title)} ↗</LabLink>
      <LabLink to={"ai-lab/"+lesson.topic}><FlaskConical size={15} aria-hidden/>{primaryText(lang,topic.method)} ↑</LabLink>
    </div>
    <p className="ml-scenario"><Duo text={example.situation} lang={lang}/></p>
    <StudyQuestion questionId="ai-question" lesson={{id:"ai-"+lesson.id, prompt:example.question, choices:example.options,
      answer:example.answer, explanation:example.reason}} lang={lang} record={record}
      onChange={onChange} retrying={retry} onRetry={setRetry}/>
    <div className="ml-case-bottom">
      <LabLink className="ml-action" to={"ai-lab/"+lesson.topic}>{zh?"打开配套实验":"Open matching lab"} ↑</LabLink>
      {next && next!==example && <LabLink className="ml-next" to={"ai/"+next.lesson.id}>
        {zh?"下一例":"Next"} · {primaryText(lang,next.title)} <ArrowRight size={15} aria-hidden/></LabLink>}
    </div>
  </article>;
}

export function AIStudio({lang}:{lang:Lang}) {
  const zh=lang==="zh";
  const [active,setActive]=useState(AI_BY_ID.get("carbonyl")!);
  const [filter,setFilter]=useState<Filter>("topic");
  const [query,setQuery]=useState("");
  const { progress,storage,update }=useStudyProgress("orbital-lab-ai-v1");
  const topic=active.lesson.topic;
  const rows=filterCases(topic,filter,query,progress);
  const i=rows.indexOf(active);
  const next=!rows.length?undefined:rows[(i+1)%rows.length];
  const count=(state:string)=>AI_CASES.filter(c=>caseStatus(c,progress)===state).length;
  const solved=count("solved");
  const names:[Filter,string,number][]=[
    ["topic",zh?"本专题":"Topic",AI_CASES.filter(c=>c.lesson.topic===topic).length],
    ["all",zh?"全部":"All",AI_CASES.length],
    ["new",zh?"未答":"Untried",count("new")],
    ["review",zh?"错题":"Review",count("review")],
    ["saved",zh?"收藏":"Saved",AI_CASES.filter(c=>progress[c.lesson.id]?.saved).length],
  ];

  useLabRoute("ai ai-lab","ai",(kind,id)=>{
    if(kind==="ai-lab") {
      if(!isTopic(id)) return false;
      if(id!==topic) setActive(AI_BY_ID.get(FEATURED_CASE[id])!);
      setQuery("");setFilter("topic");
      return true;
    }
    const example=AI_BY_ID.get(id);
    if(!example) return false;
    setActive(example);
    if(!rows.includes(example)) {setFilter("topic");setQuery("");}
    return true;
  });

  return <section className="lab ai-studio" id="ai" tabIndex={-1}>
    <div className="section-head">
      <div>
        <p className="kicker">07 — {pickText(lang,{en:"AI × Chemistry",zh:"化学 AI 专题"}," / ")}</p>
        <h2>{zh?"AI 能从化学数据中学到什么？":"What can a model learn?"}
          {lang==="both" && <small>AI 能从化学数据中学到什么？</small>}</h2>
      </div>
      <p>{zh?"9 个浏览器实验，54 个案例与原课逐一对应。无需密钥，计算在本地完成。":
        "Nine local experiments. One AI case for each of 54 chemistry lessons. No account or API key needed."}
        <a className="ml-shortcut" href="#ai-cases">{zh?"检索案例与复习错题":"Find cases & review mistakes"} ↓</a>
      </p>
    </div>
    <div className="ml-topics" role="group" aria-label={zh?"选择 AI 专题":"AI topics"}>
      {TOPICS.map((t,j)=><LabLink key={t.id} to={"ai-lab/"+t.id} aria-current={topic===t.id?"true":undefined}>
        <span>0{j+1}</span>
        <span>{primaryText(lang,t)}<small>{primaryText(lang,AI_TOPICS[t.id].method)}</small>
          {lang==="both" && <small lang="zh-CN">{t.zh} · {AI_TOPICS[t.id].method.zh}</small>}</span>
        <ArrowRight size={15} aria-hidden/>
      </LabLink>)}
    </div>
    <AIWorkshop example={active} lang={lang}/>

    <div id="ai-cases" className="ml-cases">
      <div className="ml-library-head">
        <h3>{zh?"AI 案例与自测":"AI casebook"}</h3>
        <div className="learning-progress">
          <strong>{solved} / {AI_CASES.length} {zh?"AI 题已答对":"AI questions solved"}</strong>
          <progress max={AI_CASES.length} value={solved} aria-label={zh?"AI 自测答对数":"AI questions solved"}/>
          <small>{storage==="memory"?(zh?"无法存储，刷新后清空":"Session only. Storage unavailable."):
            (zh?"在本浏览器单独记录，不影响原课进度。":"Local to this browser, separate from chemistry progress.")}</small>
        </div>
      </div>
      <div className="ml-bar">
        <label className="ml-search"><Search size={17} aria-hidden/>
          <input type="search" value={query} placeholder={zh?"搜 AI 案例、模型或化学式…":"Search AI cases, methods or formulas…"}
            aria-label={zh?"搜索 AI 案例":"Search AI cases"} onChange={e=>{setQuery(e.target.value);if(filter==="topic") setFilter("all");}}/>
        </label>
        <div className="review-filters" role="group" aria-label={zh?"AI 案例筛选":"Filter AI cases"}>
          {names.map(([f,title,n])=><button type="button" key={f} aria-pressed={filter===f}
            onClick={()=>{setFilter(f);setQuery("");}}>{title} <span>{n}</span></button>)}
        </div>
      </div>
      <div className="ml-reader">
        <div className="ml-case-list">
          <div role="status">{zh?`${rows.length} 个案例`:`${rows.length} cases`}
            {filter==="topic" && " · "+primaryText(lang,AI_TOPICS[topic].method)}</div>
          <div className="ml-case-scroll">
            {rows.map(c=>{
              const status=caseStatus(c,progress);
              return <LabLink key={c.lesson.id} to={"ai/"+c.lesson.id} data-reveal={active===c} aria-current={active===c?"page":undefined}>
                <span>{String(AI_CASES.indexOf(c)+1).padStart(2,"0")}</span>
                <span>{primaryText(lang,c.title)}<small>{primaryText(lang,c.lesson.title)}</small></span>
                <span>
                  {progress[c.lesson.id]?.saved && <Bookmark size={13} aria-label={zh?"收藏":"Saved"}/>}
                  {status==="solved" && <Check size={15} aria-label={zh?"答对":"Solved"}/>}
                  {status==="review" && <CircleAlert size={15} aria-label={zh?"错题":"Review"}/>}
                </span>
              </LabLink>;
            })}
            {!rows.length && <p>{query?(zh?"没有匹配结果。可试试 tmQM、β-H 或 Fe(CN)6。":"No matches. Try tmQM, β-H or Fe(CN)6."):
              filter==="review"?(zh?"暂无错题。":"No mistakes to review."):filter==="saved"?(zh?"还没有收藏案例。":"No saved cases."):
              (zh?"已经尝试全部案例。":"Every case has been tried.")}</p>}
          </div>
        </div>
        <CaseQuestion key={active.lesson.id} example={active} next={next} lang={lang} record={progress[active.lesson.id]??{}}
          onChange={patch=>update(active.lesson.id,patch)}/>
      </div>
    </div>
  </section>;
}
