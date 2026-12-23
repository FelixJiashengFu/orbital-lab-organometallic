"use client";

import { useState } from "react";
import { CO_SYMMETRY } from "../data/experiments";
import { carbonylMode } from "../lib/models";
import type { Lang } from "../lib/i18n";
import { PointGroup } from "../lib/pointGroup";
import { Destinations, Duo } from "./StudyLinks";

export function SymmetryLab({ lang }: {lang: Lang}) {
  const zh = lang === "zh";
  const [idx,setIdx] = useState(3);
  const sample = CO_SYMMETRY[idx];
  const n = sample.modes.reduce((s,m) => s + m.dimension, 0);
  return <div className="experiment">
    <div className="model-controls">
      <h3><Duo lang={lang} text={{en:"Count modes and bands", zh:"从简正模式数到光谱峰数"}} /></h3>
      <p>{zh ? "切换配位骨架，分开数四件事。每条 CO 键提供一个伸缩坐标，简并的坐标会共享频率。"
        : "Compare skeletons. Each CO bond supplies one stretching coordinate. Degenerate coordinates share one frequency."}</p>
      <div className="option-row">
        {CO_SYMMETRY.map((c,i) => <button type="button" key={c.complex} aria-pressed={i === idx}
          onClick={() => setIdx(i)}>{c.formula}</button>)}
      </div>
      <p className="model-note">{zh ? "采用理想局部对称性，仅数 CO 基频。不计偶然重叠、晶格效应、同位素分裂或取代基降对称。NMR 列只数静态环境。"
        : "Ideal local symmetry and CO fundamentals only. Excludes accidental overlap, lattice effects, isotope splitting and substituent distortions. NMR counts static environments."}</p>
      <Destinations lang={lang} targets={["complex/"+sample.complex]} />
    </div>
    <div className="model-output" aria-live="polite">
      <div className="output-head"><strong>{sample.formula}</strong><PointGroup value={sample.pg} /></div>
      <code>Γ(CO) = {sample.modes.map(m => m.symbol).join(" + ")}</code>
      <table className="mode-table">
        <thead><tr>
          <th>{zh ? "模式" : "Mode"}</th><th>{zh ? "简并度" : "Degeneracy"}</th>
          <th>IR</th><th>{zh ? "拉曼" : "Raman"}</th>
        </tr></thead>
        <tbody>{sample.modes.map((m,i) => <tr key={i}>
          <th scope="row">{m.symbol}</th>
          <td><span className="degeneracy" aria-hidden>{Array.from({length:m.dimension},(_,j)=><i key={j} />)}</span> {m.dimension}</td>
          {[m.ir,m.raman].map((yes,j) => <td key={j} className={yes?"allowed":""}>{yes ? (zh?"允许":"yes") : (zh?"禁阻":"no")}</td>)}
        </tr>)}</tbody>
      </table>
      <div className="model-values">
        <span>{zh ? "伸缩坐标" : "Stretches"}<b>{n}</b></span>
        <span>{zh ? "红外频率" : "IR bands"}<b>{sample.modes.filter(m=>m.ir).length}</b></span>
        <span>{zh ? "拉曼频率" : "Raman bands"}<b>{sample.modes.filter(m=>m.raman).length}</b></span>
        <span>¹³C NMR<b>{sample.sites.length}</b></span>
      </div>
      <p><Duo lang={lang} text={sample.note} /></p>
    </div>
  </div>;
}

