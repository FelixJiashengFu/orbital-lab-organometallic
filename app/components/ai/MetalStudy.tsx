"use client";

import { useMemo, useState } from "react";
import { MAX_EPOCHS, networkFor, type NetworkReport } from "../../lib/ai/network";
import { Download } from "lucide-react";
import { METALS, intervals, tmExperiment, type Features, type Property } from "../../lib/ai/tmqm";
import type { Lang } from "../../lib/i18n";
import { Choose, fmt, Metrics, pct, Predictions, Selector } from "./Controls";

function exportCSV(result:ReturnType<typeof tmExperiment>, target:Property, key:Features, k:number,
  excluded:boolean, level:number, radius:number | undefined, neural:NetworkReport|null) {
  const num=(x:number)=>x.toFixed(8);
  const data=[
    ["CSD","metal","unit","target","descriptors","model","epochs","min_k","neighbors","held_metal","train_n","cal_n",
      "reference","prediction","absolute_error","train_mean","coverage_target","lo","hi","covered"],
    ...result.points.map((p,i)=>{
      const prediction=neural?.points[i].predicted ?? p.predicted;
      return [
      p.row.code,p.row.metal,target==="gap"?"eV":"e",target,key,neural?"MLP":"kNN",neural?.epochs??"",neural?"":k,neural?"":p.neighbors.length,excluded?p.row.metal:"none",
      result.split.train.length,radius===undefined?0:result.errors.length,
      num(p.actual),num(prediction),num(Math.abs(p.actual-prediction)),num(result.baseline),
      ...(radius===undefined?["","","",""]:[level,num(p.predicted-radius),num(p.predicted+radius),Math.abs(p.actual-p.predicted)<=radius]),
      ];
    })
  ];
  const blob=new Blob([data.map(line=>line.join(",")).join("\r\n")+"\r\n"],{type:"text/csv;charset=utf-8"});
  const a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download=`tmQM-${result.points[0].row.metal}-${target}-${excluded?"unseen":"seen"}-${neural?"MLP"+neural.epochs:"k"+k}.csv`;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}

