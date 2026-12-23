"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { formatSubscriptNumber } from "../lib/chemistry";
import { fieldModel, type FieldShape } from "../lib/models";
import { pickText, type Lang } from "../lib/i18n";
import { LabLink } from "./LabLink";
import { Duo } from "./StudyLinks";

export function OrbitalDiagram({ d, shape, low, lang }: { d: number; shape: FieldShape; low: boolean; lang: Lang }) {
  const state = fieldModel(d, shape, low);
  const { levels } = state;
  const label = levels.map(l => l.label + " " + l.occupation.join(", ")).join(". ");
  return <svg className="field-diagram" viewBox="0 0 420 216" role="img"
    aria-label={(lang === "zh" ? "从高到低各轨道占据 " : "Occupancy, high to low. ") + label}>
    <path d="M20 193 V19 l-4 7 M20 19 l4 7" stroke="currentColor" strokeWidth="1.3" fill="none" opacity=".65" />
    <text x="15" y="13" fontSize="11" fill="currentColor">E</text>
    {levels.length === 2 && <g>
      <path d="M43 116 H385" stroke="currentColor" strokeDasharray="3 5" opacity=".32" />
      <path d={low && shape === "oct" ? "M357 46 h8 M361 46 V163 M357 163 h8" :
        shape === "tet" ? "M357 84 h8 M361 84 V164 M357 164 h8" : "M357 74 h8 M361 74 V144 M357 144 h8"}
        stroke="currentColor" fill="none" strokeWidth="1.3" opacity=".76" />
      <text x="371" y="111" className="gap-label" fill="currentColor">{shape === "tet" ? "Δₜ" : "Δₒ"}</text>
    </g>}
    {levels.map((l,i) => {
      const y = shape === "square" ? 43 + i * 48 : shape === "tet" ? (i ? 164 : 84) :
        low ? (i ? 163 : 46) : (i ? 144 : 74);
      const n = l.occupation.reduce<number>((total, v) => total + v, 0);
      return <g key={l.label}>
        <text x="40" y={y-6} fontSize={shape === "square" ? 12 : 16} fill="currentColor">{l.label.replace("e_g","eɡ")}</text>
        {l.occupation.map((occ, j) => {
          const x = 234 + (j - (l.occupation.length - 1)/2) * 69;
          return <g key={j} transform={`translate(${x} ${y})`}>
            <line x1="-25" x2="25" y1="0" y2="0" stroke="currentColor" strokeWidth="2.7" />
            {occ > 0 && <path d="M-7 -5 V-32 l-5 8 M-7 -32 l5 8" strokeWidth="2.6" fill="none"
              strokeLinecap="round" className={occ === 1 ? "single-arrow" : "pair-arrow"} />}
            {occ === 2 && <path d="M7 -32 V-5 l-5 -8 M7 -5 l5 -8" strokeWidth="2.6" fill="none"
              strokeLinecap="round" className="pair-arrow" />}
          </g>;
        })}
        <text x={shape === "square" ? 369 : 94} y={y-7} fontSize="13" fill="currentColor">{n}e</text>
      </g>;
    })}
    {shape !== "square" && <text x="230" y="204" textAnchor="middle" fontSize="12" fill="currentColor" opacity=".85">
      {lang === "zh" ? "虚线表示能量重心" : "Dashed line · barycentre"}
    </text>}
  </svg>;
}

export function FieldPreview({ lang }: {lang: Lang}) {
  const [low, setLow] = useState(false);
  const zh = lang === "zh";
  const field = fieldModel(6, "oct", low);
  return <div className="field-preview">
    <div className="preview-heading"><span>Fe(II) · d⁶ · 18e</span>
      <span>{zh ? "切换配体" : "Switch ligands"}</span>
    </div>
    <h2>{zh ? "同为 18e，磁性一样吗？" : "Same count. Same spin?"}</h2>
    <div className="preview-toggle">
      {["[Fe(H₂O)₆]²⁺", "[Fe(CN)₆]⁴⁻"].map((label, i) =>
        <button type="button" key={label} aria-pressed={low === !!i} onClick={() => setLow(!!i)}>{label}</button>)}
    </div>
    <OrbitalDiagram d={6} low={low} shape="oct" lang={lang} />
    <div className="preview-tally" aria-live="polite">
      <strong>{field.unpaired} {zh ? "个未成对电子" : "unpaired"}</strong>
      <span>{low ? (zh ? "低自旋 · 抗磁性" : "Low spin · diamagnetic") : (zh ? "高自旋 · 顺磁性" : "High spin · paramagnetic")}</span>
    </div>
    <LabLink to="lesson/spin">{pickText(lang, {en:"Explain the difference", zh:"为什么不同？"})} <ArrowRight size={15} /></LabLink>
  </div>;
}