function BandShift({ start, end, name }: {start: number; end: number; name: string}) {
  const left = start + 50;
  const scale = (n:number) => 28 + (left - n) / 200 * 370;
  const trace = (peak: number, y:number) => Array.from({length:241}, (_,i) => {
    const n = left - 200 * i / 240;
    return [scale(n).toFixed(2), (y - Math.exp(-((n-peak)**2)/70)*48).toFixed(2)].join(",");
  }).join(" ");
  return <svg className="band-shift" viewBox="0 0 422 232" role="img" aria-label={`¹²C¹⁶O ${start}, ${name} ${end.toFixed(1)} cm⁻¹`}>
    {[start,end].map((n,i)=><g key={i} transform={`translate(0 ${i*86})`} fill={i?"#d8fa7c":"#b4e3d3"}>
      <text x={28} y={17} fontSize={13}>{i ? name : "¹²C¹⁶O"}</text>
      <polyline points={trace(n,82)} stroke="currentColor" className={i?"shifted":"original"} fill="none" strokeWidth="2.5"/>
      <text x={scale(n)} y={24} textAnchor="middle" fontSize="14">{n.toFixed(1)}</text>
    </g>)}
    {Array.from({length:5},(_,i)=><g key={i}>
      <path d={`M${28 + 92.5*i},180v6`} stroke="#98beb2" />
      <text x={28 + 92.5*i} y={202} fill="currentColor" fontSize={12} textAnchor="middle">{left-i*50}</text>
    </g>)}
    <text x={213} y={223} textAnchor="middle" fontSize="12" fill="currentColor">ν̃ / cm⁻¹</text>
  </svg>;
}

export function IsotopeLab({ lang }: { lang: Lang }) {
  const zh = lang === "zh";
  const [start,setStart] = useState(2000);
  const [isotope,setIsotope] = useState(1);
  const masses = [[12,16],[13,16],[12,18],[13,18]] as const;
  const names = ["¹²C¹⁶O","¹³C¹⁶O","¹²C¹⁸O","¹³C¹⁸O"];
  const model = carbonylMode(start,masses[isotope][0],masses[isotope][1]);
  return <div className="experiment">
    <div className="model-controls">
      <h3><Duo lang={lang} text={{en:"Change the mass, hold the bond fixed", zh:"只改变质量，保持力常数不变"}} /></h3>
      <p>{zh ? "选一个 ¹²C¹⁶O 参考伸缩波数，再替换碳或氧的同位素。两条模拟吸收曲线使用相同的力常数。"
        : "Choose a reference ¹²C¹⁶O wavenumber, then substitute carbon or oxygen. Both illustrative absorption traces use the same force constant."}</p>
      <label className="range-label">
        <span>{zh ? "参考峰" : "Reference"}<b>{start} cm⁻¹</b></span>
        <input type="range" min={1700} max={2250} step={1} value={start} onChange={e=>setStart(+e.target.value)} />
      </label>
      <div className="option-row">{[1860,2000,2090,2143].map(n=>
        <button type="button" key={n} aria-pressed={n===start} onClick={()=>setStart(n)}>{n}</button>)}</div>
      <div className="option-row">{names.map((name,i)=>
        <button type="button" key={name} aria-pressed={isotope===i} onClick={()=>setIsotope(i)}>{name}</button>)}</div>
      <p className="model-note">{zh ? "使用整数质量数与双原子谐振子近似。未考虑振动耦合或非谐性。峰形与强度是示意。"
        : "Nominal masses and a local diatomic harmonic oscillator. Coupling and anharmonicity are omitted. Line shapes and intensities are illustrative."}</p>
    </div>
    <div className="model-output">
      <BandShift start={start} end={model.shifted} name={names[isotope]} />
      <div className="model-values" aria-live="polite">
        <span>μ<b>{model.reducedMass.toFixed(3)} u</b></span>
        <span>k<b>{model.force.toFixed(0)} N/m</b></span>
        <span>ν̃ / cm⁻¹<b>{model.shifted.toFixed(1)}</b></span>
        <span>Δν̃ / cm⁻¹<b>{model.delta.toFixed(1)}</b></span>
      </div>
      <code>ν̃′ = {start} × √(6.857 / {model.reducedMass.toFixed(3)})</code>
      <p>{zh ? "μ 为约化质量，k 为由参考峰反算的有效力常数。向右移动表示波数降低。" :
        "μ is the reduced mass. The reference band sets the effective force constant k. Moving right means a lower wavenumber."}</p>
    </div>
  </div>;
}
