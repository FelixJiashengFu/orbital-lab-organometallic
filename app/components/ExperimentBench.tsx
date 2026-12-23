"use client";

import { useState } from "react";
import { EXPERIMENTS } from "../data/experiments";
import { pickText, primaryText, type Lang } from "../lib/i18n";
import { AngularLab } from "./AngularLab";
import { FieldLab } from "./FieldLab";
import { BetaLab, KineticsLab } from "./MechanismLabs";
import { IsotopeLab, SymmetryLab } from "./SpectroscopyLabs";
import { References, RelatedLesson } from "./StudyLinks";
import { rememberSelection, useLabRoute } from "./LabLink";

const MODELS = { angular: AngularLab, field: FieldLab, symmetry: SymmetryLab, isotope: IsotopeLab, beta: BetaLab, kinetics: KineticsLab };

export function ExperimentBench({ lang }: { lang: Lang }) {
  const [current, setCurrent] = useState<typeof EXPERIMENTS[number]>(EXPERIMENTS[1]);
  useLabRoute("experiment", "experiments", (_,id) => {
    const next = EXPERIMENTS.find(v=>v.id===id);
    if (!next) return false;
    setCurrent(next);
    return true;
  });
  const CurrentModel = MODELS[current.id];
  return <section className="lab workbench" id="experiments" tabIndex={-1}>
    <div className="section-head">
      <div>
        <p className="kicker">05 — {pickText(lang, { en: "Model experiments", zh: "模型实验" }, " / ")}</p>
        <h2>{lang === "zh" ? "改变条件，检验预测" : "Test a prediction"}
          {lang === "both" && <small>改变条件，检验预测</small>}
        </h2>
      </div>
      <p>{lang === "zh" ? "先预测变化方向，再一次改变一个条件。所有图形都来自注明假设的教学模型。" :
        "Predict a direction first, then change one variable. Each model states the assumptions behind its output."}</p>
    </div>
    <div className="experiment-picks" role="group" aria-label={lang === "zh" ? "选择实验" : "Choose experiment"}>
      {EXPERIMENTS.map((item,idx) => <button type="button" key={item.id} data-reveal={item === current} aria-pressed={item === current}
        onClick={()=>{ setCurrent(item); rememberSelection("experiment",item.id); }}><span>0{idx+1}</span> {primaryText(lang,item.name)}</button>)}
    </div>
    <CurrentModel lang={lang} />
    <div className="experiment-foot" key={current.id}>
      <RelatedLesson lang={lang} target={"experiment/" + current.id} />
      <References lang={lang} ids={current.sources} />
    </div>
  </section>;
}