const cases = [
  { formula: "[Fe(H₂O)₆]²⁺", d: 6, shape: "oct", low: false },
  { formula: "[Fe(CN)₆]⁴⁻", d: 6, shape: "oct", low: true },
  { formula: "[NiCl₄]²⁻", d: 8, shape: "tet", low: false },
  { formula: "[Ni(CN)₄]²⁻", d: 8, shape: "square", low: true },
  { formula: "Cu²⁺ · Oₕ", d: 9, shape: "oct", low: false },
] as const;

export function FieldLab({ lang }: {lang: Lang}) {
  const zh = lang === "zh";
  const [d,setD] = useState(6);
  const [shape,setShape] = useState<FieldShape>("oct");
  const [low,setLow] = useState(false);
  const state = fieldModel(d, shape, low);
  const toggle = d >= 4 && d <= 7 && shape === "oct";
  const unit = shape === "oct" ? "Δₒ" : "Δₜ";
  const lower = state.levels.at(-1)!.occupation.reduce<number>((s,n) => s+n, 0);
  return <div className="experiment">
    <div className="model-controls">
      <h3><Duo lang={lang} text={{en:"Fill the five d orbitals", zh:"给五条 d 轨道排电子"}} /></h3>
      <p>{zh ? "选一个配合物作起点，再改变构型、d 电子数或配体场，观察能量和磁性。" :
        "Choose a starting complex. Change geometry, d count or field strength and compare the occupations."}</p>
      <div className="option-row">
        {cases.map(c => <button type="button" key={c.formula}
          aria-pressed={c.d === d && c.shape === shape && (c.low === low || !toggle)}
          onClick={() => { setD(c.d); setShape(c.shape); setLow(c.low); }}>{c.formula}</button>)}
      </div>
      <label className="range-label">
        <span>{zh ? "d 电子数" : "d electrons"} <b>d{formatSubscriptNumber(d)}</b></span>
        <input type="range" min="0" max="10" step="1" value={d} onChange={e=>setD(+e.target.value)} />
      </label>
      <div className="option-row">
        {(["oct","tet","square"] as const).map((id,i)=><button type="button" key={id} aria-pressed={id===shape}
          onClick={() => setShape(id)}>{(zh ? ["八面体","四面体","平面四方"] : ["Octahedral","Tetrahedral","Square planar"])[i]}</button>)}
      </div>
      {shape === "oct" && <div className="option-row">
        <button type="button" aria-pressed={!low} onClick={()=>setLow(false)}>{zh?"弱场":"Weak field"} · Δₒ &lt; P</button>
        <button type="button" aria-pressed={low} onClick={()=>setLow(true)}>{zh?"强场":"Strong field"} · Δₒ &gt; P</button>
      </div>}
      <p className="model-note">{shape === "square"
        ? (zh ? "采用强分裂的平面四方极限。中间能级顺序可能改变，未指定能隙，因此不计算 CFSE。" : "Strong-splitting square-planar limit. Inner levels may reorder. CFSE is omitted because the gaps are unspecified.")
        : shape === "tet"
          ? (zh ? "取常见四面体高自旋极限。Δₜ 与 Δₒ 是不同的能量尺度。" : "Common high-spin tetrahedral limit. Δₜ and Δₒ are different energy scales.")
          : toggle
            ? (zh ? "P 是电子成对代价。此图比较两种极限，未模拟热诱导自旋交叉。" : "P is the pairing penalty. This compares two limits without modelling a thermal crossover.")
            : (zh ? "在八面体模型中，只有 d⁴ 至 d⁷ 的占据会随高低自旋选择而改变。" : "Only d⁴ through d⁷ change occupation between these octahedral limits.")}</p>
    </div>
    <div className="model-output">
      <OrbitalDiagram shape={shape} d={d} low={low} lang={lang} />
      <div className="model-values" aria-live="polite">
        <span>{zh ? "未成对" : "Unpaired"}<b>{state.unpaired}</b></span>
        <span>{zh ? "纯自旋磁矩" : "Spin-only μ"}<b>{state.moment.toFixed(2)} μB</b></span>
        <span>CFSE<b>{state.cfse === null ? "—" : state.cfse.toFixed(1) + unit}</b></span>
        <span>{zh ? "额外成对代价" : "Extra pairing"}<b>{state.extraPairs}P</b></span>
      </div>
      {state.cfse !== null && <code>{lower} × ({shape === "oct" ? "−0.4" : "−0.6"}) + {d-lower} × {shape === "oct" ? "0.6" : "0.4"} = {state.cfse.toFixed(1)} ({unit})</code>}
      <p>{zh ? "μ/μB = √[u(u+2)]，u 为未成对电子数。CFSE 以重心为零，成对项以自由离子的高自旋排布为参照。" :
        "μ/μB = √[u(u+2)] for u unpaired electrons. CFSE is relative to the barycentre. Extra pairs are counted against the high-spin free-ion reference."}</p>
      {state.strongJT && <strong>{zh ? "eɡ 占据不均，可能有较强的 Jahn–Teller 畸变。" : "Uneven eɡ occupancy can drive a strong Jahn–Teller distortion."}</strong>}
    </div>
  </div>;
}
