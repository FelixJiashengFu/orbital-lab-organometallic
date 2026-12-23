"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { Html, Line, OrbitControls } from "@react-three/drei";
import { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { amplitude, angularModel, DIRECTIONS, ORBITALS, type Axis } from "../lib/angular";
import type { FieldShape } from "../lib/models";
import type { Lang } from "../lib/i18n";
import { AngularSlice, CanvasErrorBoundary } from "./CanvasSupport";
import { Duo } from "./StudyLinks";

const views: Record<string, Axis> = { "3D": [4.3, 5.3, 3.6], x: [7,0,0], y: [0,7,0], z: [0,0,7] };
const axes: Axis[] = [[1,0,0],[0,1,0],[0,0,1]];
const extend = (n: Axis, r: number): Axis => [n[0]*r,n[1]*r,n[2]*r];

function CameraView({ direction }: { direction: Axis }) {
  const {camera, invalidate} = useThree();
  useEffect(() => {
    camera.up.set(0,direction[2]===7 ? 1 : 0,direction[2]===7 ? 0 : 1);
    camera.position.set(...direction);
    camera.lookAt(0,0,0);
    invalidate();
  },[camera, direction, invalidate]);
  return <OrbitControls enablePan={false} enableZoom={false} enableDamping={false} />;
}

function Lobes({ index, inverted }: {index:number; inverted:boolean}) {
  const mesh = useMemo(() => {
    // Polar diagram of the angular part, not a spatial electron-density contour.
    const g = new THREE.SphereGeometry(1, 128, 88);
    const p = g.getAttribute("position");
    const colour = new Float32Array(p.count * 3);
    const plus = new THREE.Color("#bcf66e"), minus = new THREE.Color("#ef8b6a");
    for (let j=0; j<p.count; j++) {
      const n: Axis = [p.getX(j), p.getY(j), p.getZ(j)];
      const y = amplitude(index,n) * (inverted ? -1 : 1);
      const r = Math.abs(y) * 1.56;
      p.setXYZ(j,n[0]*r,n[1]*r,n[2]*r);
      (y>=0 ? plus : minus).toArray(colour,j*3);
    }
    g.setAttribute("color",new THREE.BufferAttribute(colour,3));
    g.computeVertexNormals();
    return g;
  },[index,inverted]);
  useEffect(()=>()=>mesh.dispose(),[mesh]);
  return <mesh geometry={mesh}><meshStandardMaterial vertexColors roughness={.52} side={THREE.DoubleSide} /></mesh>;
}

function AngularScene({ shape,index,inverted,lang }: { shape:FieldShape; index:number; inverted:boolean; lang:Lang }) {
  const [view,setView] = useState({ key:"3D", seq:0 });
  const zh = lang === "zh";
  return <>
    <div className="angle-canvas">
      <CanvasErrorBoundary fallback={<AngularSlice index={index} inverted={inverted} view={view.key} lang={lang} />}>
        <Canvas frameloop="demand" camera={{ fov:38, position:views["3D"], up:[0,0,1] }} dpr={[1,2]}>
          <hemisphereLight args={["#ffffff","#abddd5",1.15]} />
          <directionalLight position={[4,3,6]} intensity={2.3}/>
          <directionalLight position={[-4,-3,2]} intensity={1.2}/>
          {axes.map((axis,i) => <group key={i}>
            <Line points={[extend(axis,-1.94),extend(axis,1.94)]} color="#7da699" dashed dashSize={.075} gapSize={.07}/>
            <Html position={extend(axis,2.19)} center zIndexRange={[4,1]} style={{pointerEvents:"none"}}>
              <span className="axis-letter">{"xyz"[i]}</span>
            </Html>
          </group>)}
          {DIRECTIONS[shape].map(n => <group key={n.join(",")}>
            <Line points={[[0,0,0],extend(n,1.93)]} color="#99cabe" transparent opacity={.65} />
            <mesh position={extend(n,1.93)}><sphereGeometry args={[.108,20,14]}/><meshStandardMaterial color="#b8edff" /></mesh>
          </group>)}
          <Lobes index={index} inverted={inverted}/>
          <CameraView key={view.seq} direction={views[view.key]}/>
        </Canvas>
      </CanvasErrorBoundary>
    </div>
    <div className="angle-legend">
      <span>+ {zh?"正相位":"positive"}</span>
      <span>− {zh?"负相位":"negative"}</span>
      <span>● {zh?"配体方向":"ligand axis"}</span>
    </div>
    <div className="view-row">
      <span>{zh?"选择视角或拖拽三维模型":"Choose a view or drag the 3D model"}</span>
      {Object.keys(views).map(v=><button type="button" key={v} onClick={()=>setView({key:v,seq:view.seq+1})}>{v}</button>)}
    </div>
  </>;
}

const coefficient = (value: number) => Number(value.toFixed(3)).toString();
export function AngularLab({ lang }: {lang:Lang}) {
  const [idx,setIdx] = useState(3);
  const [shape,setShape] = useState<FieldShape>("oct");
  const [inverted,setInverted] = useState(false);
  const [ratio,setRatio] = useState(0);
  const zh = lang === "zh";
  const levels = angularModel(shape,ratio);
  const delta = shape === "oct" ? levels[3].energy - levels[0].energy : levels[0].energy - levels[3].energy;
  return <div className="experiment angular-lab">
    <div className="model-controls">
      <h3><Duo lang={lang} text={{en:"Where do the lobes point?", zh:"波瓣对准了哪些配体？"}} /></h3>
      <div className="option-row">{ORBITALS.map((o,i)=><button type="button" key={o.name}
        aria-pressed={i===idx} onClick={()=>setIdx(i)}>{o.name}</button>)}</div>
      <div className="angular-expression">
        <b>{inverted?"−[":""}{ORBITALS[idx].fn}{inverted?"]":""}</b>
        <span>{zh?"节点":"Nodes"} · {ORBITALS[idx].nodes}</span>
      </div>
      <label className="recall-mode"><input type="checkbox" checked={inverted} onChange={e=>setInverted(e.target.checked)}/>
        {zh?"反转整体相位，比较能量":"Flip the overall phase and compare energies"}</label>
      <div className="option-row">
        {(["oct","tet","square"] as const).map((s,i)=><button type="button" key={s} aria-pressed={s===shape}
          onClick={()=>setShape(s)}>{(zh?["八面体","四面体","平面四方"]:["Octahedral","Tetrahedral","Square planar"])[i]}</button>)}
      </div>
      <label className="range-label">
        <span>eπ / eσ <b>{ratio.toFixed(2)} · {ratio===0?(zh?"仅 σ":"σ only"):ratio<0?(zh?"π 受体":"π acceptor"):(zh?"π 给体":"π donor")}</b></span>
        <input type="range" min={-0.5} max={0.5} step={0.05} value={ratio} onChange={e=>setRatio(+e.target.value)}/>
      </label>
      <p>{zh?"在单位球上取实 d 轨道角向函数的绝对值作为半径。颜色表示波函数正负。图中省略径向部分，波瓣大小不表示原子半径或电子密度。" :
        "Radius follows the absolute angular amplitude on the unit sphere. Colour gives the sign of the wavefunction. The radial factor is omitted, so lobe size does not represent electron density or atomic radius."}</p>
      <p className="model-note">{zh?"数值表采用角重叠模型，以 eσ 为单位。假设配体相同、两个 π 方向等价，忽略 δ 作用。数值相对未扰动 d 能级，未扣除重心。"
        :"Angular overlap energies are in units of eσ relative to the unperturbed d shell, before barycentre subtraction. All donors are identical, the two π directions equivalent and eδ zero."}</p>
    </div>
    <div className="model-output">
      <AngularScene index={idx} shape={shape} inverted={inverted} lang={lang} />
      <table className="mode-table angle-weights">
        <thead><tr><th>{zh?"轨道":"Orbital"}</th><th>wσ</th><th>wπ</th><th>E / eσ</th></tr></thead>
        <tbody>{levels.map((l,i)=><tr key={l.name} className={idx===i?"emphasis":""}>
          <th scope="row">{l.name}</th><td>{coefficient(l.sigma)}</td><td>{coefficient(l.pi)}</td><td>{coefficient(l.energy)}</td>
        </tr>)}</tbody>
      </table>
      <code aria-live="polite">E = wσ eσ + wπ eπ {shape !== "square" && <> · {shape==="oct"?"Δₒ":"Δₜ"} = {coefficient(delta)} eσ</>}</code>
    </div>
  </div>;
}
