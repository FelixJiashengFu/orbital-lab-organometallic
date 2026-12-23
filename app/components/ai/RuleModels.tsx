"use client";

import { useMemo, useState } from "react";
import { countExperiment, type CountFeatures } from "../../lib/ai/regression";
import { spinTree, type SpinFeature } from "../../lib/ai/classification";
import { Choose, fmt, Metrics, Predictions, Selector, Slider, pct } from "./Controls";
import { LabLink } from "../LabLink";
import type { Lang } from "../../lib/i18n";

export function CountingModel({lang}:{lang:Lang}) {
  const zh=lang==="zh";
  const [mode,setMode]=useState<CountFeatures>("count");
  const [index,setIndex]=useState(0);
  const {points,mae,rmse}=useMemo(()=>countExperiment(mode),[mode]);
  const row=points[index];
  const terms=mode==="count"?["g","N"]:mode==="donation"?["g","D"]:["g","D","Q","B"];
  return <>
    <div className="ml-controls">
      <Choose<CountFeatures> label={zh?"提供给模型的输入":"Model inputs"} value={mode} onChange={setMode}
        options={[["count",zh?"只数配体":"Count ligands"],["donation",zh?"考虑给电子数":"Use donation"],["full",zh?"加电荷与金属键":"Add Q and M–M"]]} />
      <Selector label={zh?"留出样本":"Held-out example"} value={index} onChange={v=>setIndex(+v)}>
        {points.map((p,i)=><option key={p.complex.id} value={i}>{i+1} · {p.complex.formula}{p.complex.perMetal?" / "+p.complex.metal:""}</option>)}
      </Selector>
      <table className="ml-input-table">
        <thead><tr><th>{zh?"变量":"Input"}</th><th>{zh?"取值":"Value"}</th><th>{zh?"拟合权重":"Weight"}</th></tr></thead>
        <tbody>
          <tr><td>{zh?"截距 b":"Intercept b"}</td><td>1</td><td>{fmt(row.intercept)}</td></tr>
          {terms.map((t,i)=><tr key={t}><td>{t} · {({g:zh?"族数":"group",N:zh?"配体数":"ligands",
            D:zh?"中性给电子数":"neutral donation",Q:zh?"总电荷":"charge",B:zh?"金属键":"M–M bonds"} as Record<string,string>)[t]}</td>
            <td>{row.x[i]}</td><td>{fmt(row.coefficients[i])}</td></tr>)}
        </tbody>
      </table>
      <p className="ml-hint">{zh?`此折用 ${row.train} 行训练。b 加上每行取值乘以相应权重即为预测值。预测保留小数，用于观察回归误差。`:
        `This fold uses ${row.train} training rows. Add the intercept and each value times its weight. Fractional estimates are kept to expose regression errors.`}</p>
      <LabLink to={"complex/"+row.complex.id} className="ml-action">{zh?"回图谱核对原始计数":"Verify this count in the atlas"} ↗</LabLink>
    </div>
    <div className="ml-screen">
      <Predictions data={points} lang={lang} labels={points.map(p=>p.complex.formula)}
        unit="e" index={index} select={setIndex}/>
      <Metrics items={[[zh?"参考":"Reference",row.actual+"e"],[zh?"预测":"Predicted",fmt(row.predicted)+"e"],
        ["MAE · 40",fmt(mae)+"e"],["RMSE · 40",fmt(rmse)+"e"]]}/>
      <p>{mode==="full"?(zh?"四个权重接近 1、1、−1、1。模型复现了中性法计数恒等式。":"Weights approach 1, 1, −1, 1. The model recovers the neutral counting identity.") :
        mode==="count"?(zh?"一个 Cp 与一个 CO 在 N 中权重相同，但中性法分别给出 5e 与 2e。":"N treats one Cp and one CO equally. In neutral counting they donate 5e and 2e respectively.") :
          (zh?"D 保留了不同配体的给电子数。再核对带电离子和双核条目，观察省略项的代价。":"D restores ligand contributions. Inspect charged ions and dimers to see the cost of the missing terms.")}</p>
      <p className="ml-legend">{zh?"多条记录会在相同坐标重叠。MAE 是平均绝对误差，RMSE 是均方根误差。":"Points can coincide. MAE is mean absolute error and RMSE is root mean squared error."}</p>
    </div>
  </>;
}

