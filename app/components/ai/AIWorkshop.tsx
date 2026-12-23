"use client";

import { ArrowDown, BookOpen, ExternalLink, Network } from "lucide-react";
import { AI_TOPICS, LAB_CHECKS } from "../../data/ai/topics";
import { CONCEPTS } from "../../data/ai/concepts";
import { AI_SOURCES } from "../../data/ai/reading";
import type { AICase } from "../../data/ai/cases";
import { TOPICS, type TopicId } from "../../data/lessons";
import { primaryText, type Lang } from "../../lib/i18n";
import { LabLink } from "../LabLink";
import { Duo } from "../StudyLinks";
import { MetalStudy } from "./MetalStudy";
import { SpinModel, CountingModel } from "./RuleModels";
import { SpectrumModel, StepModel } from "./InferenceModels";
import { DesignModel } from "./DesignModel";
import { RateModel, SymmetryModel } from "./FunctionModels";

function Model({topic,lang}:{topic:TopicId;lang:Lang}) {
  switch (topic) {
    case "count": return <CountingModel lang={lang}/>;
    case "field": return <SpinModel lang={lang}/>;
    case "bond": return <MetalStudy lang={lang} calibrated={false}/>;
    case "spectra": return <SpectrumModel lang={lang}/>;
    case "steps": return <StepModel lang={lang}/>;
    case "cycles": return <DesignModel lang={lang}/>;
    case "rates": return <RateModel lang={lang}/>;
    case "cases": return <MetalStudy lang={lang} calibrated/>;
    case "symmetry": return <SymmetryModel lang={lang}/>;
  }
}

export function AIWorkshop({example,lang}:{example:AICase;lang:Lang}) {
  const zh=lang==="zh";
  const id=example.lesson.topic;
  const topic=AI_TOPICS[id];
  const name=TOPICS.find(t=>t.id===id)!;
  return <article className="ai-workshop" tabIndex={-1} aria-labelledby="workshop-title" data-topic={id}>
    <header className="ml-header">
      <div className="ml-kicker">
        <a href="#ai">{zh?"↑ AI 专题":"↑ All AI topics"}</a>
        <span>{primaryText(lang,name)} / {primaryText(lang,topic.method)}</span>
      </div>
      <h3 id="workshop-title"><Duo text={topic.title} lang={lang}/></h3>
      <p className="ml-instruction"><Duo text={topic.tryIt} lang={lang}/></p>
      <div className="ml-datasource">
        <span><Network size={15} aria-hidden/>{primaryText(lang,topic.origin)}</span>
        <LabLink to={"ai/"+example.lesson.id}>{zh?"配套 AI 案例":"Matching AI case"} <ArrowDown size={15} aria-hidden/></LabLink>
      </div>
    </header>
    <div className="ml-grid"><Model topic={id} lang={lang} key={id}/></div>
    <div className="ml-summary" key={id}>
      <div className="ml-reproduce">
        <b>{zh?"试着复现":"Reproduce the result"}</b>
        <p><Duo text={LAB_CHECKS[id].task} lang={lang}/></p>
        <details>
          <summary>{zh?"核对这组设置的结果与原因":"Check the result and reasoning for these settings"}</summary>
          <p><Duo text={LAB_CHECKS[id].answer} lang={lang}/></p>
        </details>
      </div>
      <p className="ml-limit"><b>{zh?"如何解读":"Interpretation"}</b><Duo text={topic.limits} lang={lang}/></p>
      <details className="ml-vocab">
        <summary>{zh?"读懂这个实验":"Key concepts"} · {CONCEPTS[id].map(c=>primaryText(lang,c.term)).join(" / ")}</summary>
        <dl>{CONCEPTS[id].map(c=><div key={c.term.en}>
          <dt><Duo text={c.term} lang={lang}/></dt>
          <dd><Duo text={c.definition} lang={lang}/></dd>
        </div>)}</dl>
      </details>
      <details className="ml-theory">
        <summary>{zh?"模型原理、研究应用与参考资料":"How it works, research context & sources"}</summary>
        <code>{topic.formula}</code>
        <p><Duo text={topic.how} lang={lang}/></p>
        <p><Duo text={topic.research} lang={lang}/></p>
        <ul>{topic.readings.map(key=><li key={key}>
          <a href={AI_SOURCES[key].url} target="_blank" rel="noreferrer">
            {primaryText(lang,AI_SOURCES[key])} <ExternalLink size={12} aria-hidden/>
          </a>
        </li>)}</ul>
      </details>
      {(id==="bond" || id==="cases") && <details className="ml-theory">
        <summary>tmQM · {zh?"样本来源、划分与许可":"Provenance, split & licence"}</summary>
        <p>{zh?
          "tmQM 2024 版共 108,541 条。取第 8 至 11 族的 12 种金属，按 CSD 编号前六位分组去重，再按固定散列顺序每种选 120 条。每种前 72 条训练，随后的 24 条校准，最后 24 条测试。整组排除时只从训练与校准中去掉选定金属，其测试样本保持不变。普通回归实验不使用校准标签。":
          "From 108,541 tmQM 2024 entries, take 12 metals in groups 8–11. Keep one record per six-character CSD prefix, then sample 120 per metal in a fixed hash order. Per metal, 72 fit, 24 calibrate and 24 test. The unseen-metal switch excludes that element from fit and calibration only. The regression view does not use calibration labels."}</p>
        <p>{zh?"这些记录用于学习方法。CSD 前缀去重无法保证配体骨架独立，反复看测试集调参也会造成偏差。":
          "A CSD prefix is not a scaffold split. Repeatedly selecting settings from test errors introduces selection bias. These rows are for teaching."}</p>
        <p>tmQM · © 2024 Bastian Bjerkem Skjelstad · MIT</p>
        <ul>
          <li><a target="_blank" rel="noreferrer" href={AI_SOURCES.tmqm.url}>tmQM 2024 · ece8244 <ExternalLink size={12}/></a></li>
          <li><a target="_blank" rel="noreferrer" href="https://github.com/FelixJiashengFu/orbital-lab-organometallic/blob/main/scripts/prepare-tmqm.py">
            {zh?"查看样本生成脚本":"Rebuild the sample"} <ExternalLink size={12}/></a></li>
          <li><a href={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/tmQM-LICENSE.txt"}>MIT {zh?"许可全文":"licence"}</a></li>
        </ul>
      </details>}
      <LabLink className="ml-case-jump" to={"ai/"+example.lesson.id}>
        <BookOpen size={16} aria-hidden/>{zh?"动手判断":"Test yourself"} · {primaryText(lang,example.title)} <ArrowDown size={16} aria-hidden/>
      </LabLink>
    </div>
  </article>;
}
