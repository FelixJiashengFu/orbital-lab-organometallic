"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, Text } from "@react-three/drei";
import {
  ArrowRight,
  Atom,
  BookOpen,
  ChevronRight,
  Languages,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { Suspense, useMemo, useState } from "react";
import * as THREE from "three";

type Molecule = {
  name: string;
  cn: string;
  formula: string;
  metal: string;
  color: string;
  geometry: string;
  oxidation: string;
  d: string;
  electrons: number;
  donors: string;
  note: string;
  positions: [number, number, number][];
  ligands: string[];
};
const molecules: Molecule[] = [
  {
    name: "Ferrocene",
    cn: "二茂铁",
    formula: "Fe(η⁵-C₅H₅)₂",
    metal: "Fe",
    color: "#ee714c",
    geometry: "Sandwich",
    oxidation: "+II",
    d: "d⁶",
    electrons: 18,
    donors: "2 × Cp⁻ (6e)",
    note: "The archetypal metallocene: two aromatic Cp rings cradle Fe²⁺.",
    positions: [
      [0, 1.25, 0],
      [0, -1.25, 0],
    ],
    ligands: ["Cp", "Cp"],
  },
  {
    name: "Zeise’s salt",
    cn: "蔡斯盐",
    formula: "K[PtCl₃(η²-C₂H₄)]·H₂O",
    metal: "Pt",
    color: "#cbd5e1",
    geometry: "Square planar",
    oxidation: "+II",
    d: "d⁸",
    electrons: 16,
    donors: "3 × Cl⁻ + alkene",
    note: "A classic window into synergic π donation and metal→alkene backbonding.",
    positions: [
      [1.4, 0, 0],
      [-1.4, 0, 0],
      [0, 0, 1.4],
      [0, 0, -1.4],
    ],
    ligands: ["Cl", "Cl", "Cl", "C₂H₄"],
  },
  {
    name: "Vaska’s complex",
    cn: "瓦斯卡配合物",
    formula: "trans-IrCl(CO)[PPh₃]₂",
    metal: "Ir",
    color: "#9fe0d0",
    geometry: "Square planar",
    oxidation: "+I",
    d: "d⁸",
    electrons: 16,
    donors: "Cl⁻ + CO + 2 PPh₃",
    note: "A celebrated 16e complex primed for oxidative addition.",
    positions: [
      [1.5, 0, 0],
      [-1.5, 0, 0],
      [0, 0, 1.5],
      [0, 0, -1.5],
    ],
    ligands: ["PPh₃", "PPh₃", "CO", "Cl"],
  },
  {
    name: "Wilkinson’s catalyst",
    cn: "威尔金森催化剂",
    formula: "RhCl(PPh₃)₃",
    metal: "Rh",
    color: "#eaa6bc",
    geometry: "Square planar",
    oxidation: "+I",
    d: "d⁸",
    electrons: 16,
    donors: "Cl⁻ + 3 PPh₃",
    note: "The classic homogeneous hydrogenation catalyst.",
    positions: [
      [1.45, 0, 0],
      [-0.72, 0, 1.25],
      [-0.72, 0, -1.25],
      [0, 1.35, 0],
    ],
    ligands: ["PPh₃", "PPh₃", "PPh₃", "Cl"],
  },
  {
    name: "Mn carbonyl",
    cn: "十羰基二锰",
    formula: "Mn₂(CO)₁₀",
    metal: "Mn",
    color: "#b6a7e8",
    geometry: "Bioctahedral",
    oxidation: "0",
    d: "d⁷",
    electrons: 18,
    donors: "5 CO + Mn—Mn",
    note: "A metal–metal bond completes the 18e count at each Mn center.",
    positions: [
      [0, -1.5, 0],
      [1.4, 0.5, 0],
      [-1.4, 0.5, 0],
      [0, 0.5, 1.4],
      [0, 0.5, -1.4],
    ],
    ligands: ["Mn(CO)₅", "CO", "CO", "CO", "CO"],
  },
  {
    name: "Nickel tetracarbonyl",
    cn: "四羰基镍",
    formula: "Ni(CO)₄",
    metal: "Ni",
    color: "#f0c45e",
    geometry: "Tetrahedral",
    oxidation: "0",
    d: "d¹⁰",
    electrons: 18,
    donors: "4 × CO (2e)",
    note: "A compact 18e complex with strong π-acceptor carbonyl ligands.",
    positions: [
      [1, 1, 1],
      [-1, -1, 1],
      [-1, 1, -1],
      [1, -1, -1],
    ],
    ligands: ["CO", "CO", "CO", "CO"],
  },
  {
    name: "Chromium benzene",
    cn: "双苯铬",
    formula: "Cr(η⁶-C₆H₆)₂",
    metal: "Cr",
    color: "#9eb6c5",
    geometry: "Sandwich",
    oxidation: "0",
    d: "d⁶",
    electrons: 18,
    donors: "2 × arene (6e)",
    note: "Two neutral η⁶ arenes donate twelve electrons to a zero-valent chromium center.",
    positions: [
      [0, 1.3, 0],
      [0, -1.3, 0],
    ],
    ligands: ["η⁶-C₆H₆", "η⁶-C₆H₆"],
  },
  {
    name: "Cobaltocenium",
    cn: "二茂钴阳离子",
    formula: "[Co(η⁵-C₅H₅)₂]⁺",
    metal: "Co",
    color: "#68a9d1",
    geometry: "Sandwich",
    oxidation: "+III",
    d: "d⁶",
    electrons: 18,
    donors: "2 × Cp⁻ (6e)",
    note: "Oxidation of 19e cobaltocene gives an 18e, low-spin d⁶ metallocenium ion.",
    positions: [
      [0, 1.25, 0],
      [0, -1.25, 0],
    ],
    ligands: ["Cp", "Cp"],
  },
  {
    name: "Fe pentacarbonyl",
    cn: "五羰基铁",
    formula: "Fe(CO)₅",
    metal: "Fe",
    color: "#d4865f",
    geometry: "Trigonal bipyramidal",
    oxidation: "0",
    d: "d⁸",
    electrons: 18,
    donors: "5 × CO (2e)",
    note: "A fluxional carbonyl complex that undergoes Berry pseudorotation.",
    positions: [
      [0, 1.55, 0],
      [0, -1.55, 0],
      [1.45, 0, 0],
      [-0.72, 0, 1.25],
      [-0.72, 0, -1.25],
    ],
    ligands: ["CO", "CO", "CO", "CO", "CO"],
  },
  {
    name: "Cp₂TiCl₂",
    cn: "二氯二茂钛",
    formula: "Ti(η⁵-C₅H₅)₂Cl₂",
    metal: "Ti",
    color: "#ef786f",
    geometry: "Bent metallocene",
    oxidation: "+IV",
    d: "d⁰",
    electrons: 12,
    donors: "2 Cp⁻ + 2 Cl⁻",
    note: "A deliberately electron-poor d⁰ complex: a reminder that the 18e rule has important limits.",
    positions: [
      [0, 1.25, 0],
      [0, -1.25, 0],
      [1.3, 0, 0.7],
      [-1.3, 0, 0.7],
    ],
    ligands: ["Cp", "Cp", "Cl", "Cl"],
  },
  {
    name: "Grubbs II catalyst",
    cn: "第二代格拉布斯催化剂",
    formula: "RuCl₂(H₂IMes)(PCy₃)(=CHPh)",
    metal: "Ru",
    color: "#8cc2a8",
    geometry: "Distorted square pyramidal",
    oxidation: "+II",
    d: "d⁶",
    electrons: 16,
    donors: "2 Cl⁻ + NHC + PR₃ + alkylidene",
    note: "A robust ruthenium alkylidene that initiates olefin metathesis after phosphine loss.",
    positions: [
      [0, 1.5, 0],
      [1.35, 0, 0],
      [-1.35, 0, 0],
      [0, 0, 1.35],
      [0, 0, -1.35],
    ],
    ligands: ["=CHPh", "Cl", "Cl", "NHC", "PCy₃"],
  },
  {
    name: "Co₂(CO)₈",
    cn: "八羰基二钴",
    formula: "Co₂(CO)₈",
    metal: "Co",
    color: "#788fbe",
    geometry: "Bridged / unbridged",
    oxidation: "0",
    d: "d⁹",
    electrons: 18,
    donors: "CO + Co—Co",
    note: "Its solution structures interconvert between bridged and unbridged carbonyl forms.",
    positions: [
      [0, -1.45, 0],
      [1.35, 0.45, 0],
      [-1.35, 0.45, 0],
      [0, 0.45, 1.35],
      [0, 0.45, -1.35],
    ],
    ligands: ["Co(CO)₄", "CO", "CO", "μ-CO", "μ-CO"],
  },
];

const reactions = [
  {
    name: "Ligand substitution",
    cn: "配体取代",
    short: "L ⇄ L′",
    delta: "Δe = 0",
    desc: "One ligand leaves as another enters the coordination sphere.",
  },
  {
    name: "Oxidative addition",
    cn: "氧化加成",
    short: "M + A—B → A—M—B",
    delta: "OS +2 · CN +2",
    desc: "Two new σ bonds form; metal oxidation state and electron count rise.",
  },
  {
    name: "Reductive elimination",
    cn: "还原消除",
    short: "A—M—B → M + A—B",
    delta: "OS −2 · CN −2",
    desc: "Two cis ligands couple and depart, reversing oxidative addition.",
  },
  {
    name: "Migratory insertion",
    cn: "迁移插入",
    short: "M—R + CO → M—C(O)R",
    delta: "CN −1",
    desc: "An adjacent ligand migrates onto a coordinated unsaturated ligand.",
  },
  {
    name: "β-Hydride elimination",
    cn: "β-氢消除",
    short: "M—CH₂CHR → M—H + C=C",
    delta: "CN +1",
    desc: "A β hydrogen transfers to the metal while an alkene forms.",
  },
  {
    name: "Hapticity change",
    cn: "多齿度变化",
    short: "η⁵ ⇄ η³ ⇄ η¹",
    delta: "electron buffer",
    desc: "A π ligand slips to open or fill a coordination site.",
  },
];

function Bond({ to }: { to: [number, number, number] }) {
  const mid = to.map((v) => v / 2) as [number, number, number];
  const len = Math.hypot(...to);
  const q = useMemo(() => {
    const x = new THREE.Vector3(...to).normalize();
    return new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      x,
    );
  }, [to]);
  return (
    <mesh position={mid} quaternion={q}>
      <cylinderGeometry args={[0.055, 0.055, len, 16]} />
      <meshStandardMaterial color="#67807a" metalness={0.35} />
    </mesh>
  );
}
function Model({ mol, progress }: { mol: Molecule; progress: number }) {
  return (
    <group rotation={[0, progress * 0.75, 0]}>
      {mol.positions.map((p, i) => (
        <group key={i}>
          <Bond to={p} />
          <mesh position={p}>
            <sphereGeometry
              args={[
                i === 0 && mol.name === "Mn carbonyl" ? 0.42 : 0.28,
                32,
                32,
              ]}
            />
            <meshStandardMaterial
              color={
                i === 0 && mol.name === "Mn carbonyl"
                  ? mol.color
                  : i === 0
                    ? "#d8e7e2"
                    : "#6c857d"
              }
              roughness={0.25}
              metalness={0.25}
            />
          </mesh>
          <Text
            position={[p[0], p[1] + 0.42, p[2]]}
            fontSize={0.22}
            color="#cce4dc"
            anchorX="center"
          >
            {mol.ligands[i]}
          </Text>
        </group>
      ))}
      <mesh>
        <sphereGeometry args={[0.62, 48, 48]} />
        <meshStandardMaterial
          color={mol.color}
          metalness={0.75}
          roughness={0.2}
        />
      </mesh>
      <Text
        position={[0, 0.05, 0.64]}
        fontSize={0.34}
        color="#10231e"
        anchorX="center"
      >
        {mol.metal}
      </Text>
    </group>
  );
}

