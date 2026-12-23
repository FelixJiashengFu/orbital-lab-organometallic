"use client";

import { useMemo, useState } from "react";
import type { Lang } from "../../lib/i18n";
import { BUDGET, CANDIDATES, START, observe, playPolicy, propose } from "../../lib/ai/design";
import { Metrics, Slider, fmt } from "./Controls";

export function DesignModel({lang}:{lang:Lang}) {
  const zh=lang==="zh";
  const [beta,setBeta]=useState(2);
  const [observations,setObservations]=useState(()=>START.map(observe));
  const model=useMemo(()=>propose(observations,beta),[observations,beta]);
  const [inspect,setInspect]=useState<number|null>(null);
  const finished=observations.length>=BUDGET;
  const focus=model.grid[inspect??(finished?model.best.id:model.next.id)];
  const known=focus.observed!==undefined;
  const bestSoFar=observations.map((_,i)=>Math.max(...observations.slice(0,i+1).map(o=>o.value)));
  const prefixes=useMemo(()=>finished ? (beta===0?[0]:[0,beta]).map(b=>playPolicy(b).map(v=>v.value)) : [],[beta,finished]);
  const add=(id:number)=>{
    if (finished || model.grid[id].observed!==undefined) return;
    setObservations([...observations,observe(id)]);
    setInspect(null);
  };
  const trace=(values:number[])=>values.map((_,i)=>[
    22+i*34,109-Math.max(...values.slice(0,i+1))
  ].join(",")).join(" ");
  return <>
    <div className="ml-controls">
      <Slider label={zh?"探索权重 β":"Exploration weight β"} min={0} max={4} step={.25} value={beta} onChange={v=>{setBeta(v);setInspect(null);}}/>
      <div className="ml-design-actions">
        <button type="button" className="ml-action" disabled={finished || known} onClick={()=>add(focus.id)}>
          {finished?(zh?"预算已用完":"Budget spent"):(zh?"评估 ":"Evaluate ")+focus.name}</button>
        <button type="button" className="ml-action secondary-action" onClick={()=>setInspect(null)}>
          {finished ? (zh?"查看最佳":"Best point")+" · "+CANDIDATES[model.best.id].name : (zh?"查看建议":"Suggestion")+" · "+model.next.name}</button>
        <button type="button" className="ml-action secondary-action" onClick={()=>{setInspect(null);setObservations(START.map(observe));}}>
          {zh?"重置":"Reset"}</button>
      </div>
      <div className="ml-current">
        <strong>{focus.name} · {known?(zh?"已测分数 ":"Observed ")+fmt(focus.observed!,1):
          !finished && focus.id===model.next.id?(zh?"模型建议":"Suggested"):(zh?"自行选择":"Your selection")}</strong>
        <p>μ = {fmt(focus.mu,1)}　σ = {fmt(focus.sigma,1)}</p>
        {!known && <p>UCB = μ + {beta} × σ ≈ {fmt(focus.ucb,1)}</p>}
      </div>
      <p>{finished?
        (zh?"移动 β 滑块可以回放不同的固定策略。你的实际选点与分数保持不变。重置可从相同四点重新开始。":
          "Move β to replay a fixed policy without changing your own observations. Reset to start from the same four points.") :
        (zh?"点击方格自选候选，或直接评估带 ★ 的模型建议。每评估一次，模型都会重新拟合。":
          "Choose a square or evaluate the suggestion marked ★. Each observation updates the model.")}</p>
      <p className="ml-hint">{zh?"两个坐标均为 0 至 1 的抽象参数。核为径向基函数，长度尺度 0.25、先验均值 30、幅度 24，观测噪声标准差取 1。":
        "Both axes are abstract coordinates from 0 to 1. Radial basis kernel, length scale 0.25, prior mean 30, amplitude 24, assumed noise SD 1."}</p>
    </div>
    <div className="ml-screen">
      <div className="ml-plot-title">{zh?"候选空间 · 虚拟分数":"Candidate space · synthetic score"}<span>{observations.length} / {BUDGET}</span></div>
      <div className="ml-design-map" role="group" aria-label={zh?"催化候选":"Catalyst candidates"}>
        {model.grid.map(c=><button type="button" key={c.id} className={c.observed!==undefined?"measured":""}
          aria-pressed={c.id===focus.id} onClick={()=>setInspect(c.id)}
          style={c.observed===undefined?{backgroundColor:`rgb(117 211 185 / ${Math.max(.04,Math.min(.48,c.mu/180))})`}:undefined}
          aria-label={c.name+" "+(c.observed===undefined?(zh?"预测 ":"predicted "):(zh?"已测 ":"observed "))+fmt(c.observed??c.mu,1)}>
          <small>{c.name}{c.observed!==undefined?" ✓":c.id===model.next.id&&!finished?" ★":""}</small>
          <span>{fmt(c.observed??c.mu,1)}</span>
        </button>)}
      </div>
      <p className="ml-legend">{zh?"横向 1–7 电子描述符，纵向 A–G 位阻描述符。浅绿 ✓ 为已测分数，其他为预测均值。":"1–7 electronic descriptor, A–G steric descriptor. Light green ✓ shows observations. Other cells show predicted means."}</p>
      <Metrics items={[[zh?"当前最佳":"Best",CANDIDATES[model.best.id].name],[zh?"最高分":"Score",fmt(model.best.value,1)],
        [zh?"剩余次数":"Remaining",BUDGET-observations.length]]} />
      <figure className="ml-figure ml-policy">
        <figcaption>{zh?"逐次最高分":"Best score by evaluation"}</figcaption>
        <svg viewBox="0 0 424 136" role="img" aria-label={zh?"按评估次数比较最高分":"Comparison of best scores across rounds"}>
          {[0,50,100].map(v=><g key={v}><text x={2} y={113-v} fontSize={9}>{v}</text>
            <path d={`M22 ${109-v}h374`} className="ml-gridline"/></g>)}
          {bestSoFar.map((_,i)=><text key={i} x={22+i*34} y="130" textAnchor="middle">{i+1}</text>)}
          <polyline points={trace(bestSoFar)} fill="none" stroke="#d8fa7c" strokeWidth="3"/>
          {finished && prefixes.map((values,i)=><polyline key={i} points={trace(values)} fill="none"
            stroke={i?"#92dfd3":"#ffa48b"} strokeDasharray={i?"4 4":"9 6"} strokeWidth="2"/>)}
        </svg>
        {finished ? <ul className="ml-legend ml-traces">
          <li>{zh?"你的路线":"Your choices"} · {fmt(model.best.value,1)}</li>
          {prefixes.map((series,i)=><li key={i}>β = {i?beta:0} · {fmt(Math.max(...series),1)}</li>)}
        </ul> : <p className="ml-legend">{zh?"用完预算后，比较你的路线、纯利用和固定 β 的完整回放。":"Finish the budget to compare your choices with greedy and fixed β policies."}</p>}
      </figure>
    </div>
  </>;
}
