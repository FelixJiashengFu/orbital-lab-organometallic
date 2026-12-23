"use client";

import {
  ArrowRight,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Duo, RelatedLesson } from "./StudyLinks";
import { CycleDiagram } from "./CycleDiagram";
import { rememberSelection, useLabRoute } from "./LabLink";
import { profileAt } from "../lib/energy";
import { CATALYTIC_CYCLES } from "../data/cycles";
import { REACTIONS, type ReactionDef } from "../data/reactions";
import type { Lang } from "../lib/i18n";
import { pickText, primaryText, secondaryText } from "../lib/i18n";

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Continuous SVG molecular animation driven by progress p in [0, 1]
 */
function MechanismCanvas({
  reaction,
  p,
}: {
  reaction: ReactionDef;
  p: number;
}) {
  const distance = reaction.well ? Math.min(Math.abs(p - 0.25), Math.abs(p - 0.75)) : Math.abs(p - 0.5);
  const tsGlow = Math.exp(-Math.pow(distance / (reaction.well ? 0.09 : 0.19), 2));

  // Helpers for atom circles & bonds
  const renderBond = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    opts?: {
      color?: string;
      opacity?: number;
      dashed?: boolean;
      width?: number;
      double?: boolean;
    },
  ) => {
    const color = opts?.color ?? "#84a49a";
    const opacity = opts?.opacity ?? 1;
    const width = opts?.width ?? 3.2;
    if (opacity <= 0.02) return null;
    if (opts?.double) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 1;
      const nx = (-dy / len) * 3.8;
      const ny = (dx / len) * 3.8;
      return (
        <g opacity={opacity}>
          <line
            x1={x1 + nx}
            y1={y1 + ny}
            x2={x2 + nx}
            y2={y2 + ny}
            stroke={color}
            strokeWidth={width * 0.78}
            strokeDasharray={opts.dashed ? "5 4" : undefined}
            strokeLinecap="round"
          />
          <line
            x1={x1 - nx}
            y1={y1 - ny}
            x2={x2 - nx}
            y2={y2 - ny}
            stroke={color}
            strokeWidth={width * 0.78}
            strokeDasharray={opts.dashed ? "5 4" : undefined}
            strokeLinecap="round"
          />
        </g>
      );
    }
    return (
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={width}
        strokeOpacity={opacity}
        strokeDasharray={opts?.dashed ? "6 5" : undefined}
        strokeLinecap="round"
      />
    );
  };

  const renderAtom = (
    x: number,
    y: number,
    r: number,
    fill: string,
    label: string,
    textColor = "#10231e",
    fontSize = 13,
  ) => (
    <g transform={`translate(${x}, ${y})`}>
      <circle
        r={r}
        fill={fill}
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.5"
      />
      <text
        y={1}
        textAnchor="middle"
        dominantBaseline="central"
        fill={textColor}
        fontSize={fontSize}
        fontWeight="700"
        fontFamily="var(--mono), monospace"
      >
        {label}
      </text>
    </g>
  );

  let scene: React.ReactNode = null;

  switch (reaction.id) {
    case "substitution": {
      // Cr(CO)6 + PPh3 -> [Cr(CO)5] + CO + PPh3 -> Cr(CO)5(PPh3) + CO
      const mx = 230;
      const my = 140;
      const leaveT = smoothstep(0.05, 0.55, p);
      const enterT = smoothstep(0.42, 0.95, p);
      const coX = lerp(mx + 86, 408, leaveT);
      const coY = lerp(my, 72, leaveT);
      const pphX = lerp(410, mx + 92, enterT);
      const pphY = lerp(212, my, enterT);
      const oldBondOp = clamp01(1 - leaveT * 1.4);
      const newBondOp = clamp01((enterT - 0.2) * 1.4);
      scene = (
        <g>
          {/* Spectator CO ligands */}
          {renderBond(mx, my, mx - 86, my)}
          {renderBond(mx, my, mx, my - 78)}
          {renderBond(mx, my, mx, my + 78)}
          {renderBond(mx, my, mx - 52, my - 48, { opacity: 0.65 })}
          {renderBond(mx, my, mx - 52, my + 48, { opacity: 0.65 })}
          {/* Leaving CO bond */}
          {renderBond(mx, my, coX, coY, {
            color: "#ef786f",
            opacity: Math.max(oldBondOp, leaveT < 0.7 ? 0.35 : 0),
            dashed: leaveT > 0.15,
          })}
          {/* Entering PPh3 bond */}
          {renderBond(mx, my, pphX, pphY, {
            color: "#d8fa7c",
            opacity: Math.max(newBondOp, enterT > 0.15 ? 0.35 : 0),
            dashed: enterT < 0.82,
          })}
          {/* Vacant site ring near TS */}
          {tsGlow > 0.2 && (
            <circle
              cx={mx + 76}
              cy={my}
              r={16}
              fill="none"
              stroke="#d8fa7c"
              strokeDasharray="4 4"
              strokeWidth="1.6"
              opacity={tsGlow * 0.9}
            />
          )}
          {renderAtom(mx - 86, my, 19, "#334c45", "CO", "#d9f1e8", 11)}
          {renderAtom(mx, my - 78, 19, "#334c45", "CO", "#d9f1e8", 11)}
          {renderAtom(mx, my + 78, 19, "#334c45", "CO", "#d9f1e8", 11)}
          {renderAtom(mx - 56, my - 52, 16, "#273d37", "CO", "#9cb9af", 10)}
          {renderAtom(mx - 56, my + 52, 16, "#273d37", "CO", "#9cb9af", 10)}
          {renderAtom(coX, coY, 20, "#e26d5c", "CO", "#10231e", 11)}
          {renderAtom(pphX, pphY, 23, "#f59e0b", "PPh₃", "#10231e", 10)}
          {renderAtom(mx, my, 27, "#8fb3c4", "Cr", "#10231e", 15)}
        </g>
      );
      break;
    }

    case "oxidative-addition": {
      // trans-IrCl(CO)L2 + H2 -> IrH2Cl(CO)L2
      // The square plane is drawn in perspective: the two PPh3 sit front/back and stay
      // trans throughout. H2 approaches from above, parallel to the P–Ir–P axis; Cl and
      // CO fold down so each new H ends up trans to Cl or CO (cis-dihydride).
      const mx = 230;
      const my = 158;
      const approach = smoothstep(0.0, 0.55, p);
      const cleave = smoothstep(0.35, 0.92, p);
      const fold = smoothstep(0.25, 0.95, p);

      // Cl (right) and CO (left) fold downward, away from incoming H2
      const clX = lerp(mx + 92, mx + 72, fold);
      const clY = lerp(my + 6, my + 70, fold);
      const coX = lerp(mx - 92, mx - 94, fold);
      const coY = lerp(my - 6, my + 36, fold);
      // PPh3: front (lower-left, large) and back (upper-right, faded) — trans pair
      const lfX = mx - 18;
      const lfY = my + 58;
      const lbX = mx + 30;
      const lbY = my - 40;

      // H2 centre comes down; the H atoms separate along the P–P direction
      const hcX = mx;
      const hcY = lerp(30, my - 74, approach);
      const spread = lerp(14, 40, cleave);
      const h1x = hcX - spread * 0.62; // toward the front PPh3 side (left) → trans to Cl
      const h1y = hcY + spread * 0.32;
      const h2x = hcX + spread * 0.62; // toward the back PPh3 side (right) → trans to CO
      const h2y = hcY - spread * 0.32;
      const planeOpacity = 0.55 * (1 - fold);

      scene = (
        <g>
          {/* Square coordination plane (fades as the octahedron forms) */}
          {planeOpacity > 0.03 && (
            <polygon
              points={`${mx + 92},${my + 6} ${lbX},${lbY} ${mx - 92},${my - 6} ${lfX},${lfY}`}
              fill="rgba(140, 218, 199, 0.07)"
              stroke="rgba(140, 218, 199, 0.5)"
              strokeDasharray="3 5"
              opacity={planeOpacity}
            />
          )}
          {/* Back PPh3 is behind the metal */}
          {renderBond(mx, my, lbX, lbY, { opacity: 0.55 })}
          {renderAtom(lbX, lbY, 16, "#b9802a", "L", "#10231e", 11)}

          {renderBond(mx, my, clX, clY)}
          {renderBond(mx, my, coX, coY)}
          {renderBond(mx, my, lfX, lfY)}

          {/* Breaking H–H bond */}
          {renderBond(h1x, h1y, h2x, h2y, {
            color: "#9fe0d0",
            opacity: clamp01(1 - cleave * 1.15),
            dashed: cleave > 0.2,
            width: 3.4,
          })}
          {/* Forming Ir–H bonds */}
          {renderBond(mx, my, h1x, h1y, {
            color: "#d8fa7c",
            opacity: smoothstep(0.2, 0.75, p),
            dashed: p < 0.72,
          })}
          {renderBond(mx, my, h2x, h2y, {
            color: "#d8fa7c",
            opacity: smoothstep(0.2, 0.75, p),
            dashed: p < 0.72,
          })}
          {/* 3-centre σ-complex halo */}
          {tsGlow > 0.25 && (
            <ellipse
              cx={mx}
              cy={my - 44}
              rx={52}
              ry={36}
              fill="rgba(216, 250, 124, 0.08)"
              stroke="#d8fa7c"
              strokeDasharray="4 4"
              opacity={tsGlow}
            />
          )}

          {renderAtom(clX, clY, 20, "#4ade80", "Cl", "#10231e", 11)}
          {renderAtom(coX, coY, 20, "#e26d5c", "CO", "#10231e", 11)}
          {renderAtom(h1x, h1y, 16, "#d8fa7c", "H", "#10231e", 12)}
          {renderAtom(h2x, h2y, 16, "#d8fa7c", "H", "#10231e", 12)}
          {renderAtom(mx, my, 27, "#8cdac7", "Ir", "#10231e", 15)}
          {renderAtom(lfX, lfY, 21, "#f59e0b", "L", "#10231e", 12)}
          {p > 0.9 && (
            <text
              x={16}
              y={24}
              textAnchor="start"
              fill="#9fe0d0"
              fontSize="11"
              fontFamily="var(--mono), monospace"
              opacity={smoothstep(0.9, 1, p)}
            >
              H trans to Cl · H trans to CO · L trans to L
            </text>
          )}
        </g>
      );
      break;
    }

    case "reductive-elimination": {
      // cis-Pd(Me)(Ar)L2 -> PdL2 + Me-Ar
      const mx = 230;
      const my = 160;
      const couple = smoothstep(0.15, 0.72, p);
      const depart = smoothstep(0.45, 1.0, p);
      const relax = smoothstep(0.35, 0.95, p);

      const gY = lerp(my - 68, 42, depart);
      const gSpread = lerp(58, 22, couple);
      const g1x = mx - gSpread;
      const g2x = mx + gSpread;
      const lAngleY = lerp(my + 58, my + 12, relax);
      const lAngleX = lerp(66, 98, relax);

      scene = (
        <g>
          {renderBond(mx, my, mx - lAngleX, lAngleY)}
          {renderBond(mx, my, mx + lAngleX, lAngleY)}
          {/* Breaking Pd-C bonds */}
          {renderBond(mx, my, g1x, gY, {
            color: "#ef786f",
            opacity: clamp01(1 - depart * 1.25),
            dashed: p > 0.25,
          })}
          {renderBond(mx, my, g2x, gY, {
            color: "#ef786f",
            opacity: clamp01(1 - depart * 1.25),
            dashed: p > 0.25,
          })}
          {/* Forming C-C bond */}
          {renderBond(g1x, gY, g2x, gY, {
            color: "#d8fa7c",
            opacity: smoothstep(0.25, 0.72, p),
            dashed: p < 0.68,
            width: 4,
          })}

          {renderAtom(mx - lAngleX, lAngleY, 21, "#f59e0b", "PPh₃", "#10231e", 9.5)}
          {renderAtom(mx + lAngleX, lAngleY, 21, "#f59e0b", "PPh₃", "#10231e", 9.5)}
          {renderAtom(g1x, gY, 21, "#d8fa7c", "CH₃", "#10231e", 10)}
          {renderAtom(g2x, gY, 21, "#9fe0d0", "Ar", "#10231e", 11)}
          {renderAtom(mx, my, 27, "#9eb4cf", "Pd", "#10231e", 15)}
        </g>
      );
      break;
    }

    case "migratory-insertion": {
      // CH3-Mn(CO)5 -> CH3C(O)-Mn(CO)4 (vacant site)
      const mx = 220;
      const my = 152;
      const mig = smoothstep(0.1, 0.92, p);
      // CO stays at right side (mx+82, my), CH3 starts at top (mx, my-80) and swings onto CO carbon!
      const coX = mx + 84;
      const coY = my;
      const angle = lerp(-Math.PI / 2, -0.42, mig);
      const dist = lerp(80, 128, mig);
      const ch3X = mx + Math.cos(angle) * dist;
      const ch3Y = my + Math.sin(angle) * dist;

      scene = (
        <g>
          {/* Spectator COs */}
          {renderBond(mx, my, mx - 86, my)}
          {renderBond(mx, my, mx, my + 78)}
          {renderBond(mx, my, mx - 54, my - 52, { opacity: 0.65 })}
          {renderBond(mx, my, mx - 54, my + 52, { opacity: 0.65 })}

          {/* Mn-C(O) bond stays intact */}
          {renderBond(mx, my, coX, coY, { color: "#9fe0d0", width: 3.6 })}
          {/* Mn-CH3 bond weakens as CH3 migrates */}
          {renderBond(mx, my, ch3X, ch3Y, {
            color: "#ef786f",
            opacity: clamp01(1 - mig * 1.15),
            dashed: mig > 0.2,
          })}
          {/* New C-C acyl bond forms between CO and CH3 */}
          {renderBond(coX, coY, ch3X, ch3Y, {
            color: "#d8fa7c",
            opacity: smoothstep(0.22, 0.78, mig),
            dashed: mig < 0.72,
            width: 3.8,
          })}
          {/* Vacant site box left behind where CH3 used to sit */}
          {mig > 0.45 && (
            <g opacity={smoothstep(0.45, 0.85, mig)}>
              <rect
                x={mx - 14}
                y={my - 94}
                width={28}
                height={28}
                rx={6}
                fill="rgba(216, 250, 124, 0.08)"
                stroke="#d8fa7c"
                strokeDasharray="4 3"
                strokeWidth="1.6"
              />
              <text
                x={mx}
                y={my - 79}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#d8fa7c"
                fontSize="12"
                fontFamily="var(--mono), monospace"
              >
                □
              </text>
            </g>
          )}

          {renderAtom(mx - 86, my, 18, "#334c45", "CO", "#d9f1e8", 10.5)}
          {renderAtom(mx, my + 78, 18, "#334c45", "CO", "#d9f1e8", 10.5)}
          {renderAtom(mx - 54, my - 52, 15, "#273d37", "CO", "#9cb9af", 9.5)}
          {renderAtom(mx - 54, my + 52, 15, "#273d37", "CO", "#9cb9af", 9.5)}
          {renderAtom(coX, coY, 21, "#e26d5c", "C=O", "#10231e", 10)}
          {renderAtom(ch3X, ch3Y, 21, "#d8fa7c", "CH₃", "#10231e", 10)}
          {renderAtom(mx, my, 27, "#b6a7e8", "Mn", "#10231e", 15)}
        </g>
      );
      break;
    }

    case "beta-hydride": {
      // M-CH2-CH3 -> syn 4-center agostic -> M(H)(eta2-CH2=CH2)
      const mx = 175;
      const my = 152;
      const elim = smoothstep(0.08, 0.92, p);
      const caX = lerp(mx + 88, mx + 104, elim);
      const caY = lerp(my + 26, my + 32, elim);
      const cbX = lerp(mx + 150, mx + 104, elim);
      const cbY = lerp(my - 36, my - 36, elim);
      // Beta-H transfers from C_beta onto Metal top-left/top
      const hX = lerp(mx + 96, mx + 6, elim);
      const hY = lerp(my - 74, my - 82, elim);

      scene = (
        <g>
          {/* Spectator ligands */}
          {renderBond(mx, my, mx - 78, my - 38)}
          {renderBond(mx, my, mx - 78, my + 48)}

          {/* M-C_alpha & forming M-C_beta pi coordination */}
          {renderBond(mx, my, caX, caY, {
            color: "#9fe0d0",
            dashed: elim > 0.6,
          })}
          {renderBond(mx, my, cbX, cbY, {
            color: "#9fe0d0",
            opacity: smoothstep(0.35, 0.85, elim) * 0.85,
            dashed: true,
          })}

          {/* C_alpha - C_beta turning from single into double bond */}
          {renderBond(caX, caY, cbX, cbY, {
            color: "#d8fa7c",
            double: elim > 0.52,
            width: 3.4,
          })}

          {/* Breaking C_beta - H */}
          {renderBond(cbX, cbY, hX, hY, {
            color: "#ef786f",
            opacity: clamp01(1 - elim * 1.15),
            dashed: elim > 0.2,
          })}

          {/* Forming M - H */}
          {renderBond(mx, my, hX, hY, {
            color: "#d8fa7c",
            opacity: smoothstep(0.2, 0.78, elim),
            dashed: elim < 0.7,
            width: 3.6,
          })}

          {renderAtom(mx - 78, my - 38, 18, "#334c45", "L", "#d9f1e8", 11)}
          {renderAtom(mx - 78, my + 48, 18, "#334c45", "L", "#d9f1e8", 11)}
          {renderAtom(caX, caY, 20, "#648379", "CH₂", "#eaf6f0", 9.5)}
          {renderAtom(cbX, cbY, 20, "#648379", "CH₂", "#eaf6f0", 9.5)}
          {renderAtom(hX, hY, 17, "#d8fa7c", "Hβ", "#10231e", 11)}
          {renderAtom(mx, my, 27, "#e89cb5", "M", "#10231e", 15)}
        </g>
      );
      break;
    }

    case "sigma-metathesis":
    case "transmetalation": {
      // The four corners are M–X and Y–Z in the starting material.
      // M–Z and X–Y remain in the products. Keep both atom identities visible.
      const pd = reaction.id === "transmetalation";
      const join = smoothstep(0.04, 0.46, p);
      const leave = smoothstep(0.54, 0.96, p);
      const swap = smoothstep(0.2, 0.8, p);
      const x = 139, y = 86;
      const x2 = 247 + 92 * leave;
      const y2 = 207 - 29 * join;
      const travel = 115 * (1 - join);
      const oldBond = { color: "#ef8874", opacity: 1 - swap, dashed: swap > 0.05 };
      const newBond = { color: "#d8fa7c", opacity: swap, dashed: swap < 0.95 };
      scene = <g>
        {renderBond(x, y, x2, y, oldBond)}
        {renderBond(x + travel, y2, x2 + travel, y2, oldBond)}
        {renderBond(x, y, x + travel, y2, newBond)}
        {renderBond(x2, y, x2 + travel, y2, newBond)}
        {renderAtom(x, y, 36, pd ? "#a6bad8" : "#76d3c6", pd ? "L₂PdAr" : "Cp₂Zr⁺", "#10231e", 13)}
        {renderAtom(x2, y, 23, "#ee9b76", pd ? "OH" : "R")}
        {renderAtom(x + travel, y2, 22, "#d8fa7c", pd ? "Ar′" : "Hᵃ")}
        {renderAtom(x2 + travel, y2, pd ? 32 : 21, "#f3d28a", pd ? "B(OH)₂" : "Hᵇ")}
        <text x={230} y={255} textAnchor="middle" fontSize="12" fill="#d1e5dd">
          {pd ? "Pd–OH  +  B–Ar′   →   Pd–Ar′  +  B–OH" : "Zr–R  +  Hᵃ–Hᵇ   →   Zr–Hᵃ  +  R–Hᵇ"}
        </text>
      </g>;
      break;
    }
    case "alkene-insertion": {
      const t = smoothstep(0.08, 0.92, p);
      const metal: [number, number] = [130, 105];
      const hx = lerp(260, 355, t), hy = lerp(79, 144, t);
      const ax = lerp(150, 226, t), ay = lerp(201, 146, t);
      const bx = lerp(229, 295, t), by = lerp(201, 106, t);
      scene = <g>
        {renderBond(...metal, hx, hy, { color: "#ef8874", opacity: 1-t, dashed: t > 0.1 })}
        {renderBond(...metal, (ax+bx)/2, (ay+by)/2, { opacity: 1-t, dashed: true })}
        {renderBond(...metal, ax, ay, { color: "#d8fa7c", opacity: t, dashed: t < 0.85 })}
        {renderBond(ax, ay, bx, by, { double: true, opacity: 1-t })}
        {renderBond(ax, ay, bx, by, { opacity: t })}
        {renderBond(hx, hy, bx, by, { color: "#d8fa7c", opacity: t, dashed: t < 0.85 })}
        {renderAtom(...metal, 37, "#76c6e2", "(CO)₃Co", "#10231e", 12)}
        {renderAtom(hx, hy, 18, "#d8fa7c", "H")}
        {renderAtom(ax, ay, 23, "#e2ede8", "CH₂")}
        {renderAtom(bx, by, 23, "#e2ede8", "CH₂")}
      </g>;
      break;
    }
    case "hapticity": {
      // (eta5-Cp)Rh(CO)2 + L -> (eta3-Cp)Rh(CO)2L -> (eta5-Cp)Rh(CO)L + CO
      const mx = 230;
      const my = 162;
      const slip = Math.sin(Math.PI * p); // peaks at 1.0 at p=0.5 (eta3), 0 at p=0 and p=1 (eta5)
      const enterL = smoothstep(0.1, 0.6, p);
      const leaveCO = smoothstep(0.45, 0.95, p);

      const cpShiftX = -slip * 34;
      const cpTilt = -slip * 18;
      const lX = lerp(395, mx + 82, enterL);
      const lY = lerp(225, my + 56, enterL);
      const co2X = lerp(mx - 82, 72, leaveCO);
      const co2Y = lerp(my + 56, 232, leaveCO);

      scene = (
        <g>
          {/* Cp ring at top, tilting/slipping laterally at TS */}
          <g transform={`translate(${mx + cpShiftX}, ${my - 82}) rotate(${cpTilt})`}>
            {/* 5 coordination rays: rightmost 2 fade during eta3 slip! */}
            <line x1={-40} y1={8} x2={-cpShiftX} y2={82} stroke="#9fe0d0" strokeWidth="2" opacity={0.7} />
            <line x1={-20} y1={14} x2={-cpShiftX} y2={82} stroke="#9fe0d0" strokeWidth="2" opacity={0.7} />
            <line x1={0} y1={16} x2={-cpShiftX} y2={82} stroke="#9fe0d0" strokeWidth="2" opacity={0.7} />
            <line x1={22} y1={14} x2={-cpShiftX} y2={82} stroke="#ef786f" strokeWidth="2" strokeDasharray={slip > 0.3 ? "4 4" : undefined} opacity={clamp01(1 - slip * 0.88)} />
            <line x1={40} y1={8} x2={-cpShiftX} y2={82} stroke="#ef786f" strokeWidth="2" strokeDasharray={slip > 0.3 ? "4 4" : undefined} opacity={clamp01(1 - slip * 0.88)} />

            <polygon
              points="-46,0 -24,-16 24,-16 46,0 0,18"
              fill={slip > 0.45 ? "rgba(216,250,124,0.18)" : "rgba(159,224,208,0.2)"}
              stroke={slip > 0.45 ? "#d8fa7c" : "#9fe0d0"}
              strokeWidth="2.4"
            />
            <text
              y={1}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#eaf6f0"
              fontSize="12"
              fontWeight="700"
              fontFamily="var(--mono), monospace"
            >
              {slip > 0.45 ? "η³-Cp (4e)" : "η⁵-Cp (6e)"}
            </text>
          </g>

          {/* Staying CO */}
          {renderBond(mx, my, mx, my + 78)}
          {/* Leaving CO */}
          {renderBond(mx, my, co2X, co2Y, {
            color: "#ef786f",
            opacity: clamp01(1 - leaveCO * 1.25),
            dashed: leaveCO > 0.2,
          })}
          {/* Entering L */}
          {renderBond(mx, my, lX, lY, {
            color: "#d8fa7c",
            opacity: smoothstep(0.18, 0.72, enterL),
            dashed: enterL < 0.7,
          })}

          {renderAtom(mx, my + 78, 19, "#334c45", "CO", "#d9f1e8", 11)}
          {renderAtom(co2X, co2Y, 19, "#e26d5c", "CO", "#10231e", 11)}
          {renderAtom(lX, lY, 21, "#f59e0b", "PR₃", "#10231e", 10.5)}
          {renderAtom(mx, my, 27, "#e89cb5", "Rh", "#10231e", 15)}
        </g>
      );
      break;
    }
  }

  return (
    <svg
      viewBox="0 0 460 272"
      className="rxn-svg"
      role="img"
      aria-label={reaction.name.en}
    >
      <defs>
        <radialGradient id="rxn-glow" cx="50%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#d8fa7c" stopOpacity={0.08 + tsGlow * 0.14} />
          <stop offset="100%" stopColor="#10231e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="460" height="272" rx="10" fill="#0d1e19" />
      <rect width="460" height="272" rx="10" fill="url(#rxn-glow)" />
      {scene}
      {tsGlow > 0.35 && (
        <text
          x="442"
          y="26"
          textAnchor="end"
          fill="#d8fa7c"
          fontSize="12"
          fontWeight="700"
          fontFamily="var(--mono), monospace"
          opacity={tsGlow}
        >
          {reaction.well ? (p < 0.5 ? "‡₁ " : "‡₂ ") : ""}{reaction.barrierLabel}
        </text>
      )}
    </svg>
  );
}

