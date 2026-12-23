"use client";

import { useState } from "react";
import type { Lang } from "../../lib/i18n";
import { primaryText } from "../../lib/i18n";
import { STEP_TEMPLATES, SPECTRA, identifyCO, identifyStep } from "../../lib/ai/classification";
import { LabLink } from "../LabLink";
import { Choose, Metrics, Selector, Slider, pct } from "./Controls";

export function SpectrumModel({lang}:{lang:Lang}) {
  const zh=lang==="zh";
  const [index,setIndex]=useState(3);
  const [missing,setMissing]=useState(true);
  const [mask,setMask]=useState([true,false,false,false]);
  const [detection,setP]=useState(.8);
  const model=identifyCO(index,mask,missing,detection);
  const names=zh?["红外峰数","拉曼峰数","静态 ¹³C 位点类别","CO 配体数"]:["IR bands","Raman bands","Static ¹³C environments","CO ligands"];
  return <>
    <div className="ml-controls">
      <Selector label={zh?"模拟的真实结构":"Simulated ground truth"} value={index} onChange={v=>setIndex(+v)}>
        {SPECTRA.map((s,i)=><option value={i} key={s.complex}>{s.formula}</option>)}
      </Selector>
      <label className="ml-check"><input type="checkbox" checked={missing} onChange={e=>setMissing(e.target.checked)}/>
        {zh?"让观测值漏掉一条 IR 峰":"Omit one observed IR band"}</label>
      <Slider label={zh?"模型假定的单峰检出率 p":"Assumed per-band detection p"} min={.5} max={1} step={.05} value={detection} onChange={setP} tag={pct(detection)}/>
      <fieldset className="ml-mask"><legend>{zh?"向模型提供哪些观测？":"Which observations are visible?"}</legend>
        {names.map((name,i)=><label className="ml-check" key={name}>
          <input type="checkbox" disabled={i===0} checked={mask[i]} onChange={()=>setMask(mask.map((m,j)=>i===j?!m:m))}/>
          {name}<b>{model.query[i]??"—"}</b>
        </label>)}
      </fieldset>
      <p className="ml-hint">{zh?"漏峰开关改变观测。滑块改变模型对仪器的假设，两者可以互相矛盾。":"The switch changes the observation. The slider changes the model’s assumption about detection. The two can conflict."}</p>
    </div>
    <div className="ml-screen">
      <div className="ml-plot-title">{zh?"归一化候选权重":"Posterior by candidate"}<span>{zh?"★ 模拟真值":"★ true example"}</span></div>
      <div className="ml-ranking">
        {model.ranked.map(r=><LabLink key={r.entry.complex} to={"complex/"+r.entry.complex}>
          <span>{r.entry===model.sample?"★ ":""}{r.entry.formula}</span>
          <span className="ml-track"><i style={{width:(100*r.probability)+"%"}}/></span>
          <b>{!model.candidates.length?"—":pct(r.probability)}</b>
        </LabLink>)}
      </div>
      <Metrics items={[[zh?"相容候选":"Compatible",model.candidates.length+"/8"],
        [zh?"模拟真值权重":"True example",model.candidates.length?pct(model.posterior):"—"],
        [zh?"实际观测 IR":"Observed IR",model.query[0]], [zh?"理想 IR":"Ideal IR",model.sample.features[0]]]}/>
      {model.candidates.length===0 ?
        <p className="ml-alert">{zh?"所有似然都为零，后验无定义。检查 p = 1 与漏峰假设是否冲突。":"All likelihoods are zero. The posterior is undefined. Check for a conflict between p = 1 and a missed band."}</p> :
        <p>{zh?"点击任一候选可打开三维结构。概率只针对这八种理想骨架。":"Open any candidate in the 3D atlas. The probabilities apply only to these eight ideal skeletons."}</p>}
    </div>
  </>;
}

export function StepModel({lang}:{lang:Lang}) {
  const zh=lang==="zh";
  const [index,setIndex]=useState(0);
  const [stage,setStage]=useState(0);
  const model=identifyStep(index,stage);
  const labels=zh?["ΔOS","ΔVEC","新 C–C","新 M–H","断 H–H","环滑移","B 转移","生成酰基","CO 离去"]:
    ["ΔOS","ΔVEC","New C–C","New M–H","H–H loss","Ring slip","From B","Acyl","CO leaves"];
  return <>
    <div className="ml-controls">
      <Selector label={zh?"参考动画":"Source animation"} value={index} onChange={v=>setIndex(+v)}>
        {STEP_TEMPLATES.map((t,i)=><option key={t.id} value={i}>{primaryText(lang,t.name)}</option>)}
      </Selector>
      <Choose<number> label={zh?"逐层揭示证据":"Reveal evidence"} value={stage} onChange={setStage} options={[
        [0,zh?"只看电子":"OS + VEC"],[1,zh?"加成断键":"+ bond edits"],[2,zh?"加路径信息":"+ path evidence"]]} />
      <dl className="ml-fingerprint">
        {model.query.map((n,i)=><div key={labels[i]}><dt>{labels[i]}</dt><dd>
          {n===null?"?":i<2?(n>0?"+"+n:n):n?(zh?"有":"yes"):(zh?"无":"no")}</dd></div>)}
      </dl>
      <p className="ml-hint">{zh?"问号不计入距离。路径证据来自示例动画，只有观测到时才可使用。":"Unknown entries do not count as disagreements. Path features come from the example animation and require evidence."}</p>
    </div>
    <div className="ml-screen">
      <div className="ml-plot-title">{zh?"候选与冲突数":"Candidate · mismatches"}<span>{model.candidates.length} / 9 {zh?"相容":"match"}</span></div>
      <div className="ml-matches">
        {model.ranked.map(r=><LabLink to={"reaction/"+r.entry.id} key={r.entry.id} className={r.score===0?"match":""}>
          <span>{r.entry===model.sample?"★ ":""}{primaryText(lang,r.entry.name)} ↗</span>
          <small>{r.conflicts.map(c=>labels[c]).join(" · ")}</small><b>{r.score}</b>
        </LabLink>)}
      </div>
      <p>{zh?"★ 为所选动画。零冲突表示与已给证据相容，不能排除库外机理。":
        "★ marks the selected animation. A zero means compatibility with the visible evidence. Unlisted mechanisms remain possible."}</p>
    </div>
  </>;
}
