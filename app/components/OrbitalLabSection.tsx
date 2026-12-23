"use client";

import { Duo } from "./StudyLinks";
import { LabLink } from "./LabLink";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { CARBONYL_SERIES, TOLMAN_LIGANDS } from "../data/orbitals";
import type { Lang } from "../lib/i18n";
import { pickText, primaryText, secondaryText } from "../lib/i18n";

export function OrbitalLabSection({ lang }: { lang: Lang }) {
  // Default to Cr(CO)6 (index 2, backbonding = 48)
  const [backbonding, setBackbonding] = useState(48);
  const [selectedTolmanId, setSelectedTolmanId] = useState("pph3");

  // Interpolate illustrative values between representative CO stretches.
  const t = backbonding / 100;
  let lo = CARBONYL_SERIES[0];
  let hi = CARBONYL_SERIES[CARBONYL_SERIES.length - 1];
  for (let i = 0; i < CARBONYL_SERIES.length - 1; i++) {
    const a = CARBONYL_SERIES[i];
    const b = CARBONYL_SERIES[i + 1];
    if (backbonding >= a.backbondingLevel && backbonding <= b.backbondingLevel) {
      lo = a;
      hi = b;
      break;
    }
  }
  const span = Math.max(1, hi.backbondingLevel - lo.backbondingLevel);
  const f = Math.max(0, Math.min(1, (backbonding - lo.backbondingLevel) / span));
  const nuCO = Math.round(lo.nuCO + (hi.nuCO - lo.nuCO) * f);
  const bondOrder = (lo.bondOrderCO + (hi.bondOrderCO - lo.bondOrderCO) * f).toFixed(2);
  const coLength = (lo.coLengthAngstrom + (hi.coLengthAngstrom - lo.coLengthAngstrom) * f).toFixed(3);
  const mcLength = backbonding < CARBONYL_SERIES[1].backbondingLevel ? "—" : `${(lo.mcLengthAngstrom + (hi.mcLengthAngstrom - lo.mcLengthAngstrom) * f).toFixed(2)} Å`;

  // Nearest textbook complex match
  const nearestPreset = CARBONYL_SERIES.reduce((best, cur) =>
    Math.abs(cur.backbondingLevel - backbonding) <
    Math.abs(best.backbondingLevel - backbonding)
      ? cur
      : best,
  );

  // Simulated FTIR spectrum path (wavenumber 2250 -> 1680 cm^-1, standard IR high-to-low left-to-right!)
  const minW = 1680;
  const maxW = 2250;
  const wToX = (w: number) => 28 + ((maxW - w) / (maxW - minW)) * 284;
  const irPts: string[] = [];
  for (let i = 0; i <= 110; i++) {
    const w = maxW - (i / 110) * (maxW - minW);
    const x = wToX(w);
    const peak = Math.exp(-Math.pow((w - nuCO) / 22, 2));
    // Transmittance style dips downward like real FTIR!
    const y = 24 + peak * 84;
    irPts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }

  const freeCoX = wToX(2143);
  const peakX = wToX(nuCO);

  // Orbital geometry dynamics: M-C contracts slightly, C-O stretches slightly with backbonding
  const mcDist = 112 - t * 18;
  const coDist = 64 + t * 18;
  const mX = 118;
  const cX = mX + mcDist;
  const oX = cX + coDist;
  const cy = 104;

  const selectedTolman =
    TOLMAN_LIGANDS.find((l) => l.id === selectedTolmanId) ?? TOLMAN_LIGANDS[3];

  const conceptCards = [
    {
      from: "π(C=C)",
      to: "M(dσ)",
      accent: "sigma",
      title: { en: "Alkene σ-donation", zh: "烯烃 π→σ 给电子" },
      body: {
        en: "The filled ligand π(C=C) orbital donates electron density head-on into an empty metal orbital with matching σ symmetry.",
        zh: "充满电子的烯烃 π(C=C) 轨道向金属对称性匹配的 σ 型空轨道提供电子密度。",
      },
    },
    {
      from: "M(dπ)",
      to: "π*(C=C)",
      accent: "pi",
      title: { en: "Alkene π back-donation", zh: "烯烃 π 返馈成键" },
      body: {
        en: "Filled metal dπ orbitals donate back into empty alkene π*, lengthening C=C, bending H back, and lowering ν(C=C).",
        zh: "金属全满 dπ 轨道向空的烯烃 π* 反键轨道返馈电子，拉长 C=C 键、使氢原子外折并降低 ν(C=C)。",
      },
    },
    {
      from: "M(dπ)",
      to: "2π*(CO)",
      accent: "pi",
      title: { en: "Carbonyl backbonding", zh: "羰基 π 返馈成键" },
      body: {
        en: "More M → CO π backbonding tends to strengthen M–C and lower ν(CO) in a matched series. Electron-poor carbonyls can lie above free CO.",
        zh: "同类体系中，金属向 CO 的 π 返馈增强通常使 M–C 键增强、ν(CO) 降低。缺电子金属羰基的波数也可能高于游离 CO。",
      },
    },
    {
      from: "PR₃ (σ)",
      to: "M(dσ)",
      accent: "sigma",
      title: { en: "Steric & electronic tuning", zh: "膦/NHC 位阻与电子调控" },
      body: {
        en: "Compare net donation using the TEP and steric demand using cone angles. Both can change when you replace a ligand.",
        zh: "用 TEP 比较净给电子性，用锥角描述位阻。更换配体时，这两种性质都可能改变。",
      },
    },
  ];

  return (
    <section className="orbitals" id="orbitals">
      <div className="section-head light">
        <div>
          <p className="kicker">
            03 — {pickText(lang, { en: "ORBITAL INTERACTIONS & SPECTROSCOPY", zh: "轨道相互作用与光谱指纹" }, " / ")}
          </p>
          <h2>
            {primaryText(lang, {
              en: "Donation is only half the story",
              zh: "给电子只是故事的一半",
            })}
            {secondaryText(lang, {
              en: "Donation is only half the story",
              zh: "给电子只是故事的一半",
            }) && <small>给电子只是故事的一半</small>}
          </h2>
        </div>
        <p>
          {primaryText(lang, {
            en: "Follow synergic electron flow in both directions—and read the IR fingerprint live.",
            zh: "追踪双向协同电子流动，并实时观测红外 ν(CO) 光谱指纹响应。",
          })}
        </p>
      </div>

      {/* 4 Corrected Concept Cards (all arrows strictly Donor -> Acceptor!) */}
      <div className="orbital-grid">
        {conceptCards.map((card) => (
          <article key={card.title.en}>
            <div className={`orbital-sketch ${card.accent}`}>
              <span>{card.from}</span>
              <ArrowRight size={18} />
              <span>{card.to}</span>
            </div>
            <h3>
              {primaryText(lang, card.title)}
              {secondaryText(lang, card.title) && <small>{card.title.zh}</small>}
            </h3>
            <p><Duo lang={lang} text={card.body} /></p>
          </article>
        ))}
      </div>

      {/* Interactive Dewar-Chatt-Duncanson / Carbonyl Backbonding & IR Simulator */}
      <div className="sim-split">
        <div className="sim-panel">
          <div className="sim-head">
            <div>
              <span className="sim-kicker">
                {primaryText(lang, {
                  en: "LIVE SIMULATOR · ISOELECTRONIC d⁶ CARBONYL SERIES",
                  zh: "实时交互模拟器 · 等电子 d⁶ 六羰基序列",
                })}
              </span>
              <h3>
                {primaryText(lang, {
                  en: "M(dπ) → CO(2π*) Backbonding & FTIR ν(CO)",
                  zh: "金属 dπ → CO 2π* 返馈与红外 ν(CO) 偏移",
                })}
              </h3>
            </div>
            <div className="sim-nu-badge">
              <b>{nuCO}</b>
              <span>cm⁻¹</span>
            </div>
          </div>

          {/* Preset selector pills */}
          <div className="preset-row">
            {CARBONYL_SERIES.map((pt) => {
              const isNear = pt.id === nearestPreset.id;
              return (
                <button
                  type="button"
                  key={pt.id}
                  className={isNear ? "preset-btn active" : "preset-btn"}
                  onClick={() => setBackbonding(pt.backbondingLevel)}
                >
                  <strong>{pt.formula}</strong>
                  <small>{pt.nuCO} cm⁻¹</small>
                </button>
              );
            })}
          </div>

          {/* Interactive Orbital Lobe + Live FTIR Spectrum */}
          <div className="sim-visuals">
            <svg
              viewBox="0 0 360 208"
              className="orbital-lobe-svg"
              role="img"
              aria-label="Metal d-pi to CO pi-star orbital overlap diagram"
            >
              <rect width="360" height="208" rx="8" fill="#0d1e19" />

              {/* M(d_pi) cloverleaf 4 lobes (+ chartreuse top-right/bottom-left, - teal top-left/bottom-right) */}
              <g transform={`translate(${mX}, ${cy})`}>
                {/* Top-right (+) lobe pointing toward CO pi* */}
                <ellipse
                  cx={32}
                  cy={-30}
                  rx={32 + t * 12}
                  ry={15 + t * 4}
                  transform="rotate(-42 32 -30)"
                  fill="#d8fa7c"
                  fillOpacity={0.22 + t * 0.44}
                  stroke="#d8fa7c"
                  strokeWidth="1.4"
                />
                {/* Bottom-right (-) lobe */}
                <ellipse
                  cx={32}
                  cy={30}
                  rx={32 + t * 12}
                  ry={15 + t * 4}
                  transform="rotate(42 32 30)"
                  fill="#5eead4"
                  fillOpacity={0.2 + t * 0.38}
                  stroke="#5eead4"
                  strokeWidth="1.4"
                />
                {/* Top-left (-) lobe */}
                <ellipse
                  cx={-28}
                  cy={-26}
                  rx={26}
                  ry={13}
                  transform="rotate(42 -28 -26)"
                  fill="#5eead4"
                  fillOpacity="0.22"
                  stroke="#5eead4"
                  strokeWidth="1"
                />
                {/* Bottom-left (+) lobe */}
                <ellipse
                  cx={-28}
                  cy={26}
                  rx={26}
                  ry={13}
                  transform="rotate(-42 -28 26)"
                  fill="#d8fa7c"
                  fillOpacity="0.24"
                  stroke="#d8fa7c"
                  strokeWidth="1"
                />
              </g>

              {/* CO 2pi* antibonding lobes on C (larger) and O (smaller, opposite phase) */}
              <g transform={`translate(${cX}, ${cy})`}>
                <ellipse
                  cx={-10}
                  cy={-28}
                  rx={16 + t * 8}
                  ry={24 + t * 4}
                  transform="rotate(-14 -10 -28)"
                  fill="#d8fa7c"
                  fillOpacity={0.14 + t * 0.42}
                  stroke="#d8fa7c"
                  strokeDasharray={t < 0.15 ? "3 3" : undefined}
                  strokeWidth="1.4"
                />
                <ellipse
                  cx={-10}
                  cy={28}
                  rx={16 + t * 8}
                  ry={24 + t * 4}
                  transform="rotate(14 -10 28)"
                  fill="#5eead4"
                  fillOpacity={0.14 + t * 0.38}
                  stroke="#5eead4"
                  strokeDasharray={t < 0.15 ? "3 3" : undefined}
                  strokeWidth="1.4"
                />
              </g>
              <g transform={`translate(${oX}, ${cy})`}>
                <ellipse
                  cx={8}
                  cy={-24}
                  rx={12}
                  ry={18}
                  transform="rotate(14 8 -24)"
                  fill="#5eead4"
                  fillOpacity={0.14 + t * 0.28}
                  stroke="#5eead4"
                  strokeWidth="1.2"
                />
                <ellipse
                  cx={8}
                  cy={24}
                  rx={12}
                  ry={18}
                  transform="rotate(-14 8 24)"
                  fill="#d8fa7c"
                  fillOpacity={0.14 + t * 0.28}
                  stroke="#d8fa7c"
                  strokeWidth="1.2"
                />
              </g>

              {/* Curved backbonding electron-flow arrows M(d_pi) -> pi*(CO) */}
              {t > 0.08 && (
                <g opacity={Math.min(1, t * 1.2)}>
                  <path
                    d={`M ${mX + 26} ${cy - 46} Q ${(mX + cX) / 2} ${cy - 68} ${cX - 18} ${cy - 44}`}
                    fill="none"
                    stroke="#d8fa7c"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />
                  <polygon
                    points={`${cX - 18},${cy - 44} ${cX - 27},${cy - 50} ${cX - 24},${cy - 41}`}
                    fill="#d8fa7c"
                  />
                  <text
                    x={(mX + cX) / 2}
                    y={cy - 64}
                    textAnchor="middle"
                    fill="#d8fa7c"
                    fontSize="9.5"
                    fontFamily="var(--mono)"
                  >
                    dπ → 2π*
                  </text>
                </g>
              )}

              {/* Bonds: M-C strengthens (thicker, brighter), C-O weakens */}
              {backbonding >= 4 && (
                <line
                  x1={mX}
                  y1={cy}
                  x2={cX}
                  y2={cy}
                  stroke="#d8fa7c"
                  strokeWidth={2 + t * 4}
                  strokeOpacity={0.55 + t * 0.45}
                />
              )}
              {/* C-O bond (3 lines fading to 2 lines as backbonding increases!) */}
              <line x1={cX} y1={cy} x2={oX} y2={cy} stroke="#e2ece8" strokeWidth="2.8" />
              <line
                x1={cX}
                y1={cy - 5.5}
                x2={oX}
                y2={cy - 5.5}
                stroke="#e2ece8"
                strokeWidth="2.2"
              />
              <line
                x1={cX}
                y1={cy + 5.5}
                x2={oX}
                y2={cy + 5.5}
                stroke="#e2ece8"
                strokeWidth="2.2"
                strokeOpacity={Math.max(0.15, 1 - t * 0.9)}
                strokeDasharray={t > 0.65 ? "4 3" : undefined}
              />

              {/* Atom circles */}
              <circle
                cx={mX}
                cy={cy}
                r="20"
                fill={backbonding < 4 ? "#273f38" : "#8fb3c4"}
                opacity={backbonding < 4 ? 0.35 : 1}
              />
              <text
                x={mX}
                y={cy + 1}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#10231e"
                fontWeight="800"
                fontSize="13"
                fontFamily="var(--mono)"
              >
                M
              </text>
              <circle cx={cX} cy={cy} r="15" fill="#3a4c47" stroke="#8aa39a" strokeWidth="1.2" />
              <text
                x={cX}
                y={cy + 1}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#eaf6f0"
                fontWeight="700"
                fontSize="12"
                fontFamily="var(--mono)"
              >
                C
              </text>
              <circle cx={oX} cy={cy} r="16" fill="#e2584c" />
              <text
                x={oX}
                y={cy + 1}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#10231e"
                fontWeight="700"
                fontSize="12"
                fontFamily="var(--mono)"
              >
                O
              </text>

              {/* Sigma arrow underneath */}
              {backbonding >= 4 && (
                <text
                  x={(mX + cX) / 2}
                  y={cy + 66}
                  textAnchor="middle"
                  fill="#9fe0d0"
                  fontSize="9.5"
                  fontFamily="var(--mono)"
                >
                  ← 5σ donation (CO → M)
                </text>
              )}
            </svg>

            {/* Live FTIR Spectrum */}
            <svg
              viewBox="0 0 330 144"
              className="ir-spectrum-svg"
              role="img"
              aria-label="Simulated FTIR carbonyl stretch spectrum"
            >
              <rect width="330" height="144" rx="8" fill="#0d1e19" />
              <text x="16" y="16" fill="#89a89e" fontSize="9.5" fontFamily="var(--mono)">
                FTIR TRANSMITTANCE (%T) · ν(CO)
              </text>
              {/* Baseline & axes */}
              <line x1="28" y1="24" x2="312" y2="24" stroke="#2c4940" strokeWidth="1" />
              <line x1="28" y1="120" x2="312" y2="120" stroke="#3c5f54" strokeWidth="1.2" />
              {/* Reference Free CO dashed marker */}
              <line
                x1={freeCoX}
                y1="20"
                x2={freeCoX}
                y2="120"
                stroke="#648278"
                strokeDasharray="3 3"
              />
              <text
                x={freeCoX + 4}
                y="34"
                fill="#809e94"
                fontSize="8.5"
                fontFamily="var(--mono)"
              >
                Free CO 2143
              </text>
              {/* Spectrum trace */}
              <path
                d={irPts.join(" ")}
                fill="none"
                stroke="#d8fa7c"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {/* Active peak callout */}
              <circle cx={peakX} cy={108} r="4" fill="#d8fa7c" />
              <text
                x={Math.min(282, Math.max(58, peakX))}
                y={117}
                textAnchor="middle"
                fill="#d8fa7c"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="var(--mono)"
              >
                {nuCO} cm⁻¹
              </text>
              {/* Wavenumber ticks */}
              {[2200, 2100, 2000, 1900, 1800, 1700].map((w) => (
                <text
                  key={w}
                  x={wToX(w)}
                  y="135"
                  textAnchor="middle"
                  fill="#7f9c92"
                  fontSize="8.5"
                  fontFamily="var(--mono)"
                >
                  {w}
                </text>
              ))}
            </svg>
          </div>

          <div className="sim-slider-row">
            <label htmlFor="backbonding-slider">
              {primaryText(lang, {
                en: "Metal Electron Richness / π-Backbonding",
                zh: "金属富电子程度 / π 返馈强度",
              })}
              <span>{backbonding}%</span>
            </label>
            <input
              id="backbonding-slider"
              type="range"
              min={0}
              max={100}
              value={backbonding}
              onChange={(e) => setBackbonding(Number(e.target.value))}
              className="rxn-slider"
            />
          </div>

          <div className="sim-metrics">
            <div>
              <span>{primaryText(lang, { en: "C–O Bond Order", zh: "C–O 键级" })}</span>
              <strong>{bondOrder}</strong>
            </div>
            <div>
              <span>{primaryText(lang, { en: "r(C–O) Length", zh: "C–O 键长" })}</span>
              <strong>{coLength} Å</strong>
            </div>
            <div>
              <span>{primaryText(lang, { en: "r(M–C) Length", zh: "M–C 键长" })}</span>
              <strong>{mcLength}</strong>
            </div>
            <div>
              <span>{primaryText(lang, { en: "Closest Complex", zh: "对应配合物" })}</span>
              <strong className="accent-val">{nearestPreset.formula}</strong>
            </div>
          </div>
          <p className="sim-note">{primaryText(lang, nearestPreset.note)}</p>
          <p className="sim-note">{primaryText(lang, {
            en: "Teaching model. Presets use representative CO bands. The slider, line shape, bond orders and distances are schematic. Compare the C–O trend, not absolute M–C distances across elements.",
            zh: "教学模型。预设峰位取代表值，滑块刻度、谱线形状、键级与键长均为示意。请比较 C–O 的趋势，避免从不同金属的 M–C 绝对距离推断键强。"
          })}</p>
          <LabLink className="case-link" to="ai/carbonyl">AI · {lang==="zh"?"模型是否提前看到了能隙？":"Did the model see the answer?"} ↗</LabLink>
          <LabLink className="related-lesson" to="experiment/isotope">{lang==="zh"?"只改变同位素质量再看峰位":"Test a mass change at fixed bond strength"} <ArrowRight size={14} /></LabLink>
        </div>

        {/* Tolman Electronic Parameter vs Cone Angle Interactive Scatter Map */}
        <div className="sim-panel">
          <div className="sim-head">
            <div>
              <span className="sim-kicker">
                {primaryText(lang, {
                  en: "LIGAND DESIGN · TOLMAN MAP",
                  zh: "配体理性设计 · TOLMAN 电子/位阻图谱",
                })}
              </span>
              <h3>
                {primaryText(lang, {
                  en: "TEP ν(CO) vs. Steric Cone Angle θ",
                  zh: "电子参数 TEP 与空间锥角 θ 关系图",
                })}
              </h3>
            </div>
          </div>

          <svg
            viewBox="0 0 340 245"
            className="tolman-svg"
            role="group"
            aria-label="Tolman Electronic Parameter vs Cone Angle chart"
          >
            <rect width="340" height="245" rx="8" fill="#0d1e19" />
            {/* Axes */}
            <line x1="48" y1="22" x2="48" y2="202" stroke="#3c5e53" strokeWidth="1.2" />
            <line x1="48" y1="202" x2="318" y2="202" stroke="#3c5e53" strokeWidth="1.2" />
            {/* Subtle guide lines */}
            {[2055, 2075, 2095, 2115].map((tepVal) => {
              const y = 202 - ((tepVal - 2045) / 72) * 174;
              return (
                <g key={tepVal}>
                  <line
                    x1="48"
                    y1={y}
                    x2="318"
                    y2={y}
                    stroke="#1e3830"
                    strokeDasharray="3 4"
                  />
                  <text
                    x="42"
                    y={y + 3}
                    textAnchor="end"
                    fill="#7c9a90"
                    fontSize="8.5"
                    fontFamily="var(--mono)"
                  >
                    {tepVal}
                  </text>
                </g>
              );
            })}
            {[100, 125, 150, 175, 195].map((deg) => {
              const x = 48 + ((deg - 96) / 104) * 262;
              return (
                <text
                  key={deg}
                  x={x}
                  y="218"
                  textAnchor="middle"
                  fill="#7c9a90"
                  fontSize="8.5"
                  fontFamily="var(--mono)"
                >
                  {deg}°
                </text>
              );
            })}

            <text x="184" y="236" textAnchor="middle" fill="#9cb8ae" fontSize="9.5" fontFamily="var(--mono)">
              {primaryText(lang, { en: "Tolman Cone Angle θ (bulkier →)", zh: "Tolman 锥角 θ（向右位阻更大 →）" })}
            </text>
            <text
              x="14"
              y="112"
              transform="rotate(-90 14 112)"
              textAnchor="middle"
              fill="#9cb8ae"
              fontSize="9.5"
              fontFamily="var(--mono)"
            >
              TEP cm⁻¹ (↓ stronger net donor)
            </text>

            {/* Interactive Ligand Points */}
            {TOLMAN_LIGANDS.map((lig) => {
              const x = 48 + ((lig.coneAngle - 96) / 104) * 262;
              const y = 202 - ((lig.tep - 2045) / 72) * 174;
              const isSelected = lig.id === selectedTolman.id;
              const fill =
                lig.kind === "nhc"
                  ? "#d8fa7c"
                  : lig.kind === "pi-acceptor"
                    ? "#ef786f"
                    : "#9fe0d0";
              const labelPlacement: Record<
                string,
                { dx: number; dy: number; anchor: "start" | "middle" | "end" }
              > = {
                pf3: { dx: 11, dy: 4, anchor: "start" },
                "p-oph-3": { dx: 11, dy: 4, anchor: "start" },
                pme3: { dx: 11, dy: 4, anchor: "start" },
                pph3: { dx: 11, dy: 4, anchor: "start" },
                pcy3: { dx: -8, dy: -11, anchor: "end" },
                ptbu3: { dx: 0, dy: -12, anchor: "middle" },
                imes: { dx: 10, dy: 6, anchor: "start" },
              };
              const lp = labelPlacement[lig.id] ?? { dx: 10, dy: 4, anchor: "start" };
              return (
                <g
                  key={lig.id}
                  transform={`translate(${x}, ${y})`}
                  role="button"
                  aria-pressed={isSelected}
                  aria-label={lig.formula}
                  tabIndex={0}
                  onKeyDown={e => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedTolmanId(lig.id);
                    }
                  }}
                  onClick={() => setSelectedTolmanId(lig.id)}
                  style={{ cursor: "pointer" }}
                >
                  {isSelected && (
                    <circle r="13" fill={fill} fillOpacity="0.22" stroke={fill} strokeWidth="1.2" />
                  )}
                  <circle
                    r={isSelected ? "6.5" : "5"}
                    fill={fill}
                    stroke="#10231e"
                    strokeWidth="1.5"
                  />
                  <text
                    x={lp.dx}
                    y={lp.dy}
                    textAnchor={lp.anchor}
                    fill={isSelected ? "#ffffff" : "#b8cfc7"}
                    fontSize={isSelected ? "10.5" : "9.5"}
                    fontWeight={isSelected ? "700" : "500"}
                    fontFamily="var(--mono)"
                  >
                    {lig.formula}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="tolman-card">
            <div className="tolman-card-top">
              <strong>
                {selectedTolman.formula} — {primaryText(lang, selectedTolman.name)}
              </strong>
              <div>
                <span>θ = {selectedTolman.coneAngle}°</span>
                <span>TEP = {selectedTolman.tep} cm⁻¹</span>
              </div>
            </div>
            <p>{primaryText(lang, selectedTolman.note)}</p>
            <p>{lang==="zh"?"膦配体按 Ni(CO)₃L 探针比较净给电子性。NHC 的等效角和电子参数仅作近似比较。" :
              "Phosphines use the Ni(CO)₃L probe for net donation. NHC equivalent angles and electronic parameters are approximate comparisons."}</p>
            <LabLink className="case-link" to="ai/phosphine">AI · {lang==="zh"?"怎样标准化锥角与 TEP？":"Scale cone angles and TEP"} ↗</LabLink>
            <LabLink className="related-lesson" to="lesson/phosphine">{lang==="zh"?"区分电子与空间效应":"Separate steric and electronic effects"} <ArrowRight size={14} /></LabLink>
          </div>
        </div>
      </div>

      {/* Experimental Fingerprints Strip */}
      <div className="precision">
        <b>
          {pickText(lang, { en: "Experimental fingerprints", zh: "实验指纹规律" }, " / ")}
        </b>
        <span>{primaryText(lang, { en: "π-backbonding ↑", zh: "π 返馈增强 ↑" })}</span>
        <ArrowRight size={14} />
        <span>{primaryText(lang, { en: "C–O bond order ↓", zh: "C–O 键级降低 ↓" })}</span>
        <ArrowRight size={14} />
        <span>{primaryText(lang, { en: "r(C–O) length ↑", zh: "C–O 键长伸长 ↑" })}</span>
        <ArrowRight size={14} />
        <span>ν(CO) ↓</span>
      </div>
    </section>
  );
}
