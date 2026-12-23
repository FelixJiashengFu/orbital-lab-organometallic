type QuizQuestion = {
  id: string;
  formula: string;
  name: { en: string; zh: string };
  correctVec: number;
  choices: number[];
  hint: { en: string; zh: string };
  explanation: { en: string; zh: string };
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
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


// Additional challenges pair a formal count with an independent numerical key.
// A single donor substitution or a change of binding mode often matters more
// than the name of the metal.
import type { LigandId } from "../lib/chemistry";

export const COUNTING_CASES: {
  id: string; metal: string; charge: number; ligands: [LigandId, number][];
  formula: string; answer: number; choices: number[];
  name: [string,string]; hint: [string,string]; reasoning: [string,string];
}[] = [
  {
    id: "ni-cp", metal: "Ni", charge: 0, ligands: [["Cp",2]], formula: "Ni(η⁵-C₅H₅)₂",
    name: ["Nickelocene","二茂镍"], answer: 20, choices: [16,18,19,20],
    hint: ["Do not stop counting at 18. Assign each Cp a −1 charge.","不要数到 18 就停。每个 Cp 的形式电荷是 −1。"],
    reasoning: ["Ni(II) d⁸ + 12 = 20e. The two highest electrons occupy different orbitals in a degenerate pair.",
      "Ni(II) d⁸ + 12 = 20e。最上面的两个电子分占一组简并轨道。"],
  },
  {
    id: "aquafe", metal: "Fe", charge: 2, ligands: [["H2O",6]], formula: "[Fe(H₂O)₆]²⁺",
    name: ["A high-spin ion","高自旋水合离子"], answer: 18, choices: [12,14,16,18],
    hint: ["Water is an L donor. Spin changes the distribution of d electrons.","水是 L 型给体。自旋改变的是 d 电子的排布。"],
    reasoning: ["Fe(II) d⁶ + 6 × 2 = 18e. Four electrons are unpaired in this weak-field example.",
      "Fe(II) d⁶ + 6 × 2 = 18e。在这个弱场实例中，仍有四个未成对电子。"],
  },
  {
    id: "cu-aqua", metal: "Cu", charge: 2, ligands: [["H2O",6]], formula: "[Cu(H₂O)₆]²⁺",
    name: ["Elongated octahedron","拉长八面体"], answer: 21, choices: [17,18,19,21],
    hint: ["Count all six waters in this model, including the two distant axial donors.","本模型将两个较远的轴向水配体也计入，共六个。"],
    reasoning: ["Cu(II) d⁹ + 12 = 21e. The large count warns against applying a carbonyl stability rule to a weak-field ion.",
      "Cu(II) d⁹ + 12 = 21e。弱场配离子不宜直接照搬羰基配合物的稳定性经验。"],
  },
  {
    id: "cr-en", metal: "Cr", charge: 3, ligands: [["en",3]], formula: "[Cr(κ²-en)₃]³⁺",
    name: ["Three chelating ligands","三个螯合配体"], answer: 15, choices: [9,12,15,18],
    hint: ["en is ethylenediamine. Count both N donors.","en 表示乙二胺，两个氮原子都在配位。"],
    reasoning: ["Cr(III) d³ + 3 × 4 = 15e. Three ligand molecules give six metal–N contacts.",
      "Cr(III) d³ + 3 × 4 = 15e。三个配体分子形成六个金属–氮接触。"],
  },
  {
    id: "ru-bpy", metal: "Ru", charge: 2, ligands: [["bpy",3]], formula: "[Ru(bpy)₃]²⁺",
    name: ["Tris(bipyridine)ruthenium","三联吡啶合钌"], answer: 18, choices: [12,16,18,20],
    hint: ["Treat each bipyridine as a neutral L₂ chelate in the ground state.","基态中将每个联吡啶视作中性 L₂ 螯合配体。"],
    reasoning: ["Ru(II) d⁶ + 3 × 4 = 18e. The neutral method gives 8 + 12 − 2.",
      "Ru(II) d⁶ + 3 × 4 = 18e。中性法也得到 8 + 12 − 2。"],
  },
  {
    id: "fe-diene", metal: "Fe", charge: 0, ligands: [["diene",1],["CO",3]], formula: "(η⁴-C₄H₆)Fe(CO)₃",
    name: ["Butadiene iron tricarbonyl","三羰基丁二烯铁"], answer: 18, choices: [14,16,18,20],
    hint: ["The neutral conjugated diene uses both π bonds.","中性共轭二烯的两组 π 键都参与配位。"],
    reasoning: ["Fe(0) d⁸ + η⁴-diene (4) + 3 CO (6) = 18e. Binding only one double bond would give 16e.",
      "Fe(0) d⁸ + η⁴-二烯 (4) + 3 CO (6) = 18e。若只有一个双键配位则为 16e。"],
  },
  {
    id: "allyl-pd", metal: "Pd", charge: 0, ligands: [["allyl",1],["Cl",1],["PR3",1]], formula: "(η³-C₃H₅)PdCl(PPh₃)",
    name: ["Allylpalladium","烯丙基钯"], answer: 16, choices: [12,14,16,18],
    hint: ["η³-Allyl is LX. It carries only one negative charge.","η³-烯丙基为 LX 型，只有一个负电荷。"],
    reasoning: ["Pd(II) d⁸ + allyl (4) + Cl⁻ (2) + phosphine (2) = 16e. The neutral sum is 10 + 3 + 1 + 2.",
      "Pd(II) d⁸ + 烯丙基 (4) + Cl⁻ (2) + 膦 (2) = 16e。中性法为 10 + 3 + 1 + 2。"],
  },
  {
    id: "nitroprusside", metal: "Fe", charge: -2, ligands: [["CN",5],["NO_lin",1]], formula: "[Fe(CN)₅(NO)]²⁻",
    name: ["Nitroprusside, linear NO limit","硝普根，线性 NO 极限"], answer: 18, choices: [16,17,18,20],
    hint: ["Use NO⁺ in the ionic method and 3e for neutral NO.","离子法取 NO⁺，中性法将线性 NO 计为 3e。"],
    reasoning: ["Ligand charge −5 + 1 = −4 gives Fe(II). The sum is 6 + 10 + 2 = 18e, also 8 + 5 + 3 + 2.",
      "配体总电荷 −5 + 1 = −4，得到 Fe(II)。离子法 6 + 10 + 2 = 18e，中性法 8 + 5 + 3 + 2。"],
  },
  {
    id: "nitrosyl-co", metal: "Co", charge: 0, ligands: [["CO",3],["NO_lin",1]], formula: "Co(CO)₃(NO)",
    name: ["Linear cobalt nitrosyl","线性亚硝酰钴"], answer: 18, choices: [15,16,17,18],
    hint: ["Assign linear NO the formal +1 charge. Allow a negative metal oxidation state.","线性 NO 按 +1 形式电荷处理，允许金属出现负氧化态。"],
    reasoning: ["Co(−I) d¹⁰ + 6 + 2 = 18e. Neutral counting gives 9 + 6 + 3. These are formal assignments.",
      "Co(−I) d¹⁰ + 6 + 2 = 18e。中性法为 9 + 6 + 3。这是形式记账约定。"],
  },
  {
    id: "kubas", metal: "W", charge: 0, ligands: [["CO",3],["PR3",2],["H2",1]], formula: "W(CO)₃(PCy₃)₂(η²-H₂)",
    name: ["Kubas dihydrogen complex","Kubas 分子氢配合物"], answer: 18, choices: [14,16,18,20],
    hint: ["An intact H₂ molecule is one L donor.","完整的 H₂ 分子是一个 L 型给体。"],
    reasoning: ["W(0) d⁶ + 3 CO (6) + two phosphines (4) + H₂ (2) = 18e. Cleaving H₂ to two hydrides would change OS but preserve the total.",
      "W(0) d⁶ + 3 CO (6) + 两个膦 (4) + H₂ (2) = 18e。若断裂成两个氢负配体，氧化态改变而总数不变。"],
  },
  {
    id: "slip-rh", metal: "Rh", charge: 0, ligands: [["Cp_slip",1],["CO",2]], formula: "(η³-C₅H₅)Rh(CO)₂",
    name: ["Ring slip before donor capture","环滑移后、给体进入前"], answer: 16, choices: [14,15,16,18],
    hint: ["Count the hypothetical slipped fragment before L binds.","只数 L 配位前的假想滑移片段。"],
    reasoning: ["Rh(I) d⁸ + η³-Cp⁻ (4) + 2 CO (4) = 16e. Binding L restores 18e with the ring still slipped.",
      "Rh(I) d⁸ + η³-Cp⁻ (4) + 2 CO (4) = 16e。环仍为 η³ 时再结合 L 就回到 18e。"],
  },
  {
    id: "acyl-mn", metal: "Mn", charge: 0, ligands: [["acyl",1],["CO",4]], formula: "Mn(κ¹-C(O)Me)(CO)₄",
    name: ["Acyl after methyl migration","甲基迁移后的酰基"], answer: 16, choices: [14,16,17,18],
    hint: ["Only carbon of the acyl binds in this limiting structure.","该极限结构中酰基仅以碳端配位。"],
    reasoning: ["Mn(I) d⁶ + acyl (2) + 4 CO (8) = 16e. The inserted CO is already part of the acyl group.",
      "Mn(I) d⁶ + 酰基 (2) + 4 CO (8) = 16e。插入的 CO 已经成为酰基的一部分。"],
  },
  {
    id: "pd-amido", metal: "Pd", charge: 0, ligands: [["R",1],["amido",1],["PR3",1]], formula: "LPd(Ar)(NR₂)",
    name: ["Pd amido intermediate, L = PR₃","钯氨基中间体，L = PR₃"], answer: 14, choices: [12,14,16,18],
    hint: ["Use the σ-only X limit for NR₂⁻. Count just one phosphine.","NR₂⁻ 使用 σ 给电子的 X 型模型，只有一个膦配体。"],
    reasoning: ["Pd(II) d⁸ + 2 + 2 + 2 = 14e. C–N reductive elimination formally returns 12e LPd(0).",
      "Pd(II) d⁸ + 2 + 2 + 2 = 14e。C–N 还原消除后形式上生成 12e LPd(0)。"],
  },
  {
    id: "pt-silyl", metal: "Pt", charge: 0, ligands: [["H",1],["silyl",1],["PR3",2]], formula: "PtH(SiR₃)(PR₃)₂",
    name: ["Pt after Si–H activation","Si–H 活化后的铂"], answer: 16, choices: [12,14,16,18],
    hint: ["Both H and silyl are X ligands.","氢负配体和硅基都属于 X 型。"],
    reasoning: ["Pt(II) d⁸ + H⁻ (2) + SiR₃⁻ (2) + two phosphines (4) = 16e. Binding an alkene would raise this to 18e.",
      "Pt(II) d⁸ + H⁻ (2) + SiR₃⁻ (2) + 两个膦 (4) = 16e。配位一分子烯烃后将达到 18e。"],
  },
  {
    id: "co-h", metal: "Co", charge: 0, ligands: [["CO",3],["H",1]], formula: "HCo(CO)₃",
    name: ["Hydroformylation fragment","氢甲酰化活性片段"], answer: 16, choices: [15,16,17,18],
    hint: ["Start with HCo(CO)₄ and remove a neutral donor.","从 HCo(CO)₄ 移去一个中性给体。"],
    reasoning: ["Co(I) d⁸ + H⁻ (2) + three CO (6) = 16e. CO loss opens a site without reducing cobalt.",
      "Co(I) d⁸ + H⁻ (2) + 三个 CO (6) = 16e。CO 离去腾出位点，钴没有被还原。"],
  },
  {
    id: "au", metal: "Au", charge: 0, ligands: [["Cl",1],["PR3",1]], formula: "AuCl(PPh₃)",
    name: ["Linear gold(I)","直线形金(I)"], answer: 14, choices: [12,14,16,18],
    hint: ["Gold is in group 11. The +I state is d¹⁰.","金在第 11 族，+I 价为 d¹⁰。"],
    reasoning: ["Au(I) d¹⁰ + two 2e donors = 14e. Linear two-coordinate Au(I) is a common limit for a filled d shell.",
      "Au(I) d¹⁰ + 两个 2e 给体 = 14e。d 轨道全满的 Au(I) 常见直线形二配位构型。"],
  },
];

for (const c of COUNTING_CASES) {
  const pair = ([en,zh]: [string,string]) => ({en, zh});
  QUIZ_QUESTIONS.push({
    id: "q-" + c.id, formula: c.formula, name: pair(c.name), choices: c.choices,
    correctVec: c.answer, hint: pair(c.hint), explanation: pair(c.reasoning),
  });
}
