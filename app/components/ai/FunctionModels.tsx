"use client";

import { useState } from "react";
import { ORBITALS } from "../../lib/angular";
import { orbitalExperiment, rateExperiment, type OrbitalBasis, type RateFeatures } from "../../lib/ai/regression";
import type { Lang } from "../../lib/i18n";
import { LabLink } from "../LabLink";
import { Choose, Metrics, Slider, fmt } from "./Controls";

export function RateModel({lang}:{lang:Lang}) {
  const zh=lang==="zh";
  const [mode,setMode]=useState<RateFeatures>("temperature");
  const [noise,setNoise]=useState(0);
  const [outside,setOutside]=useState(true);
  const fit=rateExperiment(mode,noise,outside);
  const ys=fit.points.flatMap(p=>[p.actual,p.label,p.predicted]);
  const lo=Math.min(...ys)-.5, hi=Math.max(...ys)+.5;
  const x=(t:number)=>48+348*(t-270)/110;
  const y=(lnK:number)=>212-178*(lnK-lo)/(hi-lo);
  const line=Array.from({length:111},(_,i)=>[x(270+i),y(fit.predict(270+i))].join(",")).join(" ");
  return <>
    <div className="ml-controls">
      <Choose<RateFeatures> label={zh?"拟合坐标":"Fit coordinates"} value={mode} onChange={setMode} options={[
        ["temperature","ln k ∼ T"],["eyring","ln(k/T) ∼ 1000/T"]]} />
      <label className="ml-check"><input type="checkbox" checked={outside} onChange={e=>setOutside(e.target.checked)}/>
        {zh?"用最高三个温度测试外推":"Hold out the three hottest temperatures"}</label>
      <Slider label={zh?"训练 ln k 的扰动幅度":"Training perturbation in ln k"} min={0} max={.8} step={.05} value={noise} onChange={setNoise}/>
      <p className="ml-hint">{zh?"扰动序列固定，以便公平比较。两条模型都用九个温度拟合，三个干净的测试点只用于评估。":
        "The perturbation sequence is fixed for comparison. Both fits use nine temperatures. Three clean test values are reserved for evaluation."}</p>
      <table className="ml-input-table"><thead><tr><th>T / K</th><th>{zh?"参考 ln k":"True ln k"}</th><th>{zh?"预测 ln k":"Fitted ln k"}</th></tr></thead>
        <tbody>{fit.points.filter(p=>p.held).map(p=><tr key={p.t}><td>{p.t}</td><td>{fmt(p.actual)}</td><td>{fmt(p.predicted)}</td></tr>)}</tbody></table>
      <LabLink to="experiment/kinetics" className="ml-action">{zh?"回到竞争速率实验":"Compare competing rates"} ↗</LabLink>
    </div>
    <div className="ml-screen">
      <figure className="ml-figure">
        <figcaption>{zh?"还原到相同坐标":"A common evaluation scale"}<strong>{outside?(zh?"外推":"Extrapolation"):(zh?"插值":"Interpolation")}</strong></figcaption>
        <svg viewBox="0 0 424 251" role="img" aria-label={zh?"预测对数速率与温度":"Predicted log rates against temperature"}>
          <text x={48} y={17}>ln(k / s⁻¹)</text>
          {[0,1,2,3,4].map(i=>{
            const v=lo+(hi-lo)*i/4;
            return <g key={i}><text x="40" textAnchor="end" y={y(v)+4}>{fmt(v,1)}</text>
              <path className="ml-gridline" d={`M48 ${y(v)}H397`}/></g>;
          })}
          {outside && <rect x={x(355)} width={x(380)-x(355)} y={34} height={178} fill="#ffad85" opacity={.10}/>}
          <polyline points={line} fill="none" stroke="#d8fa7c" strokeWidth={2.6}/>
          {fit.points.map((p,i)=><g key={p.t}>
            {(i%2===0||i===11) && <text x={x(p.t)} y={229} textAnchor="middle">{p.t}</text>}
            {p.held?<><line x1={x(p.t)} x2={x(p.t)} y1={y(p.actual)} y2={y(p.predicted)} stroke="#ffb199" strokeWidth={2}/>
              <rect x={x(p.t)-4} y={y(p.actual)-4} width={8} height={8} fill="#ffb199"/></>
              :<circle cx={x(p.t)} cy={y(p.label)} r={4} fill="#a0ddd1" stroke="#10231e"/>}
          </g>)}
          <text x={221} y={247} textAnchor="middle">T / K</text>
        </svg>
        <p className="ml-legend">{zh?"● 训练值　■ 测试参考值　实线为拟合曲线":"● training data　■ test references　solid line = fit"}</p>
      </figure>
      <Metrics items={[["MAE (ln k)",fmt(fit.mae,4)],["RMSE (ln k)",fmt(fit.rmse,4)],
        ["ΔH‡ · kJ/mol",fit.estimates?fmt(fit.estimates.enthalpy,2):"—"],
        ["ΔS‡ · J/(mol K)",fit.estimates?fmt(fit.estimates.entropy,2):"—"]]}/>
      <p>{fit.estimates ? (zh?"艾林斜率与截距可分别给出活化焓和活化熵。检查训练扰动对两者的影响。":
        "The Eyring slope and intercept give activation enthalpy and entropy. Compare their sensitivity to training noise.") :
        (zh?"直接拟合 ln k 对 T 的直线。这里的斜率与截距不能代入艾林参数公式。":
        "A straight line in ln k versus T has no direct Eyring slope or intercept interpretation.")}</p>
    </div>
  </>;
}

