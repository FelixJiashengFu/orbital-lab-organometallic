"use client";

import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { COMPLEXES, type ComplexDef } from "../data/complexes";
import { PAIRS } from "../data/pairs";
import { primaryText, type Lang } from "../lib/i18n";
import { LabLink } from "./LabLink";
import { Duo } from "./StudyLinks";

export function DOrbitalMiniChart({
  complex,
  lang,
}: {
  complex: ComplexDef;
  lang: Lang;
}) {
  return (
    <div className="d-split-box">
      <div className="d-split-head">
        <span>{primaryText(lang, complex.dSplittingTitle)}</span>
        <code>{complex.dCount}</code>
      </div>
      <div className="d-levels">
        {complex.dLevels.map((lvl) => (
          <div key={lvl.label} className="d-level-row">
            <span className="d-level-lbl">{lvl.label}</span>
            <div className="d-bars">
              {(lvl.occupancy ?? Array.from({ length: lvl.orbitals }, () => lvl.electrons)).map((occupancy, idx) => (
                <span
                  key={idx}
                  className={`d-orb ${occupancy > 0 ? "filled" : "empty"}`}
                  title={occupancy === 2 ? "2e⁻ (↑↓)" : occupancy === 1 ? "1e⁻ (↑)" : "0e⁻ (empty)"}
                >
                  {occupancy === 2 ? "⇅" : occupancy === 1 ? "↑" : ""}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ComparisonControls({ current, lang }: { current:ComplexDef; lang:Lang }) {
  const zh = lang === "zh";
  const pair = PAIRS.find(p=>p.ids.includes(current.id))!;
  const suggested = pair.ids.find(id=>id!==current.id)!;
  const [second,setSecond] = useState(suggested);
  const other = COMPLEXES.find(c=>c.id===second)!;
  return <>
    <div className="pair-chooser">
      <label>
        {zh?"与下列配合物比较":"Compare with"}
        <select value={other.id} onChange={e=>setSecond(e.target.value)}>
          {COMPLEXES.filter(c=>c.id!==current.id).map(c=>
            <option key={c.id} value={c.id}>{primaryText(lang,c.name)} · {c.formula}</option>)}
        </select>
      </label>
      <button type="button" disabled={second===suggested} onClick={()=>setSecond(suggested)}>{zh?"恢复推荐对照":"Suggested partner"}</button>
    </div>
    <div className="pair-columns">
      {[current,other].map((c,i)=><article key={c.id}>
        <h4>{primaryText(lang,c.name)} <code>{c.formula}</code></h4>
        <div className="pair-numbers">
          <b>{c.metal}({c.oxidation})</b><b>{c.dCount}</b>
          <b>{c.electrons}e⁻{c.perMetal ? " / "+c.metal : ""}</b>
          <span>{primaryText(lang,c.geometry)}</span>
        </div>
        <DOrbitalMiniChart complex={c} lang={lang} />
        <p>{primaryText(lang,c.ionicBreakdown)}</p>
        <p>{primaryText(lang,c.spectroscopy)}</p>
        {i===1 && <LabLink className="related-lesson" to={"complex/"+c.id}>
          <ArrowLeftRight size={14} /> {zh?"切换到这个三维模型":"Show this 3D model"}
        </LabLink>}
      </article>)}
    </div>
    {other.id===suggested && <p className="pair-conclusion">
      <Duo text={pair.conclusion} lang={lang} />
    </p>}
    <small>{zh?"各图独立排列，仅用于比较占据。行距不代表实验能隙。双核体系的计数按单个金属列出。" :
      "The two diagrams show occupations on independent scales. Row spacing is schematic. Dinuclear counts are per metal."}</small>
  </>;
}

export function AtlasComparison({ current,lang }: {current:ComplexDef; lang:Lang}) {
  const pair = PAIRS.find(p=>p.ids.includes(current.id));
  if(!pair) return null;
  return <details className="compare-atlas">
    <summary>{lang==="zh"?"并排比较":"Compare complexes"} · {primaryText(lang,pair.focus)}</summary>
    <ComparisonControls key={current.id} current={current} lang={lang} />
  </details>;
}
