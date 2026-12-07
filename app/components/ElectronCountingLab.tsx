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
import { COMPLEXES, type ComplexDef } from "../data/complexes";
import {
  countElectrons,
  D_BLOCK_METALS,
  LIGAND_LIBRARY,
  type LigandEntry,
  type LigandId,
} from "../lib/chemistry";
import type { Lang } from "../lib/i18n";
import { pickText, primaryText, secondaryText } from "../lib/i18n";

const EMPTY_LIGANDS: Record<LigandId, number> = {
  CO: 0,
  PR3: 0,
  NHC: 0,
  C2H4: 0,
  Cl: 0,
  H: 0,
  R: 0,
  OR: 0,
  allyl: 0,
  Cp: 0,
  C6H6: 0,
  carbene_L: 0,
  alkylidene_X2: 0,
  imido_X2L: 0,
  NO_lin: 0,
  mu_CO: 0,
};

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

type QuizQuestion = {
  id: string;
  formula: string;
  name: { en: string; zh: string };
  correctVec: number;
  choices: number[];
  hint: { en: string; zh: string };
  explanation: { en: string; zh: string };
};

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q-cp2ticl2",
    formula: "Ti(η⁵-C₅H₅)₂Cl₂",
    name: { en: "Titanocene dichloride", zh: "二氯二茂钛" },
    correctVec: 16,
    choices: [12, 14, 16, 18],
    hint: {
      en: "Ti is Group 4. Each η⁵-Cp⁻ gives 6e (ionic) and each Cl⁻ gives 2e.",
      zh: "Ti 位于第 4 族；每个 η⁵-Cp⁻ 按离子法给 6e，每个 Cl⁻ 给 2e。",
    },
    explanation: {
      en: "Ionic: Ti(+IV) d⁰ (0e) + 2×Cp⁻ (12e) + 2×Cl⁻ (4e) = 16e⁻. Neutral: Ti(4) + 2×Cp(10) + 2×Cl(2) = 16e⁻.",
      zh: "离子法：Ti(+IV) d⁰ (0e) + 2×Cp⁻ (12e) + 2×Cl⁻ (4e) = 16e⁻；中性法：4 + 10 + 2 = 16e⁻。",
    },
  },
  {
    id: "q-zeise",
    formula: "[PtCl₃(η²-C₂H₄)]⁻",
    name: { en: "Zeise’s salt anion", zh: "蔡斯盐阴离子" },
    correctVec: 16,
    choices: [14, 16, 18, 20],
    hint: {
      en: "Pt is Group 10. Remember the −1 overall charge!",
      zh: "Pt 位于第 10 族，注意整个配离子带 −1 电荷！",
    },
    explanation: {
      en: "Ionic: Pt(+II) d⁸ (8e) + 3×Cl⁻ (6e) + C₂H₄ (2e) = 16e⁻. Neutral: Pt(10) + 1(charge) + 3×Cl(3) + C₂H₄(2) = 16e⁻.",
      zh: "离子法：Pt(+II) d⁸ (8e) + 3×Cl⁻ (6e) + C₂H₄ (2e) = 16e⁻；中性法：10 + 1 + 3 + 2 = 16e⁻。",
    },
  },
  {
    id: "q-mn2co10",
    formula: "Mn₂(CO)₁₀ (per Mn)",
    name: { en: "Dimanganese decacarbonyl", zh: "十羰基二锰（单锰计）" },
    correctVec: 18,
    choices: [16, 17, 18, 19],
    hint: {
      en: "Mn is Group 7, with 5 terminal COs plus one Mn–Mn single bond.",
      zh: "Mn 为第 7 族，配位 5 个端基 CO，另含 1 条 Mn–Mn 单键。",
    },
    explanation: {
      en: "Mn(0) d⁷ (7e) + 5×CO (10e) + 1 Mn–Mn bond (1e per Mn) = 18e⁻.",
      zh: "Mn(0) d⁷ (7e) + 5×CO (10e) + 1 条 Mn–Mn 单键 (每锰 1e) = 18e⁻。",
    },
  },
  {
    id: "q-schrock",
    formula: "Mo(=CHtBu)(=NAr)(OR)₂",
    name: { en: "Schrock Mo alkylidene", zh: "施罗克钼亚烷基" },
    correctVec: 14,
    choices: [12, 14, 16, 18],
    hint: {
      en: "Mo is Group 6. Linear imido (≡NAr) donates 4e neutral / 6e ionic (X₂L); =CHR is 2e neutral / 4e ionic (X₂).",
      zh: "Mo 为第 6 族；线性亚胺基 (≡NAr) 为 X₂L (中性法 4e)，亚烷基为 X₂ (中性法 2e)。",
    },
    explanation: {
      en: "Ionic: Mo(+VI) d⁰ (0e) + =CHR²⁻ (4e) + ≡NAr²⁻ (6e) + 2×OR⁻ (4e) = 14e⁻. Neutral: 6 + 2 + 4 + 2 = 14e⁻.",
      zh: "离子法：Mo(+VI) d⁰ (0e) + 4 + 6 + 4 = 14e⁻；中性法：6 + 2 + 4 + 2 = 14e⁻。",
    },
  },
  {
    id: "q-cobaltocene",
    formula: "Co(η⁵-C₅H₅)₂ (neutral!)",
    name: { en: "Neutral Cobaltocene", zh: "中性二茂钴" },
    correctVec: 19,
    choices: [16, 17, 18, 19],
    hint: {
      en: "Co is Group 9 (one right of Fe). What happens when you replace Fe in ferrocene with neutral Co?",
      zh: "Co 在第 9 族（Fe 右侧一格）。把二茂铁中的 Fe 换成中性 Co 会多几个电子？",
    },
    explanation: {
      en: "Co(+II) d⁷ (7e) + 2×Cp⁻ (12e) = 19e⁻! That extra electron in e₁g* explains why cobaltocene is a strong 1e reductant.",
      zh: "Co(+II) d⁷ (7e) + 2×Cp⁻ (12e) = 19e⁻！多出的反键电子正是二茂钴具强单电子还原性的根源。",
    },
  },
  {
    id: "q-vaska",
    formula: "trans-IrCl(CO)(PPh₃)₂",
    name: { en: "Vaska’s complex", zh: "瓦斯卡配合物" },
    correctVec: 16,
    choices: [14, 16, 18, 20],
    hint: {
      en: "Ir is Group 9. Cl is X-type; CO and both PPh₃ are neutral L-type.",
      zh: "Ir 为第 9 族；Cl 为 X 型配体，CO 与两个 PPh₃ 均为 L 型。",
    },
    explanation: {
      en: "Ionic: Ir(+I) d⁸ (8e) + Cl⁻ (2e) + CO (2e) + 2×PPh₃ (4e) = 16e⁻. Ready for oxidative addition to 18e!",
      zh: "离子法：Ir(+I) d⁸ (8e) + 2 + 2 + 4 = 16e⁻，随时准备氧化加成至 18e！",
    },
  },
  {
    id: "q-vco6",
    formula: "V(CO)₆ (neutral)",
    name: { en: "Vanadium hexacarbonyl", zh: "六羰基钒" },
    correctVec: 17,
    choices: [16, 17, 18, 19],
    hint: {
      en: "V is Group 5, and six CO ligands each give 2e. Is this an even number?",
      zh: "V 为第 5 族，六个 CO 各给 2e。结果是偶数吗？",
    },
    explanation: {
      en: "V(0) d⁵ (5e) + 6×CO (12e) = 17e⁻. A rare stable 17e metalloradical: it is too crowded to dimerize, so it is readily reduced to 18e [V(CO)₆]⁻.",
      zh: "V(0) d⁵ (5e) + 6×CO (12e) = 17e⁻。罕见的稳定 17e 金属自由基：空间拥挤无法二聚，易被还原为 18e 的 [V(CO)₆]⁻。",
    },
  },
  {
    id: "q-ferrocenium",
    formula: "[Fe(η⁵-C₅H₅)₂]⁺",
    name: { en: "Ferrocenium cation", zh: "二茂铁鎓阳离子" },
    correctVec: 17,
    choices: [16, 17, 18, 19],
    hint: {
      en: "Start from 18e ferrocene and remove one electron (the +1 charge).",
      zh: "从 18e 的二茂铁出发，再去掉 1 个电子（+1 电荷）。",
    },
    explanation: {
      en: "Ionic: Fe(+III) d⁵ (5e) + 2×Cp⁻ (12e) = 17e⁻. The reversible Fc⁺/Fc couple is the standard internal reference in non-aqueous electrochemistry.",
      zh: "离子法：Fe(+III) d⁵ (5e) + 2×Cp⁻ (12e) = 17e⁻。可逆的 Fc⁺/Fc 电对是非水电化学的标准内参比。",
    },
  },
  {
    id: "q-crarene",
    formula: "Cr(η⁶-C₆H₆)(CO)₃",
    name: { en: "(Benzene)chromium tricarbonyl", zh: "苯三羰基铬" },
    correctVec: 18,
    choices: [16, 17, 18, 20],
    hint: {
      en: "η⁶-Benzene is a neutral L₃ donor (6e); each CO is L (2e).",
      zh: "η⁶-苯为中性 L₃ 配体（6e），每个 CO 为 L（2e）。",
    },
    explanation: {
      en: "Cr(0) d⁶ (6e) + η⁶-C₆H₆ (6e) + 3×CO (6e) = 18e⁻. The Cr(CO)₃ unit withdraws electron density so the ring can undergo nucleophilic aromatic substitution.",
      zh: "Cr(0) d⁶ (6e) + η⁶-C₆H₆ (6e) + 3×CO (6e) = 18e⁻。Cr(CO)₃ 单元吸电子，使苯环可发生亲核芳香取代。",
    },
  },
  {
    id: "q-rhco2i2",
    formula: "cis-[Rh(CO)₂I₂]⁻",
    name: { en: "Monsanto catalyst anion", zh: "孟山都催化剂阴离子" },
    correctVec: 16,
    choices: [14, 16, 17, 18],
    hint: {
      en: "Rh is Group 9; two I⁻ are X-type and the complex carries a −1 charge.",
      zh: "Rh 为第 9 族；两个 I⁻ 为 X 型配体，配离子带 −1 电荷。",
    },
    explanation: {
      en: "Ionic: Rh(+I) d⁸ (8e) + 2×CO (4e) + 2×I⁻ (4e) = 16e⁻. Neutral: 9 + 1 (charge) + 4 + 2 = 16e⁻. Square-planar and nucleophilic toward CH₃I.",
      zh: "离子法：Rh(+I) d⁸ (8e) + 2×CO (4e) + 2×I⁻ (4e) = 16e⁻；中性法：9 + 1 + 4 + 2 = 16e⁻。平面四方，对 CH₃I 具亲核性。",
    },
  },
  {
    id: "q-co2co8",
    formula: "Co₂(CO)₆(μ-CO)₂ (per Co)",
    name: { en: "Dicobalt octacarbonyl", zh: "八羰基二钴（单钴计）" },
    correctVec: 18,
    choices: [16, 17, 18, 19],
    hint: {
      en: "Each Co has 3 terminal COs, shares 2 bridging COs (1e to each Co), and one Co–Co bond.",
      zh: "每个 Co 有 3 个端基 CO，共享 2 个桥联 CO（各向每个 Co 提供 1e），另有一条 Co–Co 键。",
    },
    explanation: {
      en: "Co(0) d⁹ (9e) + 3×CO (6e) + 2×μ-CO (2e) + Co–Co (1e) = 18e⁻ per Co.",
      zh: "Co(0) d⁹ (9e) + 3×CO (6e) + 2×μ-CO (2e) + Co–Co (1e) = 每钴 18e⁻。",
    },
  },
  {
    id: "q-tico6",
    formula: "[Ti(CO)₆]²⁻",
    name: { en: "Hexacarbonyltitanate(2−)", zh: "六羰基钛酸根(2−)" },
    correctVec: 18,
    choices: [14, 16, 18, 20],
    hint: {
      en: "Ti is Group 4, but the 2− charge adds two electrons.",
      zh: "Ti 为第 4 族，但 2− 电荷额外带来 2 个电子。",
    },
    explanation: {
      en: "Ti(−II) d⁶ (6e) + 6×CO (12e) = 18e⁻. Isoelectronic with Cr(CO)₆, but the very electron-rich Ti pushes ν(CO) down to ≈1748 cm⁻¹.",
      zh: "Ti(−II) d⁶ (6e) + 6×CO (12e) = 18e⁻。与 Cr(CO)₆ 等电子，但极富电子的 Ti 使 ν(CO) 降至约 1748 cm⁻¹。",
    },
  },
  {
    id: "q-cpmnco3",
    formula: "(η⁵-C₅H₅)Mn(CO)₃",
    name: { en: "Cymantrene", zh: "环戊二烯基三羰基锰" },
    correctVec: 18,
    choices: [16, 17, 18, 19],
    hint: {
      en: "Mn is Group 7; Cp is L₂X (5e neutral, or Cp⁻ 6e ionic).",
      zh: "Mn 为第 7 族；Cp 为 L₂X（中性法 5e，离子法 Cp⁻ 6e）。",
    },
    explanation: {
      en: "Ionic: Mn(+I) d⁶ (6e) + Cp⁻ (6e) + 3×CO (6e) = 18e⁻. Neutral: 7 + 5 + 6 = 18e⁻. A classic three-legged piano stool.",
      zh: "离子法：Mn(+I) d⁶ (6e) + Cp⁻ (6e) + 3×CO (6e) = 18e⁻；中性法：7 + 5 + 6 = 18e⁻。经典三腿钢琴凳结构。",
    },
  },
  {
    id: "q-cp2zrmeplus",
    formula: "[Cp₂ZrMe]⁺",
    name: { en: "Kaminsky polymerization cation", zh: "Kaminsky 聚合活性阳离子" },
    correctVec: 14,
    choices: [12, 14, 16, 18],
    hint: {
      en: "Zr is Group 4; Cp and Me are both anionic in the ionic method, and the complex is +1.",
      zh: "Zr 为第 4 族；离子法中 Cp 与 Me 均为阴离子配体，配合物带 +1 电荷。",
    },
    explanation: {
      en: "Ionic: Zr(+IV) d⁰ (0e) + 2×Cp⁻ (12e) + CH₃⁻ (2e) = 14e⁻. This highly electrophilic, unsaturated cation (made by MAO activation of Cp₂ZrCl₂) polymerizes alkenes.",
      zh: "离子法：Zr(+IV) d⁰ (0e) + 2×Cp⁻ (12e) + CH₃⁻ (2e) = 14e⁻。由 MAO 活化 Cp₂ZrCl₂ 得到的强亲电、不饱和阳离子，可催化烯烃聚合。",
    },
  },
];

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
    setLigands({
      CO: 0,
      PR3: 0,
      NHC: 0,
      C2H4: 0,
      Cl: 0,
      H: 0,
      R: 0,
      OR: 0,
      allyl: 0,
      Cp: 2,
      C6H6: 0,
      carbene_L: 0,
      alkylidene_X2: 0,
      imido_X2L: 0,
      NO_lin: 0,
      mu_CO: 0,
    });
  };

  // Build readable formula string for the sandbox complex
  const builtFormula = useMemo(() => {
    const ligStr = ligandEntries
      .map((entry) => {
        const def = LIGAND_LIBRARY.find((l) => l.id === entry.id);
        const sym = def?.formula.replace(/⁻/g, "") ?? entry.id;
        return entry.count > 1 ? `(${sym})${entry.count}` : `(${sym})`;
      })
      .join("");
    const core = `${metal}${ligStr}`;
    if (charge === 0) return core;
    const abs = Math.abs(charge) > 1 ? String(Math.abs(charge)) : "";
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
        title: { en: "18-electron closed shell", zh: "18 电子稳定闭壳层" },
        desc: {
          en: "Valence s, p, and d orbitals filled—classic thermodynamic stability.",
          zh: "价层 s、p、d 九个轨道全部填满，具备经典热力学稳定性。",
        },
      };
    }
    if (result.status === "16e") {
      return {
        title: { en: "16-electron unsaturated (catalytically active)", zh: "16 电子不饱和（催化高活性）" },
        desc: {
          en: "Favored by d⁸ square-planar (Rh, Ir, Pd, Pt) and early d⁰ bent metallocenes (Ti, Zr).",
          zh: "常见于 d⁸ 平面四方（Rh、Ir、Pd、Pt）及前过渡 d⁰ 弯曲茂金属（Ti、Zr），易于活化底物。",
        },
      };
    }
    if (result.status === "17e") {
      return {
        title: { en: "17-electron radical (one short of 18)", zh: "17 电子自由基（比 18 少 1 个）" },
        desc: {
          en: "Odd-electron metalloradicals such as V(CO)₆ and ferrocenium [FeCp₂]⁺ are paramagnetic and eager to gain one electron, dimerize, or substitute fast (associatively).",
          zh: "如 V(CO)₆、二茂铁鎓 [FeCp₂]⁺ 等奇电子金属自由基呈顺磁性，倾向于得到 1 个电子、二聚，或经缔合途径快速取代。",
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
      title: { en: `${result.ionicTotal}e⁻ electron-rich (>18e)`, zh: `${result.ionicTotal}e⁻ 超 18 电子（反键占据）` },
      desc: {
        en: "Extra electrons populate metal–ligand antibonding orbitals → potent reductants or ligand loss!",
        zh: "额外电子占据反键轨道 → 常表现为强还原剂（如 19e 二茂钴）或倾向解离配体！",
      },
    };
  }, [result]);

  const warnings = useMemo(() => {
    const out: { en: string; zh: string }[] = [];
    if (result.warnings.includes("negative-d")) {
      out.push({
        en: `Impossible: d${result.dCount} — ${result.metal.symbol} (group ${result.metal.group}) cannot reach oxidation state ${result.oxidationRoman}. Remove X-type ligands or raise the charge.`,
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
                    {[-3, -2, -1, 0, 1, 2, 3].map((q) => (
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
                      <div className="lig-info">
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
            <div className="sandbox-result">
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
                  <strong>d{result.dCount}</strong>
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
                        {result.metal.symbol}({result.oxidationRoman}) d{result.dCount}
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
            <h3>{primaryText(lang, currentQ.name)}</h3>
            <p>
              {primaryText(lang, {
                en: "What is the total valence electron count (VEC) of this organometallic complex?",
                zh: "该有机金属配合物的总价电子数（VEC）是多少？",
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
              {showHint && <p>{primaryText(lang, currentQ.hint)}</p>}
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
                <p>{primaryText(lang, currentQ.explanation)}</p>
              </div>
              <button
                type="button"
                className="primary"
                onClick={() => {
                  setQuizIdx((i) => (i + 1) % QUIZ_QUESTIONS.length);
                  setPickedChoice(null);
                  setShowHint(false);
                }}
              >
                {primaryText(lang, { en: "Next question →", zh: "下一题 →" })}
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
            ? "Strong-field π-acceptor ligands (CO, PR₃, Cp) enlarge the HOMO–LUMO splitting Δ and enforce the 18e rule tightly—making violations diagnostically meaningful."
            : "强场 π 受体配体（CO、PR₃、Cp）会显著拉大 HOMO–LUMO 能隙 Δ 并强化 18 电子规则，使得任何偏离 18e 的配合物都隐含明确的几何或反应性线索。"}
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
