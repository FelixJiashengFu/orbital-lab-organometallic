"use client";

import {
  ArrowRight,
  Atom,
  BookOpen,
  Calculator,
  ChevronRight,
  ExternalLink,
  Languages,
  Network,
  FlaskConical,
  Search,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { AtlasComparison, DOrbitalMiniChart } from "./components/AtlasComparison";
import { AIStudio } from "./components/ai/AIStudio";
import { AI_CASES } from "./data/ai/cases";
import { FieldPreview } from "./components/FieldLab";
import { ExperimentBench } from "./components/ExperimentBench";
import { StudyGuide } from "./components/StudyGuide";
import { Duo, RelatedLesson } from "./components/StudyLinks";
import { rememberSelection, useLabRoute } from "./components/LabLink";
import { LESSONS } from "./data/lessons";
import { QUIZ_QUESTIONS } from "./data/countingQuiz";
import { atlasConformer } from "./lib/conformations";
import { searchKey } from "./lib/study";
import { ElectronCountingLab } from "./components/ElectronCountingLab";
import { MoleculeViewer3D } from "./components/MoleculeViewer3D";
import { OrbitalLabSection } from "./components/OrbitalLabSection";
import { ReactionStudio } from "./components/ReactionStudio";
import { PointGroup } from "./lib/pointGroup";
import { CATALYTIC_CYCLES } from "./data/cycles";
import { REACTIONS } from "./data/reactions";
import {
  COMPLEXES,
  type ComplexCategory,
  type ComplexDef,
} from "./data/complexes";
import {
  langButtonLabel,
  nextLang,
  pickText,
  primaryText,
  secondaryText,
  type Lang,
} from "./lib/i18n";

const CATEGORIES: { id: ComplexCategory; label: { en: string; zh: string } }[] =
  [
    { id: "all", label: { en: "All", zh: "全部" } },
    { id: "metallocene", label: { en: "Metallocenes", zh: "茂金属" } },
    { id: "carbonyl", label: { en: "Carbonyls", zh: "羰基配合物" } },
    { id: "coordination", label: { en: "Coordination", zh: "配位化学" } },
    { id: "catalyst", label: { en: "Catalysts", zh: "催化核心" } },
    { id: "pi-carbene", label: { en: "π & Carbenes", zh: "π 配合物与卡宾" } },
  ];

export default function Home() {
  const [selectedId, setSelectedId] = useState<string>(COMPLEXES[0].id);
  const [category, setCategory] = useState<ComplexCategory>("all");
  const [query, setQuery] = useState("");
  const [lang, setLang] = useState<Lang>("both");

  // Remember the learner's language choice and keep <html lang> honest for screen readers.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("orbital-lab-lang");
      // Read after hydration so the static HTML (always "both") matches the first client render.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved === "en" || saved === "zh" || saved === "both") setLang(saved);
    } catch {
      /* storage unavailable (private mode / sandboxed webview) */
    }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    try {
      window.localStorage.setItem("orbital-lab-lang", lang);
    } catch {
      /* ignore */
    }
  }, [lang]);
  const [sandboxPreset, setSandboxPreset] = useState<{
    complex: ComplexDef | null;
    seq: number;
  }>({ complex: null, seq: 0 });

  useLabRoute("complex", "explore", (_, id) => {
    if (!COMPLEXES.some(c => c.id === id)) return false;
    setQuery("");
    setCategory("all");
    setSelectedId(id);
    return true;
  });

  const filteredComplexes = useMemo(() => {
    const q = searchKey(query.trim());
    return COMPLEXES.filter((c) => {
      if (category !== "all" && c.category !== category) return false;
      if (!q) return true;
      return (
        searchKey(c.name.en).includes(q) ||
        c.name.zh.toLowerCase().includes(q) ||
        searchKey(c.formula).includes(q) ||
        searchKey(c.id).includes(q) ||
        searchKey(c.dCount) === q ||
        searchKey(c.formula.replace(/η[²³⁴⁵⁶]-/g, "").replaceAll("C₅H₅","Cp")).includes(q) ||
        c.metal.toLowerCase().includes(q) ||
        searchKey(c.geometry.en).includes(q) ||
        c.geometry.zh.includes(q) ||
        searchKey(c.pointGroup).includes(q) ||
        `${c.electrons}e`.includes(q)
      );
    });
  }, [category, query]);

  // If the active filter hides the selected complex, show the first visible one
  // instead of leaving an invisible selection in the 3D viewer.
  const [unbridged, setUnbridged] = useState(false);
  const [eclipsed, setEclipsed] = useState(false);
  const baseMol =
    filteredComplexes.find((c) => c.id === selectedId) ??
    filteredComplexes[0] ??
    COMPLEXES.find((c) => c.id === selectedId) ??
    COMPLEXES[0];
  const mol = useMemo(() => atlasConformer(baseMol, unbridged, eclipsed), [baseMol, unbridged, eclipsed]);
  const molIndex = COMPLEXES.findIndex((c) => c.id === mol.id);

  const handleLoadIntoSandbox = (complex: ComplexDef) => {
    setSandboxPreset((prev) => ({ complex, seq: prev.seq + 1 }));
    const el = document.getElementById("counting");
    if (el) {
      el.scrollIntoView({ behavior: "auto" });
    }
  };

  return (
    <main>
      <nav>
        <a className="brand" href="#top">
          <Atom size={22} /> ORBITAL<span>LAB</span>
        </a>
        <div className="navlinks">
          <a className="study-nav" href="#learn"><BookOpen size={14} /> {primaryText(lang, { en:"Lessons", zh:"专题课程" })}</a>
          <a className="ai-nav" href="#ai"><Network size={15}/>{lang==="zh"?"AI 专题":"AI Lab"}</a>
          <a href="#explore">
            {primaryText(lang, { en: "Complexes", zh: "分子图谱" })}
          </a>
          <a href="#reactions">
            {primaryText(lang, { en: "Reactions", zh: "机理与循环" })}
          </a>
          <a href="#orbitals">
            {primaryText(lang, { en: "Orbitals & IR", zh: "轨道与光谱" })}
          </a>
          <a href="#counting">
            {primaryText(lang, { en: "Counting", zh: "电子计数" })}
          </a>
          <a href="#experiments">{primaryText(lang, { en:"Experiments", zh:"模型实验" })}</a>
        </div>
        <button
          type="button"
          className="lang"
          aria-label="切换语言 Switch language"
          onClick={() => setLang((prev) => nextLang(prev))}
        >
          <Languages size={15} />
          <span>{langButtonLabel(lang)}</span>
        </button>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="top">
        <div className="hero-inner">
          <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={14} />
            <span>
              {pickText(
                lang,
                {
                  en: "INTERACTIVE ORGANOMETALLIC CHEMISTRY",
                  zh: "交互式有机金属化学实验室",
                },
                " · ",
              )}
            </span>
          </div>

          <h1 lang={lang === "zh" ? "zh-CN" : "en"}>
            {lang === "zh" ? (
              <>
                看见化学键，
                <br />
                <em>读懂催化演变。</em>
              </>
            ) : (
              <>
                See the bonds.
                <br />
                <em>Understand the change.</em>
              </>
            )}
          </h1>

          <p className="hero-lead">
            {primaryText(lang, {
              en: `Explore ${COMPLEXES.length} complexes in 3D. Use orbital diagrams, spectra and reaction animations to explain why molecules with the same electron count can behave so differently.`,
              zh: `从 ${COMPLEXES.length} 个三维配合物出发，结合轨道排布、光谱证据与反应动画，解释电子数相同的分子为何表现出不同的磁性与反应性。`,
            })}
          </p>

          <div className="hero-actions">
            <a className="primary" href="#learn">
              {primaryText(lang, {
                en: `Explore ${LESSONS.length} lessons`,
                zh: `进入 ${LESSONS.length} 节专题课`,
              })}
              <ArrowRight size={17} />
            </a>
            <a className="secondary hero-ai" href="#ai">
              <Network size={16} aria-hidden/> {lang==="zh"?"AI 专题":"AI × Chemistry"}
            </a>
            <a className="secondary" href="#explore">
              <Atom size={15} />
              {primaryText(lang, {
                en: "3D atlas",
                zh: "三维图谱",
              })}
            </a>
            <a className="secondary" href="#experiments">
              <FlaskConical size={15} />
              {primaryText(lang, {
                en: "Try an experiment",
                zh: "动手做实验",
              })}
            </a>
          </div>

          </div>
          <FieldPreview lang={lang} />
          <div className="hero-stats">
            <span>
              <b>{COMPLEXES.length}</b>
              {primaryText(lang, {
                en: "true-3D complexes",
                zh: "真实 3D 配合物",
              })}
            </span>
            <span>
              <b>{REACTIONS.length} + {CATALYTIC_CYCLES.length}</b>
              {primaryText(lang, {
                en: "mechanisms & catalytic cycles",
                zh: "基元机理与催化循环",
              })}
            </span>
            <span>
              <b>{LESSONS.length+QUIZ_QUESTIONS.length+AI_CASES.length}</b>
              {primaryText(lang, {
                en: "practice questions",
                zh: "道练习与自测",
              })}
            </span>
            <span><b>{AI_CASES.length}</b>{lang==="zh"?"个配套 AI 案例":"paired AI cases"}</span>
            <span>
              <b>EN / 中</b>
              {primaryText(lang, {
                en: "full bilingual lab",
                zh: "全站双语切换",
              })}
            </span>
          </div>
        </div>
      </section>

      {/* Section 01 — True 3D Molecular Atlas */}
      <section className="lab" id="explore" tabIndex={-1}>
        <div className="section-head">
          <div>
            <p className="kicker">
              01 —{" "}
              {pickText(
                lang,
                { en: "3D MOLECULAR ATLAS", zh: "3D 分子构型图谱" },
                " / ",
              )}
            </p>
            <h2>
              {primaryText(lang, {
                en: "Landmark complexes, in true 3D",
                zh: "经典配合物，真实三维呈现",
              })}
              {secondaryText(lang, {
                en: "Landmark complexes, in true 3D",
                zh: "经典配合物，真实三维呈现",
              }) && <small>经典配合物，真实三维呈现</small>}
            </h2>
          </div>

          <div className="atlas-filters">
            <div className="filter-pills">
              {CATEGORIES.map((cat) => (
                <button
                  type="button"
                  key={cat.id}
                  className={category === cat.id ? "active" : ""}
                  onClick={() => setCategory(cat.id)}
                >
                  {primaryText(lang, cat.label)}{" "}
                  <span className="pill-count">
                    {cat.id === "all"
                      ? COMPLEXES.length
                      : COMPLEXES.filter((c) => c.category === cat.id).length}
                  </span>
                </button>
              ))}
            </div>
            <label className="search-box">
              <Search size={13} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={primaryText(lang, {
                  en: "Search metal, formula…",
                  zh: "搜索金属或分子式…",
                })}
                aria-label={lang==="zh" ? "搜索配合物" : "Search complexes"}
              />
            </label>
          </div>
        </div>

        <div className="atlas">
          <aside aria-label={lang==="zh" ? "选择配合物" : "Complex selector"}>
            {filteredComplexes.length === 0 ? (
              <div className="empty-list">
                {primaryText(lang, {
                  en: "No matching complexes.",
                  zh: "未找到匹配的配合物。",
                })}
              </div>
            ) : (
              filteredComplexes.map((m) => (
                <button
                  type="button"
                  key={m.id}
                  data-reveal={m.id === mol.id}
                  aria-pressed={m.id === mol.id}
                  className={m.id === mol.id ? "active" : ""}
                  onClick={() => { setSelectedId(m.id); rememberSelection("complex",m.id); }}
                >
                  <i style={{ background: m.metalColor }} />
                  <span>
                    {primaryText(lang, m.name)}
                    <small>
                      {lang === "both" ? `${m.name.zh} · ` : ""}
                      {m.formula}
                    </small>
                  </span>
                  <em className="e-tag">{m.electrons}e</em>
                  <ChevronRight size={15} />
                </button>
              ))
            )}
          </aside>

          <MoleculeViewer3D complex={mol} lang={lang} setCo2Unbridged={setUnbridged} setEclipsedCp={setEclipsed} />

          <article className="facts" key={mol.id}>
            <div className="facts-top-row">
              <p className="serial">
                {primaryText(lang, { en: "COMPLEX", zh: "配合物" })}{" "}
                {String(molIndex + 1).padStart(2, "0")} / {COMPLEXES.length}
              </p>
              <PointGroup className="pg-pill" value={mol.pointGroup} />
            </div>

            <h3>
              {primaryText(lang, mol.name)}
              {secondaryText(lang, mol.name) && <small>{mol.name.zh}</small>}
            </h3>

            <code className="formula-badge">{mol.formula}</code>
            <RelatedLesson target={"complex/" + mol.id} lang={lang} />

            <p className="facts-note"><Duo lang={lang} text={mol.note} /></p>

            <div className="facts-callout">
              <span>
                {primaryText(lang, { en: "Structural key", zh: "结构要点" })}
              </span>
              <p><Duo lang={lang} text={mol.highlight} /></p>
            </div>

            <div className="facts-callout spec">
              <span>
                {primaryText(lang, { en: "Spectroscopy", zh: "波谱特征" })}
              </span>
              <p><Duo lang={lang} text={mol.spectroscopy} /></p>
            </div>

            <dl>
              <div>
                <dt>
                  {pickText(lang, { en: "Geometry", zh: "构型" }, " / ")}
                </dt>
                <dd>{primaryText(lang, mol.geometry)}</dd>
              </div>
              <div>
                <dt>
                  {pickText(
                    lang,
                    { en: "Oxidation state", zh: "氧化态" },
                    " / ",
                  )}
                </dt>
                <dd>
                  {mol.metal}({mol.oxidation})
                </dd>
              </div>
              <div>
                <dt>
                  {pickText(lang, { en: "d count", zh: "d 电子数" }, " / ")}
                </dt>
                <dd>{mol.dCount}</dd>
              </div>
              <div>
                <dt>
                  {pickText(
                    lang,
                    { en: "Ligand donation", zh: "配体给电子" },
                    " / ",
                  )}
                </dt>
                <dd>{primaryText(lang, mol.donors)}</dd>
              </div>
            </dl>

            <DOrbitalMiniChart complex={mol} lang={lang} />

            <div className="electron">
              <span>
                <b>{mol.electrons}</b>e⁻
              </span>
              <div>
                <strong>
                  {mol.electrons === 18
                    ? primaryText(lang, {
                        en: mol.perMetal
                          ? "18e⁻ per metal (M–M bonded)"
                          : "18-electron count",
                        zh: mol.perMetal
                          ? "单金属 18e⁻（含 M–M 键）"
                          : "18 电子计数",
                      })
                    : primaryText(lang, {
                        en: `${mol.electrons}-electron count`,
                        zh: `${mol.electrons} 电子计数`,
                      })}
                </strong>
                <small>{primaryText(lang, mol.ionicBreakdown)}</small>
                <small>{primaryText(lang, mol.neutralBreakdown)}</small>
              </div>
            </div>

            <button
              type="button"
              className="sandbox-jump-btn"
              onClick={() => handleLoadIntoSandbox(mol)}
            >
              <Calculator size={14} />
              {primaryText(lang, {
                en: "Verify in 18e⁻ Electron Counter",
                zh: "在 18e⁻ 沙盒中逐步验算",
              })}
              <ArrowRight size={14} />
            </button>
          </article>
        </div>
        <AtlasComparison current={mol} lang={lang} />
      </section>

      {/* Section 02 — Animated Reaction Studio & Catalytic Cycles */}
      <ReactionStudio lang={lang} />

      {/* Section 03 — Orbital Interactions, Live Backbonding IR Simulator & Tolman Map */}
      <OrbitalLabSection lang={lang} />

      {/* Section 04 — Interactive Electron Counting Sandbox & Quiz */}
      <ElectronCountingLab
        key={sandboxPreset.seq}
        lang={lang}
        loadedComplex={sandboxPreset.complex}
      />

      <ExperimentBench lang={lang} />
      <StudyGuide lang={lang} />
      <AIStudio lang={lang} />

      <footer>
        <a className="brand" href="#top">
          <Atom size={20} /> ORBITAL<span>LAB</span>
        </a>
        <p>
          {pickText(
            lang,
            {
              en: "Built for curious organometallic chemists",
              zh: "为好奇的有机金属化学学习者而作",
            },
            " · ",
          )}
        </p>
        <a
          className="footer-repo"
          href="https://github.com/FelixJiashengFu/orbital-lab-organometallic"
          target="_blank"
          rel="noreferrer"
        >
          <ExternalLink size={13} />
          <span>FelixJiashengFu/orbital-lab-organometallic</span>
        </a>
      </footer>
    </main>
  );
}
