"use client";

import {
  ArrowRight,
  Atom,
  Calculator,
  ChevronRight,
  ExternalLink,
  Languages,
  Play,
  Search,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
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
    { id: "carbonyl", label: { en: "Carbonyls", zh: "羰基簇合物" } },
    { id: "catalyst", label: { en: "Catalysts", zh: "催化核心" } },
    { id: "pi-carbene", label: { en: "π & Carbenes", zh: "π 配合物与卡宾" } },
  ];

function DOrbitalMiniChart({
  complex,
  lang,
}: {
  complex: ComplexDef;
  lang: Lang;
}) {
  return (
    <div className="d-split-box">
      <div className="d-split-head">
        <span>{primaryText(lang, complex.dSplittingTitle)}</span>
        <code>{complex.dCount}</code>
      </div>
      <div className="d-levels">
        {complex.dLevels.map((lvl) => (
          <div key={lvl.label} className="d-level-row">
            <span className="d-level-lbl">{lvl.label}</span>
            <div className="d-bars">
              {Array.from({ length: lvl.orbitals }).map((_, idx) => (
                <span
                  key={idx}
                  className={`d-orb ${lvl.electrons > 0 ? "filled" : "empty"}`}
                  title={lvl.electrons === 2 ? "2e⁻ (↑↓)" : lvl.electrons === 1 ? "1e⁻ (↑)" : "0e⁻ (empty)"}
                >
                  {lvl.electrons === 2 ? "⇅" : lvl.electrons === 1 ? "↑" : ""}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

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

  const filteredComplexes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMPLEXES.filter((c) => {
      if (category !== "all" && c.category !== category) return false;
      if (!q) return true;
      return (
        c.name.en.toLowerCase().includes(q) ||
        c.name.zh.toLowerCase().includes(q) ||
        c.formula.toLowerCase().includes(q) ||
        c.metal.toLowerCase().includes(q) ||
        c.geometry.en.toLowerCase().includes(q) ||
        c.geometry.zh.includes(q) ||
        c.pointGroup.toLowerCase().includes(q) ||
        `${c.electrons}e`.includes(q)
      );
    });
  }, [category, query]);

  // If the active filter hides the selected complex, show the first visible one
  // instead of leaving an invisible selection in the 3D viewer.
  const mol =
    filteredComplexes.find((c) => c.id === selectedId) ??
    filteredComplexes[0] ??
    COMPLEXES.find((c) => c.id === selectedId) ??
    COMPLEXES[0];
  const molIndex = COMPLEXES.findIndex((c) => c.id === mol.id);

  const handleLoadIntoSandbox = (complex: ComplexDef) => {
    setSandboxPreset((prev) => ({ complex, seq: prev.seq + 1 }));
    const el = document.getElementById("counting");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main>
      <nav>
        <a className="brand" href="#top">
          <Atom size={22} /> ORBITAL<span>LAB</span>
        </a>
        <div className="navlinks">
          <a href="#explore">
            {primaryText(lang, { en: "Complexes", zh: "分子图谱" })}
          </a>
          <a href="#reactions">
            {primaryText(lang, { en: "Mechanisms & Cycles", zh: "机理与循环" })}
          </a>
          <a href="#orbitals">
            {primaryText(lang, { en: "Orbitals & IR", zh: "轨道与光谱" })}
          </a>
          <a href="#counting">
            {primaryText(lang, { en: "18e⁻ Counting", zh: "电子计数" })}
          </a>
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

          <h1>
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
              en: `Inspect ${COMPLEXES.length} landmark organometallic complexes in true 3D geometry, animate elementary steps and catalytic cycles, simulate π-backbonding IR shifts, and verify 18-electron counts with dual-method precision.`,
              zh: `在真实 3D 构型中探索 ${COMPLEXES.length} 个里程碑有机金属配合物，实时演播基元反应与催化循环，模拟 π 返馈红外光谱偏移，并用离子法与中性法双轨精通 18 电子计数。`,
            })}
          </p>

          <div className="hero-actions">
            <a className="primary" href="#explore">
              {primaryText(lang, {
                en: "Enter the 3D Molecular Lab",
                zh: "进入 3D 分子实验室",
              })}
              <ArrowRight size={17} />
            </a>
            <a className="secondary" href="#reactions">
              <Play size={15} />
              {primaryText(lang, {
                en: "Run mechanisms & cycles",
                zh: "运行反应机理与催化循环",
              })}
            </a>
            <a className="secondary" href="#counting">
              <Calculator size={15} />
              {primaryText(lang, {
                en: "18e⁻ Sandbox",
                zh: "18e⁻ 计数沙盒",
              })}
            </a>
          </div>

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
              <b>IR + 18e⁻</b>
              {primaryText(lang, {
                en: "live simulators & quiz",
                zh: "光谱模拟器与测验",
              })}
            </span>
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
      <section className="lab" id="explore">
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
                aria-label="Search organometallic complexes"
              />
            </label>
          </div>
        </div>

        <div className="atlas">
          <aside aria-label="Complex selector">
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
                  className={m.id === mol.id ? "active" : ""}
                  onClick={() => setSelectedId(m.id)}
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

          <MoleculeViewer3D complex={mol} lang={lang} />

          <article className="facts">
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

            <p className="facts-note">{primaryText(lang, mol.note)}</p>

            <div className="facts-callout">
              <span>
                {primaryText(lang, { en: "Structural key", zh: "结构要点" })}
              </span>
              <p>{primaryText(lang, mol.highlight)}</p>
            </div>

            <div className="facts-callout spec">
              <span>
                {primaryText(lang, { en: "Spectroscopy", zh: "波谱特征" })}
              </span>
              <p>{primaryText(lang, mol.spectroscopy)}</p>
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
                          : "18-electron closed shell",
                        zh: mol.perMetal
                          ? "单金属 18e⁻（含 M–M 键）"
                          : "18 电子稳定闭壳层",
                      })
                    : primaryText(lang, {
                        en: `${mol.electrons}-electron unsaturated complex`,
                        zh: `${mol.electrons} 电子不饱和配合物`,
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
