"use client";

import {
  AlertTriangle,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  Minus,
  Plus,
  RotateCcw,
  Shuffle,
  Sparkles,
  XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import { LabLink } from "./LabLink";
import { Duo } from "./StudyLinks";
import { QUIZ_QUESTIONS } from "../data/countingQuiz";
import { COMPLEXES, type ComplexDef } from "../data/complexes";
import {
  countElectrons,
  formatSubscriptNumber,
  D_BLOCK_METALS,
  LIGAND_LIBRARY,
  type LigandEntry,
  type LigandId,
} from "../lib/chemistry";
import type { Lang } from "../lib/i18n";
import { pickText, primaryText, secondaryText } from "../lib/i18n";

const EMPTY_LIGANDS = Object.fromEntries(LIGAND_LIBRARY.map(l => [l.id, 0])) as Record<LigandId, number>;

function ligandsFromComplex(c: ComplexDef | null): Record<LigandId, number> {
  if (!c) {
    return { ...EMPTY_LIGANDS, CO: 1, PR3: 2, Cl: 1 };
  }
  const map = { ...EMPTY_LIGANDS };
  for (const l of c.countPreset.ligands) {
    map[l.id] = l.count;
  }
  return map;
}

export function ElectronCountingLab({
  lang,
  loadedComplex,
}: {
  lang: Lang;
  loadedComplex: ComplexDef | null;
}) {
  const [tab, setTab] = useState<"sandbox" | "quiz">("sandbox");
  const [metal, setMetal] = useState(
    () => loadedComplex?.countPreset.metal ?? "Ir",
  );
  const [charge, setCharge] = useState(
    () => loadedComplex?.countPreset.charge ?? 0,
  );
  const [mmBonds, setMmBonds] = useState(
    () => loadedComplex?.countPreset.metalMetalBonds ?? 0,
  );
  const [ligands, setLigands] = useState<Record<LigandId, number>>(() =>
    ligandsFromComplex(loadedComplex),
  );

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizOrder, setQuizOrder] = useState<number[]>(() =>
    QUIZ_QUESTIONS.map((_, i) => i),
  );
  const [pickedChoice, setPickedChoice] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);

  const loadPreset = (c: ComplexDef) => {
    setMetal(c.countPreset.metal);
    setCharge(c.countPreset.charge);
    setMmBonds(c.countPreset.metalMetalBonds);
    setLigands(ligandsFromComplex(c));
    setTab("sandbox");
  };

  const ligandEntries: LigandEntry[] = useMemo(
    () =>
      (Object.entries(ligands) as [LigandId, number][])
        .filter(([, count]) => count > 0)
        .map(([id, count]) => ({ id, count })),
    [ligands],
  );

  const result = useMemo(
    () => countElectrons(metal, ligandEntries, charge, mmBonds),
    [metal, ligandEntries, charge, mmBonds],
  );

  const adjustLigand = (id: LigandId, delta: number) => {
    setLigands((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(8, prev[id] + delta)),
    }));
  };

  const resetSandbox = () => {
    setMetal("Fe");
    setCharge(0);
    setMmBonds(0);
    setLigands({ ...EMPTY_LIGANDS, Cp: 2 });
  };

  // Build readable formula string for the sandbox complex
  const builtFormula = useMemo(() => {
    const ligStr = ligandEntries
      .map((entry) => {
        const def = LIGAND_LIBRARY.find((l) => l.id === entry.id);
        const sym = entry.id === "Cl" ? "X" : entry.id === "R" ? "R" : def?.formula.replace(/⁻/g, "") ?? entry.id;
        return entry.count > 1 ? `(${sym})${"₀₁₂₃₄₅₆₇₈"[entry.count]}` : `(${sym})`;
      })
      .join("");
    const core = `${metal}${ligStr}`;
    if (charge === 0) return core;
    const abs = Math.abs(charge) > 1 ? formatSubscriptNumber(Math.abs(charge)) : "";
    return `[${core}]${abs}${charge > 0 ? "⁺" : "⁻"}`;
  }, [metal, ligandEntries, charge]);

  const statusText = useMemo(() => {
    if (result.warnings.includes("negative-d") || result.warnings.includes("d-over-10")) {
      return {
        title: { en: "Not a chemically valid complex", zh: "并非化学上合理的配合物" },
        desc: {
          en: "The arithmetic still converges, but the metal's d-electron count is impossible — fix the ligand set or charge first.",
          zh: "两种算法仍会收敛，但金属的 d 电子数不可能成立——请先修正配体组成或电荷。",
        },
      };
    }
    if (result.status === "18e") {
      return {
        title: { en: "18 valence electrons", zh: "18 个价电子" },
        desc: {
          en: "Often closed-shell with strong-field carbonyls. High-spin [Fe(H₂O)₆]²⁺ is also 18e and has four unpaired electrons.",
          zh: "强场羰基配合物常形成闭壳层。但高自旋 [Fe(H₂O)₆]²⁺ 也是 18e，仍有四个未成对电子。",
        },
      };
    }
    if (result.status === "16e") {
      return {
        title: { en: "16 valence electrons", zh: "16 个价电子" },
        desc: {
          en: "Favored by d⁸ square-planar (Rh, Ir, Pd, Pt) and early d⁰ bent metallocenes (Ti, Zr).",
          zh: "常见于 d⁸ 平面四方（Rh、Ir、Pd、Pt）及前过渡 d⁰ 弯曲茂金属（Ti、Zr），易于活化底物。",
        },
      };
    }
    if (result.status === "17e") {
      return {
        title: { en: "17-electron count (odd)", zh: "17 个价电子（奇数）" },
        desc: {
          en: "V(CO)₆ and ferrocenium [FeCp₂]⁺ are paramagnetic mononuclear examples. Reduction, dimerisation and substitution depend on the electronic structure and ligand environment.",
          zh: "V(CO)₆ 和二茂铁鎓 [FeCp₂]⁺ 是顺磁性单核实例。还原、二聚和取代的倾向都与电子结构和配体环境有关。",
        },
      };
    }
    if (result.status === "electron-poor") {
      return {
        title: { en: `${result.ionicTotal}e⁻ electron-deficient`, zh: `${result.ionicTotal}e⁻ 缺电子配合物` },
        desc: {
          en: "Common for early d⁰/d² metals (Schrock catalysts) or bulky low-coordinate Pd(0) intermediates.",
          zh: "常见于前过渡高价态金属（施罗克催化剂）或大位阻低配位 Pd(0) 活性中间体。",
        },
      };
    }
    return {
      title: { en: `${result.ionicTotal}e⁻ above 18e`, zh: `${result.ionicTotal}e⁻ 超过 18 电子` },
      desc: {
        en: "Check the orbital splitting. Some metallocenes and weak-field coordination complexes exceed 18e. Count alone cannot predict stability.",
        zh: "请结合轨道分裂判断。部分茂金属与弱场配合物超过 18e，仅凭总数无法判断稳定性。",
      },
    };
  }, [result]);

  const warnings = useMemo(() => {
    const out: { en: string; zh: string }[] = [];
    if (result.warnings.includes("negative-d")) {
      out.push({
        en: `Impossible: d${result.dCount} — ${result.metal.symbol} (group ${result.metal.group}) cannot reach oxidation state ${result.oxidationRoman}. Remove X-type ligands or decrease the charge.`,
        zh: `不可能的构型：d${result.dCount} —— ${result.metal.symbol}（第 ${result.metal.group} 族）无法达到 ${result.oxidationRoman} 氧化态，请减少 X 型配体或调整电荷。`,
      });
    }
    if (result.warnings.includes("d-over-10")) {
      out.push({
        en: `d${result.dCount} exceeds the 10 electrons a d-shell can hold — the formal oxidation state is unrealistically negative.`,
        zh: `d${result.dCount} 超过 d 轨道最多容纳的 10 个电子——形式氧化态负得不合理。`,
      });
    }
    if (result.warnings.includes("no-ligands")) {
      out.push({
        en: "No ligands yet: add some to build a complex.",
        zh: "尚未添加配体：请先组装配位环境。",
      });
    }
    return out;
  }, [result]);

  const currentQ = quizOrder.length ? QUIZ_QUESTIONS[quizOrder[quizIdx]] : QUIZ_QUESTIONS[0];

  return (
    <section className="count" id="counting">
      <div className="section-head">
        <div>
          <p className="kicker">
            04 — {pickText(lang, { en: "ELECTRON COUNTING LAB", zh: "18 电子计数实验室" }, " / ")}
          </p>
          <h2>
            {primaryText(lang, { en: "Two methods. One answer.", zh: "两种方法，同一答案" })}
            {secondaryText(lang, { en: "Two methods. One answer.", zh: "两种方法，同一答案" }) && (
              <small>两种方法，同一答案</small>
            )}
          </h2>
        </div>

        <div className="light-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "sandbox"}
            className={tab === "sandbox" ? "active" : ""}
            onClick={() => setTab("sandbox")}
          >
            <Calculator size={14} />
            {primaryText(lang, { en: "Interactive Sandbox", zh: "交互式电子计数沙盒" })}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "quiz"}
            className={tab === "quiz" ? "active" : ""}
            onClick={() => setTab("quiz")}
          >
            <Award size={14} />
            {primaryText(lang, { en: "Practice Challenge", zh: "实战挑战测验" })}
          </button>
        </div>
      </div>

      {/* Aligned 3-Step Method Cards */}
      <div className="count-grid">
        <article>
          <span className="num">01</span>
          <h3>
            {primaryText(lang, { en: "Find the oxidation state", zh: "确定形式氧化态" })}
            {secondaryText(lang, { en: "Find the oxidation state", zh: "确定形式氧化态" }) && (
              <small>确定形式氧化态</small>
            )}
          </h3>
          <p>
            {primaryText(lang, {
              en: "Assign closed-shell formal charges to each ligand (X = −1, L = 0). Their sum plus OS(M) equals overall complex charge.",
              zh: "为每个配体分配闭壳层形式电荷（X 型为 −1，L 型为 0），与金属氧化态相加等于配合物总电荷。",
            })}
          </p>
          <div className="formula">OS(M) + Σ ligand charges = charge</div>
        </article>

        <article>
          <span className="num">02</span>
          <h3>
            {primaryText(lang, { en: "Get the d-electron count", zh: "计算金属 d 电子数" })}
            {secondaryText(lang, { en: "Get the d-electron count", zh: "计算金属 d 电子数" }) && (
              <small>计算金属 d 电子数</small>
            )}
          </h3>
          <p>
            {primaryText(lang, {
              en: "Subtract the formal oxidation state from the transition metal’s periodic table group number (Groups 3–12).",
              zh: "用过渡金属在元素周期表中的族数（第 3–12 族）减去其形式氧化态，即得 d 电子数。",
            })}
          </p>
          <div className="formula">d count = group − OS(M)</div>
        </article>

        <article>
          <span className="num">03</span>
          <h3>
            {primaryText(lang, { en: "Sum ligand & M–M electrons", zh: "加总配体与金属键电子" })}
            {secondaryText(lang, { en: "Sum ligand & M–M electrons", zh: "加总配体与金属键电子" }) && (
              <small>加总配体与金属键电子</small>
            )}
          </h3>
          <p>
            {primaryText(lang, {
              en: "Add ligand donations (plus 1e per M–M bond). Always cross-check ionic vs. neutral methods—they must converge identically!",
              zh: "加上配体给电子数（每条金属–金属键另计 1e）。用离子法与中性法交叉验算，两者必然严格收敛于同一数值！",
            })}
          </p>
          <div className="formula">VEC = d count + Σ donated e⁻ + (M–M)</div>
        </article>
      </div>

      <LabLink className="paired-ai-link" to="ai-lab/count">
        <b>{lang==="zh"?"AI 实验":"AI Lab"}</b>
        <span>{lang==="zh"?"用图谱数据拟合电子计数规则":"Fit the counting rule from atlas examples"}</span>
        <span aria-hidden>↗</span>
      </LabLink>

      {/* Interactive Sandbox OR Practice Quiz */}
      {tab === "sandbox" ? (
        <div className="sandbox">
          <div className="sandbox-header">
            <div>
              <span className="sandbox-kicker">
                <Sparkles size={13} />
                {primaryText(lang, {
                  en: "BUILD ANY COMPLEX · LIVE IONIC vs. NEUTRAL CONVERGENCE",
                  zh: "自由组装配合物 · 离子法 vs. 中性法实时双轨验算",
                })}
              </span>
              <h3>{builtFormula}</h3>
            </div>
            <div className="sandbox-quick-presets">
              <span>{primaryText(lang, { en: "Load preset:", zh: "快速载入：" })}</span>
              <select
                className="preset-select"
                aria-label="Load a complex from the atlas"
                value=""
                onChange={(e) => {
                  const c = COMPLEXES.find((x) => x.id === e.target.value);
                  if (c) loadPreset(c);
                }}
              >
                <option value="" disabled>
                  {primaryText(lang, { en: `Atlas (${COMPLEXES.length})…`, zh: `图谱（${COMPLEXES.length}）…` })}
                </option>
                {COMPLEXES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {primaryText(lang, c.name)} · {c.formula} ({c.electrons}e)
                  </option>
                ))}
              </select>
              {["ferrocene", "vaska", "co2co8", "schrock-mo"].map((id) => {
                const c = COMPLEXES.find((x) => x.id === id);
                if (!c) return null;
                return (
                  <button type="button" key={id} className="mini-preset" onClick={() => loadPreset(c)}>
                    {c.name.en.split(" ")[0]} ({c.metal})
                  </button>
                );
              })}
              <button
                type="button"
                className="mini-preset reset-mini"
                onClick={resetSandbox}
                title="Reset"
              >
                <RotateCcw size={12} />
              </button>
            </div>
          </div>

          <div className="sandbox-readout">
            <span aria-live="polite">{result.metal.symbol}({result.oxidationRoman}) · d{formatSubscriptNumber(result.dCount)} · {result.ionicTotal}e⁻</span>
            <a href="#count-result">{lang === "zh" ? "查看验算" : "See math"} ↓</a>
          </div>
          <div className="sandbox-body">
            {/* Left: Mini d-block Periodic Table + Charge / M-M Controls */}
            <div className="sandbox-left">
              <div className="pt-label">
                <span>
                  {primaryText(lang, {
                    en: "1. Select Transition Metal (d-Block Groups 3–12)",
                    zh: "1. 选择过渡金属（d 区第 3–12 族）",
                  })}
                </span>
                <code>
                  {result.metal.symbol} · {primaryText(lang, result.metal.name)} (Grp{" "}
                  {result.metal.group})
                </code>
              </div>

              <div className="pt-groups">
                {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((g) => (
                  <span key={g}>{g}</span>
                ))}
              </div>
              <div className="pt-grid">
                {D_BLOCK_METALS.map((m) => (
                  <button
                    type="button"
                    key={m.symbol}
                    className={m.symbol === metal ? "pt-cell active" : "pt-cell"}
                    onClick={() => setMetal(m.symbol)}
                    title={`${m.symbol} (${m.name.en} / ${m.name.zh}) — Group ${m.group}`}
                  >
                    <small>{m.atomicNumber}</small>
                    <b>{m.symbol}</b>
                  </button>
                ))}
              </div>

              <div className="sandbox-tweaks">
                <div className="tweak-box">
                  <span>
                    {primaryText(lang, { en: "Complex Charge", zh: "配合物总电荷" })}
                  </span>
                  <div className="seg-group">
                    {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((q) => (
                      <button
                        type="button"
                        key={q}
                        className={charge === q ? "active" : ""}
                        onClick={() => setCharge(q)}
                      >
                        {q > 0 ? `+${q}` : q}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="tweak-box">
                  <span>
                    {primaryText(lang, { en: "M–M Bonds", zh: "金属–金属键数" })}
                  </span>
                  <div className="seg-group">
                    {[0, 1, 2, 3].map((b) => (
                      <button
                        type="button"
                        key={b}
                        className={mmBonds === b ? "active" : ""}
                        onClick={() => setMmBonds(b)}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Ligand Palette */}
              <div className="pt-label" style={{ marginTop: 18 }}>
                <span>
                  {primaryText(lang, {
                    en: "2. Add / Remove Ligands (CBC Class)",
                    zh: "2. 增减配体（含 CBC 分类）",
                  })}
                </span>
                <code>
                  {ligandEntries.reduce((s, e) => s + e.count, 0)}{" "}
                  {primaryText(lang, { en: "ligands", zh: "个配体" })}
                </code>
              </div>

              <div className="ligand-palette">
                {LIGAND_LIBRARY.map((lig) => {
                  const count = ligands[lig.id];
                  return (
                    <div
                      key={lig.id}
                      className={count > 0 ? "lig-row active" : "lig-row"}
                    >
                      <div className="lig-info" title={primaryText(lang, lig.note)}>
                        <strong>{lig.formula}</strong>
                        <small>
                          {lig.cbc} · {primaryText(lang, lig.name)}
                        </small>
                      </div>
                      <div className="lig-stepper">
                        <button
                          type="button"
                          onClick={() => adjustLigand(lig.id, -1)}
                          disabled={count === 0}
                          aria-label={`Remove ${lig.formula}`}
                        >
                          <Minus size={12} />
                        </button>
                        <span>{count}</span>
                        <button
                          type="button"
                          onClick={() => adjustLigand(lig.id, 1)}
                          disabled={count >= 8}
                          aria-label={`Add ${lig.formula}`}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Live Convergence Result Card */}
            <div className="sandbox-result" id="count-result">
              <div className={`vec-hero vec-${result.warnings.includes("negative-d") || result.warnings.includes("d-over-10") ? "electron-poor" : result.status}`}>
                <div className="vec-circle">
                  <b>{result.ionicTotal}</b>
                  <span>e⁻</span>
                </div>
                <div>
                  <span className="converge-badge">
                    {result.converged ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                    {result.converged
                      ? primaryText(lang, {
                          en: "Ionic & Neutral converged",
                          zh: "离子法与中性法完全收敛",
                        })
                      : primaryText(lang, { en: "Methods disagree", zh: "两种方法结果不一致" })}
                  </span>
                  <h4>{primaryText(lang, statusText.title)}</h4>
                  <p>{primaryText(lang, statusText.desc)}</p>
                </div>
              </div>

              {warnings.length > 0 && (
                <ul className="count-warnings" role="status">
                  {warnings.map((w) => (
                    <li key={w.en}>
                      <AlertTriangle size={13} />
                      <span>{primaryText(lang, w)}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="result-kpis">
                <div>
                  <span>{primaryText(lang, { en: "Oxidation State", zh: "形式氧化态" })}</span>
                  <strong>
                    {result.metal.symbol}({result.oxidationRoman})
                  </strong>
                </div>
                <div>
                  <span>{primaryText(lang, { en: "d-Electron Count", zh: "d 电子构型" })}</span>
                  <strong>d{formatSubscriptNumber(result.dCount)}</strong>
                </div>
                <div>
                  <span>{primaryText(lang, { en: "Group Number", zh: "金属族数" })}</span>
                  <strong>Grp {result.metal.group}</strong>
                </div>
              </div>

              <div className="method-compare">
                <div className="method-box">
                  <h5>
                    {primaryText(lang, {
                      en: "Ionic Method (Closed-Shell)",
                      zh: "离子法（闭壳层法）",
                    })}
                  </h5>
                  <ul>
                    <li>
                      <span>
                        {result.metal.symbol}({result.oxidationRoman}) d{formatSubscriptNumber(result.dCount)}
                      </span>
                      <b>{result.dCount}e</b>
                    </li>
                    {ligandEntries.map((entry) => {
                      const def = LIGAND_LIBRARY.find((l) => l.id === entry.id)!;
                      return (
                        <li key={entry.id}>
                          <span>
                            {entry.count} × {def.formula} ({def.ionicElectrons}e)
                          </span>
                          <b>+{entry.count * def.ionicElectrons}e</b>
                        </li>
                      );
                    })}
                    {mmBonds > 0 && (
                      <li>
                        <span>
                          {mmBonds} × M–M {primaryText(lang, { en: "bond", zh: "键" })}
                        </span>
                        <b>+{mmBonds}e</b>
                      </li>
                    )}
                  </ul>
                  <div className="method-sum">
                    <span>{primaryText(lang, { en: "Total VEC", zh: "总价电子 VEC" })}</span>
                    <strong>{result.ionicTotal}e⁻</strong>
                  </div>
                </div>

                <div className="method-box">
                  <h5>
                    {primaryText(lang, {
                      en: "Neutral (Covalent) Method",
                      zh: "中性法（共价法）",
                    })}
                  </h5>
                  <ul>
                    <li>
                      <span>
                        {result.metal.symbol} (Grp {result.metal.group})
                      </span>
                      <b>{result.metal.group}e</b>
                    </li>
                    {charge !== 0 && (
                      <li>
                        <span>
                          {primaryText(lang, { en: "Charge adjustment", zh: "电荷校正" })} (
                          {charge > 0 ? `+${charge}` : charge})
                        </span>
                        <b>
                          {result.neutralChargeAdjustment > 0
                            ? `+${result.neutralChargeAdjustment}e`
                            : `${result.neutralChargeAdjustment}e`}
                        </b>
                      </li>
                    )}
                    {ligandEntries.map((entry) => {
                      const def = LIGAND_LIBRARY.find((l) => l.id === entry.id)!;
                      return (
                        <li key={entry.id}>
                          <span>
                            {entry.count} × {def.formula} ({def.neutralElectrons}e)
                          </span>
                          <b>+{entry.count * def.neutralElectrons}e</b>
                        </li>
                      );
                    })}
                    {mmBonds > 0 && (
                      <li>
                        <span>
                          {mmBonds} × M–M {primaryText(lang, { en: "bond", zh: "键" })}
                        </span>
                        <b>+{mmBonds}e</b>
                      </li>
                    )}
                  </ul>
                  <div className="method-sum">
                    <span>{primaryText(lang, { en: "Total VEC", zh: "总价电子 VEC" })}</span>
                    <strong>{result.neutralTotal}e⁻</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="quiz-card">
          <div className="quiz-top">
            <span className="sandbox-kicker">
              <Award size={14} />
              {primaryText(lang, { en: "CHALLENGE QUESTION", zh: "电子计数挑战题" })}{" "}
              {String(quizIdx + 1).padStart(2, "0")} / {String(QUIZ_QUESTIONS.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="mini-preset quiz-shuffle"
              onClick={() => {
                const order = QUIZ_QUESTIONS.map((_, i) => i);
                for (let i = order.length - 1; i > 0; i--) {
                  const j = Math.floor(Math.random() * (i + 1));
                  [order[i], order[j]] = [order[j], order[i]];
                }
                setQuizOrder(order);
                setQuizIdx(0);
                setPickedChoice(null);
                setShowHint(false);
                setScore(0);
                setAnsweredCount(0);
              }}
            >
              <Shuffle size={12} />
              {primaryText(lang, { en: "Shuffle & restart", zh: "打乱并重新开始" })}
            </button>
            <div className="quiz-score">
              {primaryText(lang, { en: "Score:", zh: "得分：" })}{" "}
              <b>
                {score} / {answeredCount}
              </b>
            </div>
          </div>

          <div className="quiz-prompt">
            <code>{currentQ.formula}</code>
            <h3><Duo lang={lang} text={currentQ.name} /></h3>
            <p>
              {primaryText(lang, {
                en: "What is the total valence electron count (VEC) at the indicated metal?",
                zh: "指定金属中心的价电子数（VEC）是多少？",
              })}
            </p>
          </div>

          <div className="quiz-choices">
            {currentQ.choices.map((val) => {
              const isPicked = pickedChoice === val;
              const isCorrect = val === currentQ.correctVec;
              let cls = "quiz-choice";
              if (pickedChoice !== null) {
                if (isCorrect) cls += " correct";
                else if (isPicked) cls += " wrong";
              }
              return (
                <button
                  type="button"
                  key={val}
                  className={cls}
                  disabled={pickedChoice !== null}
                  onClick={() => {
                    setPickedChoice(val);
                    setAnsweredCount((c) => c + 1);
                    if (val === currentQ.correctVec) {
                      setScore((s) => s + 1);
                    }
                  }}
                >
                  <b>{val}</b>e⁻
                </button>
              );
            })}
          </div>

          {pickedChoice === null ? (
            <div className="quiz-hint-bar">
              <button
                type="button"
                className="mini-preset"
                onClick={() => setShowHint((h) => !h)}
              >
                {showHint
                  ? primaryText(lang, { en: "Hide hint", zh: "隐藏提示" })
                  : primaryText(lang, { en: "Show hint", zh: "查看思路提示" })}
              </button>
              {showHint && <p><Duo lang={lang} text={currentQ.hint} /></p>}
            </div>
          ) : (
            <div
              className={`quiz-feedback ${
                pickedChoice === currentQ.correctVec ? "ok" : "err"
              }`}
            >
              <div>
                {pickedChoice === currentQ.correctVec ? (
                  <strong>
                    <CheckCircle2 size={16} />{" "}
                    {primaryText(lang, { en: "Exact match!", zh: "回答正确！" })}
                  </strong>
                ) : (
                  <strong>
                    <XCircle size={16} />{" "}
                    {primaryText(lang, {
                      en: `Correct answer: ${currentQ.correctVec}e⁻`,
                      zh: `正确答案：${currentQ.correctVec}e⁻`,
                    })}
                  </strong>
                )}
                <p><Duo lang={lang} text={currentQ.explanation} /></p>
              </div>
              <button
                type="button"
                className="primary"
                onClick={() => {
                  if (quizIdx + 1 === quizOrder.length) {
                    setQuizIdx(0);
                    setScore(0);
                    setAnsweredCount(0);
                  } else setQuizIdx(quizIdx + 1);
                  setPickedChoice(null);
                  setShowHint(false);
                }}
              >
                {primaryText(lang, quizIdx + 1 === quizOrder.length
                  ? { en: "New round", zh: "开始新一轮" }
                  : { en: "Next question →", zh: "下一题 →" })}
              </button>
            </div>
          )}
        </div>
      )}

      {/* CBC Ligand Classification Reference Table */}
      <div className="method-table">
        <div>
          <b>{pickText(lang, { en: "CBC Class", zh: "CBC 配体分类" }, " / ")}</b>
          <b>{pickText(lang, { en: "Ionic Method", zh: "离子法" }, " / ")}</b>
          <b>{pickText(lang, { en: "Neutral Method", zh: "中性法" }, " / ")}</b>
          <b>{pickText(lang, { en: "Classic Examples", zh: "代表性配体" }, " / ")}</b>
        </div>
        <div>
          <span>L</span>
          <span>2e, charge 0</span>
          <span>2e</span>
          <span>CO, PR₃, NHC, η²-alkene</span>
        </div>
        <div>
          <span>X</span>
          <span>2e, charge −1</span>
          <span>1e</span>
          <span>H, Cl, Br, CH₃, Ar, OR</span>
        </div>
        <div>
          <span>LX</span>
          <span>4e, charge −1</span>
          <span>3e</span>
          <span>η³-allyl, carboxylate, amidinate</span>
        </div>
        <div>
          <span>L₂X</span>
          <span>6e, charge −1</span>
          <span>5e</span>
          <span>η⁵-Cp, η⁵-Cp*, η⁵-indenyl</span>
        </div>
        <div>
          <span>L₂</span>
          <span>4e, q = 0</span>
          <span>4e</span>
          <span>κ²-en, κ²-bpy, η⁴-C₄H₆</span>
        </div>
        <div>
          <span>L₃</span>
          <span>6e, charge 0</span>
          <span>6e</span>
          <span>η⁶-C₆H₆ (benzene), η⁶-arene</span>
        </div>
        <div>
          <span>X₂ / X₂L</span>
          <span>4e (−2) / 6e (−2)</span>
          <span>2e / 4e</span>
          <span>=CHR (Schrock) / ≡NAr (linear imido)</span>
        </div>
      </div>

      <details className="donor-notes">
        <summary>{pickText(lang, { en: "Ligand guide", zh: "配体给电子速查表" })} · {LIGAND_LIBRARY.length}</summary>
        <div>{LIGAND_LIBRARY.map(lig => <article key={lig.id}>
          <b>{lig.formula} · {lig.cbc}</b>
          <p>{pickText(lang, lig.note)}</p>
          <small>{primaryText(lang, { en: "Ionic", zh: "离子法" })} {lig.ionicElectrons}e (q = {lig.ionicCharge}) · {primaryText(lang, { en: "Neutral", zh: "中性法" })} {lig.neutralElectrons}e</small>
        </article>)}</div>
      </details>

      {/* Why 18 Electrons Conceptual Card */}
      <div className="rule">
        <div>
          <BookOpen size={20} />
          <span>{primaryText(lang, { en: "WHY 18?", zh: "为何是 18？" })}</span>
        </div>
        <p>
          {lang === "zh"
            ? "过渡金属的九个价轨道（1 个 ns、3 个 np、5 个 (n−1)d）共可容纳 18 个电子；当成键轨道与非键轨道全部填满且反键轨道保持空置时，配合物往往获得类稀有气体的热力学稳定构型。"
            : "Nine transition-metal valence orbitals—one ns, three np, and five (n−1)d—hold up to 18 electrons. Filling all bonding and nonbonding orbitals while leaving antibonding levels empty creates a noble-gas-like closed shell."}
        </p>
        <p>
          {lang === "en"
            ? "CO lowers the metal-rich t₂g set by π backbonding in octahedral complexes. A large gap to the σ-antibonding set favours low-spin d⁶ and makes the 18e rule useful for these carbonyls."
            : "在八面体羰基配合物中，π 返馈降低以金属为主的 t₂g 轨道能量。它与 σ 反键组之间的能隙增大，低自旋 d⁶ 因而有利，这是 18e 规则特别适用于这类羰基配合物的原因。"}
        </p>
        <b>
          {primaryText(lang, {
            en: "Guide, not law: d⁸ square-planar (16e), early d⁰ bent metallocenes (16e Cp₂TiCl₂), Schrock catalysts (14e), and M–M bonded clusters illuminate the rule’s boundaries.",
            zh: "指导原则而非铁律：d⁸ 平面四方 (16e)、前过渡 d⁰ 弯曲茂金属 (16e Cp₂TiCl₂)、施罗克催化剂 (14e) 与金属–金属键簇合物清晰勾勒出规则边界。",
          })}
        </b>
      </div>
    </section>
  );
}