export function MetalStudy({lang,calibrated}:{lang:Lang; calibrated:boolean}) {
  const zh=lang==="zh";
  const [metal,setMetal]=useState("Fe");
  const [property,setProperty]=useState<Property>("charge");
  const [features,setFeatures]=useState<Features>("geometry");
  const [unseen,setUnseen]=useState(calibrated);
  const [k,setK]=useState(5);
  const [showNetwork,setNet]=useState(false);
  const [epochs,setEpochs]=useState(0);
  const [level,setLevel]=useState(.9);
  const [idx,setIdx]=useState(0);
  const result=useMemo(()=>tmExperiment(metal,unseen,features,property,k,calibrated),[metal,unseen,features,property,k,calibrated]);
  const neural=useMemo(()=>{
    if (!showNetwork || calibrated) return null;
    const net=networkFor(metal,unseen,features,property);
    if (epochs) net.advance(epochs);
    return net.report();
  },[calibrated,showNetwork,metal,unseen,features,property,epochs]);
  const {points,errors,split}=result;
  const displayed=neural??result;
  const interval=calibrated ? intervals(errors,points,level):undefined;
  const unit=property==="gap"?"eV":"e";
  const p=points[idx];
  const prediction=displayed.points[idx].predicted;
  const ref=zh?"参考":"Reference";
  const calc=zh?"预测":"Prediction";
  return <>
    <div className="ml-controls">
      {!calibrated && <Choose<"knn"|"mlp"> label={zh?"比较算法":"Compare algorithms"} value={showNetwork?"mlp":"knn"}
        onChange={v=>setNet(v==="mlp")} options={[["knn",zh?"近邻回归":"k neighbours"],["mlp",zh?"训练神经网络":"Train a neural net"]]} />}
      <Choose<Property> label={zh?"预测目标":"Target"} value={property} onChange={setProperty}
        options={[["charge",zh?"金属自然电荷":"Metal natural charge"],["gap","HOMO–LUMO "+(zh?"能隙":"gap")]]} />
      <div className="ml-select-row">
        <Selector label={zh?"测试金属":"Test metal"} value={metal} onChange={v=>{setMetal(v);setIdx(0);}}>
          {METALS.map(m=><option key={m}>{m}</option>)}
        </Selector>
        <Selector label={zh?"近邻数 k":"Neighbours k"} value={k} onChange={v=>setK(+v)}>
          {[1,3,5,9,15].map(v=><option key={v}>{v}</option>)}
        </Selector>
      </div>
      <Choose<Features> label={zh?"模型能看到什么？":"Feature set"} value={features} onChange={setFeatures}
        options={[["identity",zh?"金属与电荷":"Metal + charge"],["environment",zh?"加邻域组成":"+ environment"],["geometry",zh?"再加距离":"+ distances"]]} />
      <p className="ml-hint">{features==="identity" ? (zh?"族、周期、配合物总电荷，共 3 维。":"3 inputs. Group, period and net charge.")
        : (zh?"加上数据集的金属节点度、除中心金属外的重原子数，以及最近四个非氢原子的 C、N、O、P、S、卤素计数。":"Add metal node degree, heavy atom count excluding the centre and C/N/O/P/S/halogen counts among the four nearest non-H atoms.")
          + (features==="geometry"?(zh?"另加入这四个距离（Å）。":" Include all four distances (Å)."):"")}</p>
      <label className="ml-check">
        <input type="checkbox" checked={unseen} onChange={e=>setUnseen(e.target.checked)} />
        {zh?`整组排除 ${metal} 的训练与校准记录`:`Exclude ${metal} from training and calibration`}
      </label>
      {calibrated && <Choose<number> label={zh?"目标边际覆盖率":"Target marginal coverage"} value={level} onChange={setLevel}
        options={[[.8,"80%"],[.9,"90%"],[.95,"95%"]]} />}
      {neural && <>
        <Choose<number> label={zh?"从固定初始权重训练到第几轮？":"Train from a fixed seed to epoch"} value={epochs} onChange={setEpochs}
          options={[[0,zh?"初始化":"Reset"],[1,"1"],[10,"10"],[30,"30"],[60,"60"],[MAX_EPOCHS,"120"]]} />
        <div className="ml-current ml-training">
          <strong>{neural.dim} → 12 → 1 · {neural.count} {zh?"个参数":"parameters"}</strong>
          {epochs>0 && <svg viewBox="0 0 304 72" role="img" aria-label={zh?"训练集 RMSE 随轮数变化":"Training RMSE by epoch"}>
            <path d="M4 5V65H300" fill="none" stroke="#96b9a7" />
            <polyline points={neural.history.map((v,i)=>(4+296*i/epochs)+","+(64-58*v/Math.max(...neural.history))).join(" ")}
              fill="none" stroke="#28624f" strokeWidth={2.4}/>
          </svg>}
          <p>{zh?"训练 RMSE":"Train RMSE"} · {fmt(neural.history[0])} → {fmt(neural.trainRMSE)} {unit}</p>
          <p>{epochs===0?(zh?"当前只初始化权重，尚未训练。":"Initial weights only. No training yet."):
            (zh?"tanh 隐藏层，Adam 全批量训练。k 只影响对照模型。":"One tanh hidden layer, full-batch Adam. k only affects the comparison.")}</p>
        </div>
      </>}
      <p className="ml-hint">{zh?`训练 ${split.train.length} · ${calibrated?"校准 "+errors.length+" · ":""}固定测试 ${metal} × 24`:
        `${split.train.length} train · ${calibrated?errors.length+" calibration · ":""}24 fixed ${metal} test rows`}</p>
      <Selector label={zh?"检查测试样本":"Inspect a test row"} value={idx} onChange={v=>setIdx(+v)}>
        {points.map((pt,i)=><option value={i} key={pt.row.code}>{i+1} · {pt.row.code} · {pt.row.formula}</option>)}
      </Selector>
      <button type="button" className="ml-download" onClick={()=>exportCSV(result,property,features,k,unseen,level,interval?.radius,neural)}>
        <Download size={15} aria-hidden/>{zh?"导出 24 条预测 CSV":"Export 24 predictions as CSV"}
      </button>
    </div>
    <div className="ml-screen">
      <Predictions data={displayed.points} lang={lang} unit={unit} labels={points.map(m=>m.row.code)}
        index={idx} select={setIdx} radius={interval?.radius}/>
      <Metrics items={interval ? [
        [zh?"实际覆盖":"Observed",pct(interval.coverage)],
        [zh?"命中":"Hits",interval.hits+"/24"],
        [zh?"区间半宽":"Half-width",fmt(interval.radius)+" "+unit],
        [zh?"校准排序":"Rank",interval.rank+"/"+errors.length],
      ] : neural ? [
        ["MLP · MAE",fmt(neural.mae)+" "+unit],["MLP · RMSE",fmt(neural.rmse)+" "+unit],
        ["kNN · MAE",fmt(result.mae)+" "+unit],["kNN · RMSE",fmt(result.rmse)+" "+unit],
      ] : [
        ["MAE",fmt(result.mae)+" "+unit],["RMSE",fmt(result.rmse)+" "+unit],
        [zh?"均值基线 MAE":"Mean baseline MAE",fmt(result.baselineMAE)+" "+unit],
        [zh?"平均偏差":"Mean bias",fmt(result.bias)+" "+unit],
      ]}/>
      <div className="ml-readout" role="status">
        <b>{p.row.formula} · q = {p.row.q}</b>
        <p>{ref} {fmt(p.actual,4)} {unit} · {calc} {fmt(prediction,4)} {unit}</p>
        {interval && <p>[{fmt(p.predicted-interval.radius)}, {fmt(p.predicted+interval.radius)}] {unit} · {interval.included[idx]?(zh?"命中":"covered"):(zh?"未命中":"missed")}</p>}
        <p>{zh?"最近四个非氢原子":"Nearest non-H distances"} · {p.row.distances.map(x=>x.toFixed(2)).join(" / ")} Å</p>
      </div>
      {neural && <p className="ml-legend">{zh?"图表中 MLP 指当前网络在 24 条留出数据上的结果。切换轮数使用同一初始化。不要用测试集挑最佳轮数。":"MLP results use the same 24 test rows at every checkpoint. Test errors are for illustration. Use a separate validation set to select an epoch."}</p>}
      <details className="ml-neighbors">
        <summary>kNN · {zh?"展开实际近邻（含并列）":"View neighbours including ties"} · {p.neighbors.length}</summary>
        <div className="ml-scroll">
          <table><thead><tr><th>CSD</th><th>{zh?"化学式":"Formula"}</th><th>{zh?"距离":"Distance"}</th><th>{ref} / {unit}</th></tr></thead>
            <tbody>{p.neighbors.map(n=><tr key={n.row.code}>
              <td>{n.row.code}</td><td>{n.row.formula}</td><td>{fmt(Math.sqrt(n.d2))}</td><td>{fmt(n.row[property])}</td>
            </tr>)}</tbody></table>
        </div>
        <p>{zh?"此表距离指标准化特征空间中的欧氏距离。":"Distances in the table are Euclidean distances in standardised feature space."}</p>
      </details>
    </div>
  </>;
}
