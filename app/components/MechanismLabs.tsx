"use client";

import { useState } from "react";
import { ALKYLS } from "../data/experiments";
import { betaGeometry, competingRates } from "../lib/models";
import type { Lang } from "../lib/i18n";
import { Duo } from "./StudyLinks";

function position(angle: number, radius: number) {
  const theta = (angle - 90) * Math.PI / 180;
  return { x: 209 + Math.cos(theta)*radius, y: 144 + Math.sin(theta)*radius };
}

export function BetaLab({ lang }: {lang: Lang}) {
  const zh = lang === "zh";
  const [idx,setIdx] = useState(2);
  const [angle,setAngle] = useState(60);
  const [open,setOpen] = useState(true);
  const alkyl = ALKYLS[idx];
  const result = betaGeometry(alkyl.back,angle,open);
  const outcome = !alkyl.h ? (zh ? "缺少 β 氢" : "No β hydrogen")
    : !open ? (zh ? "顺位被占据" : "Cis site blocked")
      : !result.aligned ? (zh ? "未达到同面排列" : "Not syn-aligned")
        : (zh ? "满足所列几何条件" : "Geometric checks pass");
  return <div className="experiment">
    <div className="model-controls">
      <h3><Duo lang={lang} text={{en:"Can the β hydrogen reach M?", zh:"β 氢能否靠近金属？"}} /></h3>
      <p>{zh ? "沿 Cα → Cβ 看纽曼投影。前碳连接 M 和两个 H，转动后碳，尝试把 β 氢对准 M。"
        : "Look down Cα → Cβ in a Newman projection. M and two H atoms are on the front carbon. Rotate the rear carbon to align a β-H with M."}</p>
      <div className="option-row">{ALKYLS.map((entry,i)=>
        <button type="button" key={entry.id} aria-pressed={i===idx} onClick={()=>setIdx(i)}>{entry.formula}</button>)}</div>
      <label className="range-label">
        <span>{zh ? "后碳转角" : "Rear rotation"}<b>{angle}°</b></span>
        <input type="range" min={0} max={360} step={1} value={angle} onChange={e=>setAngle(+e.target.value)} />
      </label>
      <div className="option-row">{[0,60,120,180,240].map(a=><button type="button" key={a}
        aria-pressed={angle===a} onClick={()=>setAngle(a)}>{a}°</button>)}</div>
      <label className="recall-mode"><input type="checkbox" checked={open} onChange={e=>setOpen(e.target.checked)} />
        {zh ? "金属有可接近的顺位空位" : "An adjacent metal site is accessible"}</label>
      <p className="model-note">{zh ? "±15° 是本图的对齐提示范围。实际能垒还取决于电子结构、构象能和金属周围的位阻。"
        : "±15° is a visual alignment tolerance. Actual barriers depend on electronic structure, conformational energy and steric access."}</p>
    </div>
    <div className="model-output">
      <div className="output-head"><strong>{alkyl.formula}</strong><span>Cα → Cβ</span></div>
      <svg viewBox="0 0 418 290" className="newman" role="img" aria-label={outcome}>
        <path d="M209 144 L177 24 A124 124 0 0 1 241 24 Z" fill="#d8fa7c" opacity=".13"/>
        <circle cx="209" cy="144" r="40" fill="#14342a" stroke="#9fe0d0" strokeWidth="2.5"/>
        {alkyl.back.map((group,i) => {
          const theta = angle+i*120;
          const from = position(theta,40);
          const end = position(theta,119);
          const active = result.distances[i]<=15;
          const color = active ? (open?"#d8fa7c":"#ff9976") : "#9fe0d0";
          return <g key={i}>
            <line x1={from.x} y1={from.y} x2={end.x} y2={end.y} stroke={color} strokeWidth="3" />
            <circle cx={end.x} cy={end.y} r={18} fill="#10231e" stroke={color} strokeWidth={active?3:1.3} />
            <text {...end} textAnchor="middle" dominantBaseline="central" fill={color} fontSize="15">{group==="H" ? "Hβ" : group}</text>
          </g>;
        })}
        {["M","H","H"].map((g,i)=>{
          const end = position(i*120,69);
          return <g key={i}>
            <line x1={209} y1={144} x2={end.x} y2={end.y} stroke="#f7faf9" strokeWidth="4" />
            <circle cx={end.x} cy={end.y} r={16} fill={i?"#f7faf9":"#f5af87"}/>
            <text {...end} textAnchor="middle" dominantBaseline="central" fill="#10231e" fontSize="15" fontWeight="700">{g}</text>
          </g>;
        })}
        <circle cx="209" cy="144" r="6" fill="white" />
      </svg>
      <div className="output-head" aria-live="polite"><strong>{outcome}</strong>
        <span>β-H × {alkyl.h} · φ {alkyl.h ? Math.round(result.distance) + "°" : "—"}</span>
      </div>
      <p><Duo text={alkyl.explanation} lang={lang} /></p>
    </div>
  </div>;
}