export default function Home() {
  const [selected, setSelected] = useState(0);
  const [rxn, setRxn] = useState(1);
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [lang, setLang] = useState<"both" | "en" | "zh">("both");
  const mol = molecules[selected];
  const label = (en: string, zh: string) =>
    lang === "en" ? (
      en
    ) : lang === "zh" ? (
      zh
    ) : (
      <>
        {en}
        <small>{zh}</small>
      </>
    );
  return (
    <main>
      <nav>
        <a className="brand" href="#top">
          <Atom size={22} /> ORBITAL<span>LAB</span>
        </a>
        <div className="navlinks">
          <a href="#explore">Complexes</a>
          <a href="#reactions">Mechanisms</a>
          <a href="#orbitals">Orbitals</a>
          <a href="#counting">Counting</a>
        </div>
        <button
          className="lang"
          aria-label="切换语言 Switch language"
          onClick={() =>
            setLang(lang === "both" ? "zh" : lang === "zh" ? "en" : "both")
          }
        >
          <Languages size={16} />
          {lang === "both" ? "EN / 中文" : lang.toUpperCase()}
        </button>
      </nav>
      <section className="hero" id="top">
        <div className="eyebrow">
          <Sparkles size={15} /> INTERACTIVE ORGANOMETALLIC CHEMISTRY
        </div>
        <h1>
          See the bonds.
          <br />
          <em>Understand the change.</em>
        </h1>
        <p>
          Explore landmark complexes in 3D, run foundational reaction steps, and
          make electron counting feel intuitive.
        </p>
        <div className="hero-actions">
          <a className="primary" href="#explore">
            Enter the molecular lab <ArrowRight size={17} />
          </a>
          <a className="secondary" href="#reactions">
            <Play size={16} /> Run a reaction
          </a>
        </div>
        <div className="hero-stats">
          <span>
            <b>12+</b> classic complexes
          </span>
          <span>
            <b>6</b> key mechanisms
          </span>
          <span>
            <b>EN / 中</b> bilingual learning
          </span>
        </div>
      </section>
      <section className="lab" id="explore">
        <div className="section-head">
          <div>
            <p className="kicker">01 — MOLECULAR ATLAS / 分子图谱</p>
            <h2>
              {label(
                "Landmark complexes, in your hands",
                "经典配合物，尽在掌中",
              )}
            </h2>
          </div>
          <p>Drag to rotate · Scroll to zoom · Select a complex to inspect</p>
        </div>
        <div className="atlas">
          <aside>
            {molecules.map((m, i) => (
              <button
                key={m.name}
                className={i === selected ? "active" : ""}
                onClick={() => setSelected(i)}
              >
                <i style={{ background: m.color }} />
                <span>
                  {m.name}
                  <small>
                    {m.cn} · {m.formula}
                  </small>
                </span>
                <ChevronRight size={16} />
              </button>
            ))}
          </aside>
          <div className="viewer">
            <div className="viewer-badge">
              <span>LIVE 3D</span>
              {mol.geometry}
            </div>
            <Canvas camera={{ position: [3.8, 2.6, 4.8], fov: 38 }}>
              <color attach="background" args={["#10221e"]} />
              <ambientLight intensity={1.5} />
              <directionalLight position={[4, 5, 3]} intensity={4} />
              <Suspense fallback={null}>
                <Model mol={mol} progress={stage} />
                <Environment preset="city" />
              </Suspense>
              <OrbitControls
                enablePan={false}
                minDistance={3}
                maxDistance={8}
              />
            </Canvas>
            <div className="rotate">
              <RotateCcw size={14} /> Drag to rotate
            </div>
          </div>
          <article className="facts">
            <p className="serial">
              COMPLEX {String(selected + 1).padStart(2, "0")}
            </p>
            <h3>
              {mol.name}
              <small>{mol.cn}</small>
            </h3>
            <code>{mol.formula}</code>
            <p>{mol.note}</p>
            <dl>
              <div>
                <dt>Geometry / 构型</dt>
                <dd>{mol.geometry}</dd>
              </div>
              <div>
                <dt>Oxidation state / 氧化态</dt>
                <dd>
                  {mol.metal}
                  {mol.oxidation}
                </dd>
              </div>
              <div>
                <dt>d count / d电子数</dt>
                <dd>{mol.d}</dd>
              </div>
              <div>
                <dt>Ligand donation / 配体给电子</dt>
                <dd>{mol.donors}</dd>
              </div>
            </dl>
            <div className="electron">
              <span>
                <b>{mol.electrons}</b>e⁻
              </span>
              <div>
                <strong>
                  {mol.electrons === 18
                    ? "18-electron configuration"
                    : `${mol.electrons}-electron configuration`}
                </strong>
                <small>
                  {mol.electrons === 18
                    ? "Valence shell filled · 价电子层填满"
                    : "Electron-unsaturated or rule exception · 电子不饱和或规则例外"}
                </small>
              </div>
            </div>
          </article>
        </div>
      </section>
      <section className="reaction" id="reactions">
        <div className="section-head light">
          <div>
            <p className="kicker">02 — REACTION STUDIO / 反应工作室</p>
            <h2>{label("Watch a mechanism unfold", "观察机理逐步展开")}</h2>
          </div>
          <p>Step through the elementary reactions that power catalysis.</p>
        </div>
        <div className="reaction-grid">
          <div className="rxn-list">
            {reactions.map((r, i) => (
              <button
                className={i === rxn ? "active" : ""}
                key={r.name}
                onClick={() => {
                  setRxn(i);
                  setStage(0);
                  setPlaying(false);
                }}
              >
                <span>0{i + 1}</span>
                <div>
                  {r.name}
                  <small>{r.cn}</small>
                </div>
              </button>
            ))}
          </div>
          <div className="rxn-stage">
            <div className="stage-top">
              <span>
                {reactions[rxn].name} <small>{reactions[rxn].cn}</small>
              </span>
              <b>{reactions[rxn].delta}</b>
            </div>
            <div className="equation">
              <span className={stage === 0 ? "focus" : ""}>
                M<small>d⁸ · 16e</small>
              </span>
              <ArrowRight />
              <span className={stage === 1 ? "focus" : ""}>
                {reactions[rxn].short}
                <small>transition / 过渡</small>
              </span>
              <ArrowRight />
              <span className={stage === 2 ? "focus" : ""}>
                PRODUCT
                <small>
                  {rxn === 1 ? "d⁶ · 18e" : "new coordination sphere"}
                </small>
              </span>
            </div>
            <div className="timeline">
              {[
                "Reactants / 反应物",
                "Bond reorganization / 键重组",
                "Product / 产物",
              ].map((x, i) => (
                <button
                  key={x}
                  className={stage === i ? "active" : ""}
                  onClick={() => setStage(i)}
                >
                  <i />
                  {x}
                </button>
              ))}
            </div>
            <div className="controls">
              <button
                onClick={() => {
                  setPlaying(!playing);
                  if (!playing) {
                    const n = (stage + 1) % 3;
                    setStage(n);
                  }
                }}
              >
                {playing ? <Pause /> : <Play />}
                {playing ? "Pause" : "Play transformation"}
              </button>
              <p>{reactions[rxn].desc}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="orbitals" id="orbitals">
        <div className="section-head light">
          <div>
            <p className="kicker">03 — ORBITAL INTERACTIONS / 轨道相互作用</p>
            <h2>
              {label("Donation is only half the story", "给电子只是故事的一半")}
            </h2>
          </div>
          <p>Follow electron density in both directions.</p>
        </div>
        <div className="orbital-grid">
          <article>
            <div className="orbital-sketch">
              <span>π(C=C)</span>
              <ArrowRight />
              <span>M(d)</span>
            </div>
            <h3>
              Alkene donation<small>烯烃给电子</small>
            </h3>
            <p>
              An occupied ligand π orbital donates into an empty metal orbital.
            </p>
          </article>
          <article>
            <div className="orbital-sketch reverse">
              <span>M(dπ)</span>
              <ArrowRight />
              <span>π*(C=C)</span>
            </div>
            <h3>
              π back-donation<small>π 返馈成键</small>
            </h3>
            <p>
              Filled metal d orbitals populate ligand π*, lengthening C=C and
              lowering ν(C=C).
            </p>
          </article>
          <article>
            <div className="orbital-sketch reverse">
              <span>M(dπ)</span>
              <ArrowRight />
              <span>π*(CO)</span>
            </div>
            <h3>
              Carbonyl backbonding<small>羰基返馈</small>
            </h3>
            <p>
              Stronger M→CO backbonding strengthens M–C, weakens C–O, and lowers
              ν(CO).
            </p>
          </article>
          <article>
            <div className="orbital-sketch">
              <span>PR₃ σ</span>
              <ArrowRight />
              <span>M</span>
            </div>
            <h3>
              Ligand tuning<small>膦配体调控</small>
            </h3>
            <p>
              Phosphines tune reactivity through cone angle and donor/acceptor
              character.
            </p>
          </article>
        </div>
        <div className="precision">
          <b>Experimental fingerprints / 实验指纹</b>
          <span>backbonding ↑</span>
          <ArrowRight />
          <span>bond order ↓</span>
          <ArrowRight />
          <span>bond length ↑</span>
          <ArrowRight />
          <span>ν(CO) ↓</span>
        </div>
      </section>
      <section className="count" id="counting">
        <div className="section-head">
          <div>
            <p className="kicker">04 — ELECTRON COUNTING / 电子计数</p>
            <h2>{label("Two methods. One answer.", "两种方法，同一答案")}</h2>
          </div>
          <p>Ionic and neutral bookkeeping must converge.</p>
        </div>
        <div className="count-grid">
          <article>
            <span className="num">01</span>
            <h3>
              Find the oxidation state<small>确定氧化态</small>
            </h3>
            <p>
              Assign formal ligand charges. The sum equals the overall complex
              charge.
            </p>
            <div className="formula">OS(M) + Σ ligand charges = charge</div>
          </article>
          <article>
            <span className="num">02</span>
            <h3>
              Get the d-electron count<small>计算 d 电子数</small>
            </h3>
            <p>Subtract oxidation state from the metal’s group number.</p>
            <div className="formula">d count = group − OS</div>
          </article>
          <article>
            <span className="num">03</span>
            <h3>
              Add ligand donations<small>加上配体给电子数</small>
            </h3>
            <p>
              L-type donors give 2e; X-type donors give 2e in the ionic method.
            </p>
            <div className="formula">VEC = d count + donated e⁻</div>
          </article>
        </div>
        <div className="method-table">
          <div>
            <b>Ligand class</b>
            <b>Ionic / 离子法</b>
            <b>Neutral / 中性法</b>
            <b>Examples / 例子</b>
          </div>
          <div>
            <span>L</span>
            <span>2e</span>
            <span>2e</span>
            <span>CO, PR₃, alkene</span>
          </div>
          <div>
            <span>X</span>
            <span>2e, charge −1</span>
            <span>1e</span>
            <span>H, Cl, R</span>
          </div>
          <div>
            <span>LX</span>
            <span>4e, charge −1</span>
            <span>3e</span>
            <span>η³-allyl</span>
          </div>
          <div>
            <span>L₂X</span>
            <span>6e, charge −1</span>
            <span>5e</span>
            <span>η⁵-Cp</span>
          </div>
        </div>
        <div className="worked">
          <div>
            <b>Worked example / 例题</b>
            <h3>trans-IrCl(CO)(PPh₃)₂</h3>
          </div>
          <p>
            <strong>Ionic:</strong> Ir(I) = d⁸; Cl⁻ 2e + CO 2e + 2 PR₃ 4e →{" "}
            <b>16e</b>
          </p>
          <p>
            <strong>Neutral:</strong> Ir group 9 + Cl 1e + CO 2e + 2 PR₃ 4e →{" "}
            <b>16e</b>
          </p>
        </div>
        <div className="rule">
          <div>
            <BookOpen />
            <span>WHY 18?</span>
          </div>
          <p>
            Nine valence orbitals—one s, three p, and five d—can hold 18
            electrons. Filling the bonding and nonbonding set often gives a
            stable, noble-gas-like configuration.
          </p>
          <p>
            九个价轨道（1 个 s、3 个 p、5 个 d）可容纳 18
            个电子；成键与非键轨道填满时常获得类似稀有气体的稳定构型。
          </p>
          <b>
            Guide, not law: d⁸ square-planar, early-metal d⁰, sterically
            crowded, and metal–metal bonded systems often deviate.
          </b>
        </div>
      </section>
      <footer>
        <a className="brand">
          <Atom size={20} /> ORBITAL<span>LAB</span>
        </a>
        <p>Built for curious chemists · 为好奇的化学学习者而作</p>
        <span>Interactive organometallic chemistry</span>
      </footer>
    </main>
  );
}