export function SpinModel({lang}:{lang:Lang}) {
  const zh=lang==="zh";
  const [feature,setFeature]=useState<SpinFeature>("ratio");
  const [weak,setWeak]=useState(false);
  const [d,setD]=useState(6);
  const [ratio,setRatio]=useState(1.3);
  const tree=spinTree(feature,weak);
  const result=tree.predict(d,ratio);
  const high=zh?"高自旋":"High spin",low=zh?"低自旋":"Low spin";
  const label=(value:boolean|null)=>value===null?(zh?"平票拒答":"Abstain"):value?low:high;
  const labelX=(x:number)=>42+340*(x-.5);
  return <>
    <div className="ml-controls">
      <Choose<SpinFeature> label={zh?"用于切分的变量":"Split feature"} value={feature} onChange={setFeature}
        options={[["d",zh?"只给 d 电子数":"d count only"],["ratio","Δₒ / P"]]} />
      <label className="ml-check"><input type="checkbox" checked={weak} onChange={e=>setWeak(e.target.checked)}/>
        {zh?"只用弱场样本训练":"Train on weak fields only"}</label>
      <Choose<number> label={zh?"测试构型":"Query configuration"} value={d} onChange={setD}
        options={[[4,"d⁴"],[5,"d⁵"],[6,"d⁶"],[7,"d⁷"]]}/>
      <Slider label="Δₒ / P" value={ratio} onChange={setRatio} min={.5} max={1.5} step={.01}/>
      <p className="ml-hint">{zh?`训练 ${tree.train.length} 个样本。阈值使加权基尼不纯度最小。没有收益时保留单叶，票数相同就拒答。` :
        `${tree.train.length} training rows. A split minimises weighted Gini impurity. Without a gain the tree stays a single leaf. Ties abstain.`}</p>
    </div>
    <div className="ml-screen">
      <figure className="ml-figure"><figcaption>{zh?"训练标签与查询位置":"Training labels and query"}<strong>{result.formula} · {ratio.toFixed(2)}</strong></figcaption>
        <svg viewBox="0 0 420 207" role="img" aria-label={zh?"四种 d 电子数的高低自旋训练样本":"Training spin labels vs field strength"}>
          <path d="M42 165H382" className="ml-gridline"/>
          {[4,5,6,7].map(n=><g key={n}>
            <text x={10} y={46+(n-4)*32}>d{n}</text>
            {tree.train.filter(r=>r.d===n).map(r=>r.low?
              <rect key={r.ratio} x={labelX(r.ratio)-5} y={37+(n-4)*32} width="10" height="10" fill="#ffae8b"/>:
              <circle key={r.ratio} cx={labelX(r.ratio)} cy={42+(n-4)*32} r="5" fill="#a4e8db"/>)}
          </g>)}
          {tree.threshold!==null && <path d={`M${labelX(tree.threshold)} 20V163`} stroke="#d8fa7c" strokeDasharray="5 5" />}
          <circle cx={labelX(ratio)} cy={42+(d-4)*32} r="10" fill="none" stroke="#d8fa7c" strokeWidth="2.8"/>
          {[.5,.75,1,1.25,1.5].map(n=><text key={n} x={labelX(n)} y="182" textAnchor="middle">{n}</text>)}
          <text x="212" y="204" textAnchor="middle">Δₒ / P</text>
        </svg>
        <p className="ml-legend">● {high}　■ {low}　◎ {zh?"查询点":"query"} · {zh?"图的横轴为 Δₒ/P":"x-axis = Δₒ/P"}</p>
      </figure>
      <Metrics items={[[zh?"模型判断":"Prediction",label(result.predicted)],
        [zh?"规则参照":"Rule",result.actual===null?(zh?"简化能量相同":"Energy tie"):label(result.actual)],
        [zh?"低自旋票":"Low-spin votes",pct(result.fraction)],
        [zh?"切分阈值":"Threshold",tree.threshold??"—"]]}/>
      <p>{zh?`32 条独立网格测试中，答对 ${tree.correct} 条、拒答 ${tree.skipped} 条。当前叶有 ${result.size} 条训练记录。`:
        `Of 32 separate test points, ${tree.correct} correct and ${tree.skipped} abstentions. The selected leaf contains ${result.size} training rows.`}</p>
      {result.outside && <p className="ml-alert">{zh?"查询的 Δₒ/P 超出了训练范围。":"The requested Δₒ/P is outside the training range."}</p>}
    </div>
  </>;
}
