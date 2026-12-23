import type { ReactNode } from "react";
import type { Lang } from "../../lib/i18n";

export const fmt = (n:number,digits=3) => Math.abs(n)<.5*10**-digits ? "0" : String(+n.toFixed(digits));
export const pct = (x:number) => fmt(100*x,1)+"%";

export function Choose<T extends string|number>({label, value, onChange, options}:{
  label:string; value:T; onChange:(v:T)=>void; options:readonly (readonly [T,string])[];
}) {
  return <div className="ml-choice" role="group" aria-label={label}>
    <b>{label}</b>
    <div className="option-row">
      {options.map(([key,text])=><button key={key} type="button" aria-pressed={value===key}
        onClick={()=>onChange(key)}>{text}</button>)}
    </div>
  </div>;
}

export function Selector({label, children, value, onChange}:{
  label:string;children:ReactNode;value:string|number;onChange:(v:string)=>void;
}) {
  return <label className="ml-select"><b>{label}</b>
    <select value={value} onChange={e=>onChange(e.target.value)}>{children}</select>
  </label>;
}

export function Slider({label,min,max,step,value,tag,onChange}:{
  label:string;min:number;max:number;step:number;value:number;tag?:string;onChange:(v:number)=>void;
}) {
  return <label className="range-label">
    <span>{label}<b>{tag??value}</b></span>
    <input type="range" min={min} max={max} step={step} value={value}
      aria-label={label} aria-valuetext={tag??String(value)} onChange={e=>onChange(+e.target.value)} />
  </label>;
}

export function Metrics({items}:{items:[string,ReactNode][]}) {
  return <dl className="ml-metrics" aria-live="polite">
    {items.map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
  </dl>;
}

export type XY = {actual:number; predicted:number};
type GraphProps = {data:XY[]; lang:Lang; unit:string; index:number; select:(idx:number)=>void; labels:string[]};

// Points and whiskers use exactly the same linear scale as the labelled ticks.
// A select outside the figure offers a keyboard and large-target equivalent.
export function Predictions({data,lang,unit,index,select,labels,radius}:GraphProps & {radius?:number}) {
  const zh=lang==="zh";
  const band=radius!==undefined;
  const values=data.flatMap(p=>band?[p.actual,p.predicted-radius,p.predicted+radius]:[p.actual,p.predicted]);
  const lo=Math.min(...values), hi=Math.max(...values);
  const step=Math.max(.01,(hi-lo)*.08);
  const min=lo-step, max=hi+step;
  const x=(i:number)=>band?56+352*(i+.5)/data.length:56+352*(data[i].actual-min)/(max-min);
  const y=(v:number)=>220-184*(v-min)/(max-min);
  const target=data[index];
  return <figure className="ml-figure">
    <figcaption>
      <span>{band?(zh?"预测区间与参考值":"Intervals and references"):(zh?"预测与参考值":"Predicted vs reference")}</span>
      <strong>{labels[index]}</strong>
    </figcaption>
    <svg viewBox="0 0 440 261" role="img" aria-label={zh?"独立留出样本的预测表现":"Predictions for held-out examples"}>
      <text x={56} y={17}>{band?(zh?"标签":"Label"):(zh?"预测":"Prediction")} / {unit}</text>
      {Array.from({length:5},(_,i)=>{
        const value=min+(max-min)*i/4;
        return <g key={i}>
          <line x1="56" y1={y(value)} x2="408" y2={y(value)} className="ml-gridline" />
          <text x="48" y={y(value)+4} textAnchor="end">{fmt(value,2)}</text>
          {!band && <text x={56+i*88} y="238" textAnchor="middle">{fmt(value,2)}</text>}
        </g>;
      })}
      {band ? <rect x={x(index)-7} y={34} width={14} height={188} fill="#fff" opacity=".07" />
        : <path d="M56 220L408 36" stroke="#a9cbbe" strokeDasharray="5 5" strokeWidth="1.4" />}
      {data.map((p,i)=>{
        const chosen=i===index;
        const colour=chosen?"#d8fa7c":"#9fe0d0";
        const miss=band && Math.abs(p.actual-p.predicted)>radius;
        const markerY=y(band?p.actual:p.predicted);
        return <g key={labels[i]} className="ml-point" onClick={()=>select(i)}>
          <title>{`${labels[i]} · ${fmt(p.actual)} → ${fmt(p.predicted)} ${unit}`}</title>
          {band && <>
            <path d={`M${x(i)} ${y(p.predicted-radius)}V${y(p.predicted+radius)}`}
              stroke={colour} strokeWidth={chosen?4:2.3} opacity=".8" />
            <path d={`M${x(i)-4} ${y(p.predicted)}h8`} stroke={colour} strokeWidth="2" />
            {(i===0||(i+1)%6===0) && <text x={x(i)} y="238" textAnchor="middle">{i+1}</text>}
          </>}
          <circle cx={x(i)} cy={markerY} r={12} fill="transparent"/>
          {miss ? <path stroke="#ff9d81" strokeWidth="2.8"
            d={`M${x(i)-3.5} ${markerY-3.5}l7 7m0 -7l-7 7`} />
            : <circle cx={x(i)} cy={markerY} r={chosen?5:4.3} fill={band?"#f9fff8":colour} stroke="#112820"/>}
        </g>;
      })}
      <circle cx={x(index)} cy={y(band?target.actual:target.predicted)} r={9} stroke="#d8fa7c" strokeWidth={2} fill="none" pointerEvents="none"/>
      <text x={232} y={257} textAnchor="middle">{band?(zh?"测试样本序号":"Test row"):(zh?"参考值":"Reference")+" / "+unit}</text>
    </svg>
    <p className="ml-legend">{band ? (zh?"竖线为预测区间，短横为中心。白点命中，叉号漏出。":"Whisker = interval, tick = centre. White dot = hit, cross = miss.")
      : (zh?"虚线为预测与参考一致的位置。点击点或用样本菜单切换。":"The dashed line marks agreement. Pick a point or use the sample menu.")}</p>
  </figure>;
}