function ActivationPlot({ a, b }: {a: number; b: number}) {
  const top = (n:number) => 177 - n * 1.25;
  return <svg className="activation-plot" viewBox="0 0 424 224" role="img" aria-label={`ΔG‡ A = ${a}, B = ${b} kJ/mol`}>
    <path d="M26 199V18l-4 8M26 18l4 8 M26 199H404" stroke="#a8c4bc" fill="none" />
    <text x="9" y="18" fontSize={13} fill="currentColor">G</text>
    {[a,b].map((n,i)=>{
      const x = i ? 278 : 167;
      const color = i ? "#ffb08b" : "#d8fa7c";
      return <g key={i} fill={color}>
        <path d={`M38 177 C99 177 ${x-52} ${top(n)} ${x} ${top(n)} S${x+46} 189 398 189`}
          stroke={color} fill="none" strokeWidth={3} strokeDasharray={i?"6 4":undefined}/>
        <line x1={x} x2={x} y1={top(n)} y2={177} stroke={color} strokeDasharray="3 4" opacity=".65" />
        <text x={x} y={top(n)-10} fontSize={14} textAnchor="middle">{i?"B":"A"} ‡ {n.toFixed(1)}</text>
      </g>;
    })}
    <text x={396} y={216} fontSize="12" fill="currentColor" textAnchor="end">ΔG‡ / kJ mol⁻¹</text>
  </svg>;
}

export function KineticsLab({ lang }: { lang: Lang }) {
  const zh = lang === "zh";
  const [a,setA] = useState(70);
  const [b,setB] = useState(75.7);
  const [temp,setTemp] = useState(298.15);
  const model = competingRates(a,b,temp);
  const controls = [
    { label: "ΔG‡ A", unit: "kJ/mol", min: 50, max: 110, step: 0.1, value: a, update: setA },
    { label: "ΔG‡ B", unit: "kJ/mol", min: 50, max: 110, step: 0.1, value: b, update: setB },
    { label: zh?"温度":"Temperature", unit: "K", min: 220.15, max: 450.15, step: 1, value: temp, update: setTemp },
  ];
  const readable = (n: number) => n >= 1e3 || n < .01 ? n.toExponential(2) : Number(n.toPrecision(3)).toString();
  const percent = (n: number) => n > .9999 ? ">99.99" : n < .0001 ? "<0.01" : (n*100).toFixed(2);
  return <div className="experiment">
    <div className="model-controls">
      <h3><Duo lang={lang} text={{en:"Race two irreversible paths", zh:"两条不可逆路径的竞争"}} /></h3>
      <p>{zh ? "从同一反应物出发，调节两条路径的活化自由能和温度。先把能垒设为相等，再看相差 5.7 kJ/mol 会怎样。" :
        "Start both paths at the same reactant. Make the activation free energies equal, then try a difference of 5.7 kJ/mol."}</p>
      {controls.map(control => <label key={control.unit+control.label} className="range-label">
        <span>{control.label} <b>{control.value} {control.unit}</b></span>
        <input type="range" min={control.min} max={control.max} step={control.step} value={control.value}
          onChange={e=>control.update(+e.target.value)} />
      </label>)}
      <div className="option-row">
        <button type="button" onClick={()=>setB(a)}>{zh?"等能垒":"Equal barriers"}</button>
        <button type="button" onClick={()=>{setA(70);setB(75.7);setTemp(298.15);}}>ΔΔG‡ = 5.7</button>
        <button type="button" onClick={()=>{setA(b);setB(a);}}>{zh?"交换路径":"Swap A/B"}</button>
      </div>
      <p className="model-note">{zh ? "单分子平行反应，κ = 1。假设所设自由能垒不随温度变化，不含逆反应或产物互变。图中峰宽、横向位置与产物能量为示意。"
        : "Unimolecular paths, κ = 1. Fixed input barriers across temperature, no reversibility or product exchange. Peak widths, horizontal positions and product energies are illustrative."}</p>
    </div>
    <div className="model-output">
      <ActivationPlot a={a} b={b} />
      <div className="product-bar" aria-hidden><span style={{width: model.fractionA*100+"%"}} /></div>
      <div className="output-head"><strong>A {percent(model.fractionA)}%</strong><span>B {percent(1-model.fractionA)}%</span></div>
      <div className="model-values" aria-live="polite">
        <span>kA / s⁻¹<b>{readable(model.kA)}</b></span>
        <span>kB / s⁻¹<b>{readable(model.kB)}</b></span>
        <span>A / B<b>{readable(model.ratio)}</b></span>
        <span>ΔΔG‡ / kJ mol⁻¹<b>{(b-a).toFixed(1)}</b></span>
      </div>
      <code>k = (kBT/h) exp(−ΔG‡/RT)<br/>A / B = exp[(ΔG‡B − ΔG‡A)/RT]</code>
    </div>
  </div>;
}