export function SymmetryModel({lang}:{lang:Lang}) {
  const zh=lang==="zh";
  const [idx,setIdx]=useState(0);
  const [basis,setBasis]=useState<OrbitalBasis>("folded");
  const [hemisphere,setHemisphere]=useState(false);
  const fit=orbitalExperiment(idx,basis,hemisphere);
  const peak=Math.max(1,...fit.slice.map(p=>Math.abs(p.predicted)));
  const y=(a:number)=>130-a*91/peak;
  const x=(angle:number)=>50+346*angle/(2*Math.PI);
  const path=(key:"actual"|"predicted")=>fit.slice.map(p=>[x(p.angle),y(p[key])].join(",")).join(" ");
  const plane=idx===2 ? "yz" : idx===0||idx===3 ? "xy" : "xz";
  return <>
    <div className="ml-controls">
      <Choose<number> label={zh?"目标轨道":"Target orbital"} value={idx} onChange={setIdx}
        options={ORBITALS.map((o,i)=>[i,o.name] as const)} />
      <Choose<OrbitalBasis> label={zh?"回归基函数":"Regression basis"} value={basis} onChange={setBasis} options={[
        ["linear","x, y, z"],["folded","x², y²"],["quadratic","x², y², xy, xz, yz"]]}/>
      <label className="ml-check"><input type="checkbox" checked={hemisphere} onChange={e=>setHemisphere(e.target.checked)}/>
        {zh?"只用北半球方向训练":"Train on northern directions only"}</label>
      <p className="ml-hint">{zh?"每组基函数均加截距。测试覆盖整个球面，纵轴为带符号的角向振幅，省略共同归一化因子。":
        "Every basis includes an intercept. The test spans the sphere. Signed angular amplitudes omit a shared normalisation factor."}</p>
      <LabLink className="ml-action" to="experiment/angular">{zh?"旋转三维 d 轨道":"Rotate the 3D d orbitals"} ↗</LabLink>
    </div>
    <div className="ml-screen">
      <figure className="ml-figure">
        <figcaption>{zh?"沿大圆的带符号振幅":"Signed amplitude on a great circle"}<strong>{plane} · {ORBITALS[idx].name}</strong></figcaption>
        <svg viewBox="0 0 422 253" role="img" aria-label={zh?"参考振幅与拟合振幅":"Reference and fitted amplitudes"}>
          <text x="50" y="17">ψ ∝ {ORBITALS[idx].fn}</text>
          {[-1,-.5,0,.5,1].map(v=><g key={v}>
            <path className="ml-gridline" d={`M50 ${y(v)}H396`}/>
            <text x="41" y={y(v)+4} textAnchor="end">{v}</text>
          </g>)}
          {[0,90,180,270,360].map(v=><text key={v} x={x(v*Math.PI/180)} y={243} textAnchor="middle">{v}°</text>)}
          <polyline points={path("actual")} fill="none" stroke="#8cdacb" strokeWidth={4}/>
          <polyline points={path("predicted")} fill="none" stroke="#f5f8ae" strokeDasharray="7 5" strokeWidth={2.4}/>
        </svg>
        <p className="ml-legend">{zh?"实线为解析参考，虚线为模型预测。只看振幅平方会丢失符号。":
          "Solid = analytic reference, dashed = prediction. Squaring amplitudes discards signs."}</p>
      </figure>
      <Metrics items={[["MAE",fmt(fit.mae,4)],["RMSE",fmt(fit.rmse,4)],[zh?"训练方向":"Training",96],[zh?"测试方向":"Test",240]]}/>
      <p>{basis==="quadratic" ? (zh?"交叉项与两个坐标平方加上常数，能表示全部五条实 d 轨道的角向函数。":"The cross terms, two squares and a constant can represent all five real d angular functions.") :
        basis==="folded"?(zh?"只有坐标平方时，单轴反射前后特征相同。尝试在 dxy 与 dx²−y² 之间切换。":"Squared coordinates cannot detect a single-axis reflection. Compare dxy with dx²−y².") :
        (zh?"线性坐标无法普遍表达二次角向函数。偏向半球的训练还会改变误差分布。":"Linear coordinates cannot span the quadratic functions. Sampling one hemisphere can also bias the fit.")}</p>
    </div>
  </>;
}