/**
 * Synchronized Gibbs Free Energy reaction coordinate curve
 */
function EnergyDiagram({
  reaction,
  p,
  lang,
}: {
  reaction: ReactionDef;
  p: number;
  lang: Lang;
}) {
  const toY = (e: number) => 136 - (e / 100) * 108;

  const evalEnergy = (t: number) => profileAt(reaction, t);

  const samples = 48;
  const pts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const x = 36 + t * 248;
    const y = toY(evalEnergy(t));
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }

  const dotX = 36 + p * 248;
  const dotY = toY(evalEnergy(p));
  const peaks = reaction.well ? [0.25, 0.75] : [0.5];

  return (
    <div className="energy-card">
      <div className="energy-head">
        <span>{primaryText(lang, { en: "Schematic free energy", zh: "示意自由能曲线" })}</span>
        <code>ΔG‡</code>
      </div>
      <svg viewBox="0 0 310 156" className="energy-svg">
        {/* Axes */}
        <line x1="28" y1="18" x2="28" y2="140" stroke="#3c5a51" strokeWidth="1.2" />
        <line x1="28" y1="140" x2="294" y2="140" stroke="#3c5a51" strokeWidth="1.2" />
        <text x="15" y="24" fill="#89a69d" fontSize="10" fontFamily="var(--mono)">
          G
        </text>
        <text x="292" y="152" textAnchor="end" fill="#89a69d" fontSize="9.5" fontFamily="var(--mono)">
          {primaryText(lang, { en: "Reaction coordinate ξ →", zh: "反应坐标 ξ →" })}
        </text>
        {peaks.map((t, i) => {
          const x = 36 + t * 248;
          const y = toY(evalEnergy(t));
          return <g key={t}>
            <line x1={x} y1={y} x2={x} y2={140} stroke="#567a6f" strokeDasharray="3 3" strokeWidth="1" />
            <text x={x} y={y-8} textAnchor="middle" fill="#d8fa7c" fontSize="11">‡{reaction.well ? i+1 : ""}</text>
          </g>;
        })}
        {reaction.well && <text x={160} y={toY(reaction.well[0])+16} textAnchor="middle" fill="#c1d9d0" fontSize="10">
          {lang === "zh" ? "中间体" : "Int."}
        </text>}
        {/* Curve */}
        <path
          d={pts.join(" ")}
          fill="none"
          stroke="#9fe0d0"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Live tracer */}
        <circle cx={dotX} cy={dotY} r="9" fill="rgba(216,250,124,0.22)" />
        <circle cx={dotX} cy={dotY} r="4.8" fill="#d8fa7c" stroke="#10231e" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function ReactionStudio({ lang }: { lang: Lang }) {
  const [mode, setMode] = useState<"mechanisms" | "cycles">("mechanisms");
  const [rxnIndex, setRxnIndex] = useState(1); // Default: Oxidative addition
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Catalytic cycle state
  const [cycleIndex, setCycleIndex] = useState(0);
  const [activeNode, setActiveNode] = useState(0);
  const [cyclePlaying, setCyclePlaying] = useState(false);

  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const progressRef = useRef<number>(0);

  const reaction = REACTIONS[rxnIndex];
  const stageIndex: 0 | 1 | 2 = progress < 0.28 ? 0 : progress < 0.74 ? 1 : 2;
  const activeStage = reaction.stages[stageIndex];

  // Smooth continuous mechanism playback!
  useEffect(() => {
    if (!playing) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }
    lastTimeRef.current = performance.now();
    progressRef.current = progress;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = now;
      progressRef.current = Math.min(1, progressRef.current + dt * 0.28); // ~3.5 s full run
      setProgress(progressRef.current);
      if (progressRef.current >= 1) {
        setPlaying(false);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // progress is only read when playback starts; the loop owns it afterwards.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  // Auto-advance catalytic cycle
  useEffect(() => {
    if (!cyclePlaying || mode !== "cycles") return;
    const timer = window.setInterval(() => {
      setActiveNode((n) => (n + 1) % CATALYTIC_CYCLES[cycleIndex].nodes.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [cyclePlaying, cycleIndex, mode]);

  const handleTogglePlay = () => {
    if (playing) {
      setPlaying(false);
    } else {
      if (progress >= 0.98) {
        setProgress(0);
      }
      setPlaying(true);
    }
  };

  const cycle = CATALYTIC_CYCLES[cycleIndex];
  const node = cycle.nodes[activeNode];

  useLabRoute("cycle reaction", "reactions", (route, id) => {
    const idx = (route === "cycle" ? CATALYTIC_CYCLES : REACTIONS).findIndex(item => item.id === id);
    if (idx < 0) return false;
    setPlaying(false);
    setCyclePlaying(false);
    setActiveNode(0);
    setProgress(0);
    if (route === "cycle") {
      setMode("cycles");
      setCycleIndex(idx);
    } else {
      setMode("mechanisms");
      setRxnIndex(idx);
    }
    return true;
  });

  return (
    <section className="reaction" id="reactions" tabIndex={-1}>
      <div className="section-head light">
        <div>
          <p className="kicker">
            02 — {pickText(lang, { en: "REACTION & CATALYSIS STUDIO", zh: "反应机理与催化循环工作室" }, " / ")}
          </p>
          <h2>
            {primaryText(lang, {
              en: "Watch mechanisms unfold",
              zh: "观察机理逐步展开",
            })}
            {secondaryText(lang, {
              en: "Watch mechanisms unfold",
              zh: "观察机理逐步展开",
            }) && <small>观察机理逐步展开</small>}
          </h2>
        </div>

        <div className="studio-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "mechanisms"}
            className={mode === "mechanisms" ? "active" : ""}
            onClick={() => { setCyclePlaying(false); setMode("mechanisms"); }}
          >
            {primaryText(lang, { en: `${REACTIONS.length} Elementary Steps`, zh: `${REACTIONS.length} 大基元步骤` })}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "cycles"}
            className={mode === "cycles" ? "active" : ""}
            onClick={() => { setPlaying(false); setMode("cycles"); }}
          >
            {primaryText(lang, { en: `${CATALYTIC_CYCLES.length} Catalytic Cycles`, zh: `${CATALYTIC_CYCLES.length} 大经典催化循环` })}
          </button>
        </div>
      </div>

      {mode === "mechanisms" ? (
        <div className="reaction-grid">
          <div className="rxn-list">
            {REACTIONS.map((r, i) => (
              <button
                type="button"
                className={i === rxnIndex ? "active" : ""}
                key={r.id}
                data-reveal={i === rxnIndex} aria-pressed={i === rxnIndex}
                onClick={() => {
                  setRxnIndex(i);
                  rememberSelection("reaction",r.id);
                  setProgress(0);
                  setPlaying(false);
                }}
              >
                <span>{r.code}</span>
                <div>
                  {primaryText(lang, r.name)}
                  {secondaryText(lang, r.name) && <small>{r.name.zh}</small>}
                </div>
              </button>
            ))}
          </div>

          <div className="rxn-stage">
            <div className="stage-top">
              <div>
                <span className="stage-title">
                  {primaryText(lang, reaction.name)}
                  {secondaryText(lang, reaction.name) && (
                    <small>{reaction.name.zh}</small>
                  )}
                </span>
                <code className="stage-eq">{reaction.exampleEquation}</code>
              </div>
              <b className="delta-chip">{reaction.deltaBadge}</b>
            </div>

            <div className="stage-visual-grid">
              <div className="stage-anim-wrap">
                <MechanismCanvas reaction={reaction} p={progress} />
              </div>

              <div className="stage-side">
                <EnergyDiagram reaction={reaction} p={progress} lang={lang} />

                <div className="telemetry-grid">
                  <div>
                    <span>{primaryText(lang, { en: "Oxidation", zh: "氧化态" })}</span>
                    <strong>{activeStage.os}</strong>
                  </div>
                  <div>
                    <span>{primaryText(lang, { en: "d-Count", zh: "d 电子" })}</span>
                    <strong>{activeStage.dCount}</strong>
                  </div>
                  <div>
                    <span>{primaryText(lang, { en: "Coord. No.", zh: "配位数" })}</span>
                    <strong>{activeStage.cn}</strong>
                  </div>
                  <div>
                    <span>{primaryText(lang, { en: "Valence e⁻", zh: "总价电子" })}</span>
                    <strong className="accent-val">{activeStage.vec}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Scrubber & discrete stage jump markers */}
            <div className="scrubber-wrap">
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(progress * 100)}
                onChange={(e) => {
                  setPlaying(false);
                  setProgress(Number(e.target.value) / 100);
                }}
                aria-label="Reaction coordinate progress"
                className="rxn-slider"
              />
              <div className="timeline">
                {reaction.stages.map((st, idx) => {
                  const targetP = idx === 0 ? 0 : idx === 1 ? 0.5 : 1;
                  return (
                    <button
                      type="button"
                      key={st.species}
                      className={stageIndex === idx ? "active" : ""}
                      onClick={() => {
                        setPlaying(false);
                        setProgress(targetP);
                      }}
                    >
                      <i />
                      <span>{primaryText(lang, st.label)}</span>
                      <small>{st.species}</small>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="controls">
              <div className="control-btns">
                <button
                  type="button"
                  className="play-btn"
                  onClick={handleTogglePlay}
                >
                  {playing ? <Pause size={15} /> : <Play size={15} />}
                  {playing
                    ? primaryText(lang, { en: "Pause", zh: "暂停动画" })
                    : progress >= 0.98
                      ? primaryText(lang, { en: "Replay transformation", zh: "重新播放转化" })
                      : primaryText(lang, { en: "Play transformation", zh: "播放反应转化" })}
                </button>
                <button
                  type="button"
                  className="ghost-dark-btn"
                  onClick={() => {
                    setPlaying(false);
                    setProgress(0);
                  }}
                  title={primaryText(lang, { en: "Reset", zh: "重置" })}
                >
                  <RotateCcw size={14} />
                </button>
              </div>
              <div className="stage-narration">
                <p className="stage-context"><Duo lang={lang} text={reaction.desc} /></p>
                <p className="stage-caption"><Duo lang={lang} text={activeStage.caption} /></p>
                <p className="stage-rule">
                  <b>{primaryText(lang, { en: "Stereoelectronic rule:", zh: "立体电子规律：" })}</b>{" "}
                  <Duo lang={lang} text={reaction.stereoelectronicRule} />
                </p>
                <RelatedLesson lang={lang} target={"reaction/"+reaction.id} />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="reaction-grid">
          <div className="rxn-list">
            {CATALYTIC_CYCLES.map((c, i) => (
              <button
                type="button"
                key={c.id}
                data-reveal={i === cycleIndex} aria-pressed={i === cycleIndex}
                className={i === cycleIndex ? "active" : ""}
                onClick={() => {
                  setCycleIndex(i);
                  rememberSelection("cycle",c.id);
                  setActiveNode(0);
                  setCyclePlaying(false);
                }}
              >
                <span>{String(i+1).padStart(2,"0")}</span>
                <div>
                  {primaryText(lang, c.name)}
                  {secondaryText(lang, c.name) && <small>{c.name.zh}</small>}
                </div>
              </button>
            ))}
          </div>

          <div className="rxn-stage">
            <div className="stage-top">
              <div>
                <span className="stage-title">
                  {primaryText(lang, cycle.name)}
                  {secondaryText(lang, cycle.name) && <small>{cycle.name.zh}</small>}
                </span>
                <code className="stage-eq">{cycle.overallReaction}</code>
              </div>
              <b className="delta-chip">{primaryText(lang, cycle.badge)}</b>
            </div>

            <p className="stage-context"><Duo lang={lang} text={cycle.summary} /></p>
            <div className="cycle-layout">
              <CycleDiagram cycle={cycle} active={activeNode} lang={lang} onSelect={n => {
                setCyclePlaying(false);
                setActiveNode(n);
              }} />

              <div className="cycle-detail">
                <div className="cycle-step-badge">
                  <span>{lang === "zh" ? "步骤" : "STEP"} {activeNode + 1} / {cycle.nodes.length}</span>
                  <code>{node.stepDelta}</code>
                </div>
                <h4>{node.formula}</h4>
                <strong className="node-readout">{node.os} · {node.vec}</strong>
                <p className="cycle-explain"><Duo lang={lang} text={node.explanation} /></p>

                <div className="cycle-next-box">
                  <span>{primaryText(lang, { en: "Next transformation", zh: "下一步变化" })}</span>
                  <strong>
                    {primaryText(lang, node.stepToNext)} <ArrowRight size={14} />
                  </strong>
                  <small>{primaryText(lang, node.inOut)}</small>
                </div>

                <div className="control-btns">
                  <button
                    type="button"
                    className="play-btn"
                    onClick={() => setCyclePlaying((v) => !v)}
                  >
                    {cyclePlaying ? <Pause size={14} /> : <Play size={14} />}
                    {cyclePlaying
                      ? primaryText(lang, { en: "Pause cycle", zh: "暂停循环" })
                      : primaryText(lang, { en: "Run catalytic cycle", zh: "运行催化循环" })}
                  </button>
                  <button
                    type="button"
                    className="ghost-dark-btn"
                    onClick={() => {
                      setCyclePlaying(false);
                      setActiveNode((n) => (n + 1) % cycle.nodes.length);
                    }}
                  >
                    <RefreshCw size={14} />
                    <span>{primaryText(lang, { en: "Next step", zh: "下一步" })}</span>
                  </button>
                </div>
                <RelatedLesson lang={lang} target={"cycle/"+cycle.id} />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
