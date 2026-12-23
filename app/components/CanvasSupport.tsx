"use client";

import { Component, type ReactNode } from "react";
import type { ComplexDef, LigandSpec3D } from "../data/complexes";
import { amplitude, type Axis } from "../lib/angular";
import type { Lang } from "../lib/i18n";

let supported: boolean | undefined;
function canRender() {
  if (supported !== undefined) return supported;
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    supported = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch { supported = false; }
  return supported;
}

// A WebGL renderer can reject asynchronously outside React's render phase.
// Check availability once, after hydration, before attempting to create it.
export class CanvasErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { ready: boolean; failed: boolean }
> {
  state = { ready: false, failed: false };
  componentDidMount() { this.setState({ ready:true, failed:!canRender() }); }
  static getDerivedStateFromError() { return { ready:true, failed:true }; }
  render() {
    if (!this.state.ready) return null;
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

const shortLabel = (l:LigandSpec3D) => {
  switch(l.kind) {
    case "cp": return "Cp";
    case "benzene": return "C₆H₆";
    case "co": return "CO";
    case "mu-co": return "μ-CO";
    case "alkene": return "C₂H₄";
    case "phosphine": return "PR₃";
    case "nhc": return "NHC";
    case "alkoxide": return "OR";
    case "imido": return "NAr";
    case "alkylidene": return "CHR";
    case "fischer-carbene": return "CR₂";
    default: return l.label.split(" ")[0];
  }
};

type Point = { x:number; y:number };
function project([x,y,z]:Axis):Point {
  return { x: 0.8*x - 0.6*z, y: 0.24*x - Math.sqrt(0.84)*y + 0.32*z };
}

export function CoordinationSketch({ complex:c, lang }: {complex:ComplexDef; lang:Lang}) {
  const centers = c.metals.map(m=>project(m.pos));
  const anchors = c.ligands3D.map(l=>{
    const m = c.metals[l.metalIndex??0].pos;
    const offset = l.pos.map((v,i)=>l.kind==="mu-co"?v:v+m[i]) as Axis;
    return project(offset);
  });
  const scale = Math.min(...anchors.map(({x,y})=>Math.min(174/(Math.abs(x)||.001),116/(Math.abs(y)||.001))));
  function bond(a:Point,b:Point,key:string) {
    return <line key={key} x1={a.x*scale} y1={a.y*scale} x2={b.x*scale} y2={b.y*scale} stroke="#98cab9" strokeWidth={2}/>;
  }
  return <div className="viewer-fallback">
    <svg viewBox="-208 -146 416 292" role="img" aria-label={c.formula}>
      {centers.length===2 && bond(centers[0],centers[1],"metal")}
      {c.ligands3D.flatMap((l,i)=>[bond(centers[l.metalIndex??0],anchors[i],"m"+i),
        l.bridgeMetalIndex!==undefined && bond(centers[l.bridgeMetalIndex],anchors[i],"b"+i)])}
      {anchors.map((v,i)=><g key={i} transform={`translate(${v.x*scale} ${v.y*scale})`}>
        <rect x="-21" y="-12" rx="4" width="42" height="24" fill="#1a3a32" stroke="#83bcaa"/>
        <text y={4} textAnchor="middle" fontSize="13" fill="white">{shortLabel(c.ligands3D[i])}</text>
      </g>)}
      {centers.map((v,i)=><g key={i} transform={`translate(${v.x*scale} ${v.y*scale})`}>
        <circle r="18" fill="#d8fa7c" />
        <text y={5} fill="#10231e" fontSize="15" fontWeight="700" textAnchor="middle">{c.metals[i].symbol}</text>
      </g>)}
    </svg>
    <strong>{c.formula}</strong>
    <p>{lang==="zh"?"WebGL 不可用，显示配位中心与配体的二维投影。":"WebGL unavailable. Showing a 2D projection of the donor skeleton."}</p>
  </div>;
}

export function AngularSlice({ index, inverted, view, lang }: {index:number; inverted:boolean; view:string; lang:Lang}) {
  const axis = view === "3D" ? ["z","y","x","z","y"][index] : view;
  const plane = axis==="x" ? "yz" : axis==="y" ? "xz" : "xy";
  const points = Array.from({ length:361 },(_,i)=>{
    const angle = i*Math.PI/180;
    const x = Math.cos(angle), y = Math.sin(angle);
    const n:Axis = axis==="x" ? [0,x,y] : axis==="y" ? [x,0,y] : [x,y,0];
    const v = amplitude(index,n)*(inverted?-1:1);
    return {x,y,v};
  });
  const isNode = points.every(p=>p.v===0);
  return <div className="viewer-fallback">
    <svg viewBox="-150 -110 300 220" role="img" aria-label={plane}>
      <path d="M-116 0H116 M0 -100 V100" stroke="#8fc4b4" strokeDasharray="4 3"/>
      {[1,-1].map(sign=><polygon key={sign} fill={sign===1?"#bcf66e":"#ef8b6a"}
        points={points.map(({x,y,v})=>{
          const r=96*Math.max(0,sign*v);
          return (x*r).toFixed(2)+","+(-y*r).toFixed(2);
        }).join(" ")} />)}
      <text x="119" y="4" fill="white">{plane[0]}</text>
      <text x="6" y="-98" fill="white">{plane[1]}</text>
      {isNode && <text x="9" y="-10" fill="white">ψ = 0</text>}
    </svg>
    <p>{lang==="zh"?"WebGL 不可用，显示角向截面":"WebGL unavailable. Angular slice"} · {plane}</p>
  </div>;
}
