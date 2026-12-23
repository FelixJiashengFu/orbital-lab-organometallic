import { ADDITIONAL_CYCLES } from "./additionalCycles.ts";
import type { BiText } from "../lib/i18n";

export type CycleNode = {
  id: string;
  formula: string;
  os: string;
  vec: string;
  stepToNext: BiText;
  stepDelta: string;
  inOut: BiText;
  explanation: BiText;
};

export type CatalyticCycleDef = {
  id: string;
  name: BiText;
  badge: BiText;
  overallReaction: string;
  summary: BiText;
  nodes: CycleNode[];
};

export const CATALYTIC_CYCLES: CatalyticCycleDef[] = [
  {
    id: "wilkinson",
    name: { en: "Wilkinson Hydrogenation", zh: "威尔金森催化加氢" },
    badge: { en: "Rh(I) ⇄ Rh(III) · 14e/16e/18e", zh: "Rh(I) ⇄ Rh(III) · 14e/16e/18e" },
    overallReaction: "RCH=CH₂ + H₂  —[RhCl(PPh₃)₃]→  RCH₂–CH₃",
    summary: {
      en: "A quintessential homogeneous catalytic cycle linking ligand dissociation, oxidative addition, alkene coordination, 1,2-migratory insertion, and reductive elimination.",
      zh: "将配体解离、氧化加成、烯烃配位、1,2-迁移插入与还原消除完美串联的经典均相催化循环。",
    },
    nodes: [
      {
        id: "rh-14",
        formula: "Rh(I)ClL₂",
        os: "Rh(+I) d⁸",
        vec: "14e⁻",
        stepToNext: { en: "Oxidative addition (+H₂)", zh: "氧化加成 (+H₂)" },
        stepDelta: "OS +2 · VEC +2",
        inOut: { en: "Enters: H₂", zh: "进入：H₂" },
        explanation: {
          en: "Dissociation of one PPh₃ from RhCl(PPh₃)₃ yields highly reactive 14e RhCl(PPh₃)₂, primed for H₂ activation.",
          zh: "RhCl(PPh₃)₃ 解离一个 PPh₃ 生成极高活性的 14e RhCl(PPh₃)₂，迅速与 H₂ 发生顺式氧化加成。",
        },
      },
      {
        id: "rh-h2",
        formula: "Rh(III)H₂ClL₂",
        os: "Rh(+III) d⁶",
        vec: "16e⁻",
        stepToNext: { en: "Alkene coordination", zh: "烯烃 η² 配位" },
        stepDelta: "OS 0 · VEC +2",
        inOut: { en: "Enters: RCH=CH₂", zh: "进入：烯烃" },
        explanation: {
          en: "16e cis-dihydride Rh(III) retains an open site to bind the terminal alkene side-on (η²).",
          zh: "16e 顺式二氢化 Rh(III) 仍具一个空配位点，以 η² 方式配位结合端烯烃。",
        },
      },
      {
        id: "rh-alkene",
        formula: "Rh(III)H₂ClL₂(η²-alkene)",
        os: "Rh(+III) d⁶",
        vec: "18e⁻",
        stepToNext: { en: "1,2-Migratory insertion", zh: "1,2-迁移插入" },
        stepDelta: "OS 0 · VEC −2",
        inOut: { en: "One Rh–H bond reacts", zh: "其中一条 Rh–H 键参与迁移" },
        explanation: {
          en: "Syn 1,2-insertion of the coordinated alkene into one Rh–H bond generates a 16e Rh(III) alkyl-hydride.",
          zh: "配位烯烃顺式插入一条 Rh–H 键，生成 16e Rh(III) 烷基-氢负中间体。",
        },
      },
      {
        id: "rh-alkyl",
        formula: "Rh(III)(H)(R)ClL₂",
        os: "Rh(+III) d⁶",
        vec: "16e⁻",
        stepToNext: { en: "Reductive elimination (−alkane)", zh: "还原消除（释放烷烃）" },
        stepDelta: "OS −2 · VEC −2",
        inOut: { en: "Releases: RCH₂CH₃", zh: "释放：烷烃产物" },
        explanation: {
          en: "Rapid C–H reductive elimination releases the saturated alkane and regenerates 14e Rh(I)ClL₂!",
          zh: "快速 C–H 还原消除释放饱和烷烃产物，同时再生 14e Rh(I)ClL₂ 进入下一轮循环！",
        },
      },
    ],
  },
  {
    id: "suzuki",
    name: { en: "Suzuki–Miyaura Coupling", zh: "铃木–宫浦交叉偶联" },
    badge: { en: "Pd(0) ⇄ Pd(II) · 2010 Nobel", zh: "Pd(0) ⇄ Pd(II) · 2010 诺奖" },
    overallReaction: "Ar¹–Br + Ar²–B(OH)₂  —[Pd(0), Base]→  Ar¹–Ar²",
    summary: {
      en: "The workhorse C(sp²)–C(sp²) bond-forming reaction of pharmaceutical and materials synthesis, cycling cleanly between 14e Pd(0) and 16e Pd(II).",
      zh: "药物与材料合成中最核心的 C(sp²)–C(sp²) 偶联反应，在 14e Pd(0) 与 16e Pd(II) 之间高效循环。",
    },
    nodes: [
      {
        id: "pd-0",
        formula: "Pd(0)L₂",
        os: "Pd(0) d¹⁰",
        vec: "14e⁻",
        stepToNext: { en: "Oxidative addition (+Ar¹–Br)", zh: "氧化加成 (+Ar¹–Br)" },
        stepDelta: "OS +2 · VEC +2",
        inOut: { en: "Enters: Ar¹–Br", zh: "进入：芳基溴" },
        explanation: {
          en: "Electron-rich 14e Pd(0)L₂ inserts into the aryl–halide bond to form square-planar Pd(II).",
          zh: "富电子 14e Pd(0)L₂ 氧化加成插入芳基卤 C–Br 键，形成平面四方 Pd(II) 中间体。",
        },
      },
      {
        id: "pd-ar-br",
        formula: "Ar¹–Pd(II)(Br)L₂",
        os: "Pd(+II) d⁸",
        vec: "16e⁻",
        stepToNext: { en: "Base / oxo-Pd activation", zh: "碱活化置换 Br⁻ → OH⁻" },
        stepDelta: "OS 0 · VEC 0",
        inOut: { en: "Enters: OH⁻ / −Br⁻", zh: "进入：OH⁻ / 离去 Br⁻" },
        explanation: {
          en: "Base replaces Br⁻ on Pd(II) with a nucleophilic hydroxo ligand (or activates the boronic acid) to prime transmetallation.",
          zh: "碱将钯上的 Br⁻ 置换为亲核性 Pd–OH（并活化硼酸），为关键转金属化铺路。",
        },
      },
      {
        id: "pd-oh",
        formula: "Ar¹–Pd(II)(OH)L₂",
        os: "Pd(+II) d⁸",
        vec: "16e⁻",
        stepToNext: { en: "Transmetallation (+Ar²–B(OH)₂)", zh: "转金属化 (+Ar²–B(OH)₂)" },
        stepDelta: "OS 0 · VEC 0",
        inOut: { en: "Releases: B(OH)₃", zh: "离去：硼酸副产物" },
        explanation: {
          en: "Oxophilic boron binds the Pd–OH oxygen, smoothly transferring Ar² onto palladium to form cis-Ar¹–Pd–Ar².",
          zh: "亲氧硼原子配位结合 Pd–OH 氧原子，将 Ar² 转移至钯中心形成顺式二芳基钯。",
        },
      },
      {
        id: "pd-diaryl",
        formula: "cis-Pd(II)(Ar¹)(Ar²)L₂",
        os: "Pd(+II) d⁸",
        vec: "16e⁻",
        stepToNext: { en: "Reductive elimination (−Ar¹–Ar²)", zh: "还原消除（释放联芳）" },
        stepDelta: "OS −2 · VEC −2",
        inOut: { en: "Releases: Ar¹–Ar²", zh: "释放：联芳产物" },
        explanation: {
          en: "Cis aryl groups couple to forge the new biaryl C–C bond and close the cycle back to active Pd(0)L₂.",
          zh: "顺位两芳基偶联构建全新 C–C 键，释放目标联芳并再生 14e Pd(0)L₂。",
        },
      },
    ],
  },
  {
    id: "monsanto",
    name: { en: "Monsanto Acetic Acid", zh: "孟山都乙酸碳基化工艺" },
    badge: { en: "Rh(I) ⇄ Rh(III) · Industrial", zh: "Rh(I) ⇄ Rh(III) · 工业典范" },
    overallReaction: "CH₃OH + CO  —[[Rh(CO)₂I₂]⁻, HI]→  CH₃COOH",
    summary: {
      en: "Produces millions of tons of acetic acid per year via methanol carbonylation—combining SN2 oxidative addition of CH₃I with textbook CO migratory insertion.",
      zh: "年产数百万吨乙酸的甲醇羰基化工业典范——将 CH₃I 的 SN2 型氧化加成与经典 CO 迁移插入完美融合。",
    },
    nodes: [
      {
        id: "mon-rh1",
        formula: "[Rh(I)(CO)₂I₂]⁻",
        os: "Rh(+I) d⁸",
        vec: "16e⁻",
        stepToNext: { en: "Oxidative addition (+CH₃I)", zh: "SN2 氧化加成 (+CH₃I)" },
        stepDelta: "OS +2 · VEC +2",
        inOut: { en: "Rate-determining step", zh: "决速步：加入 CH₃I" },
        explanation: {
          en: "Anionic 16e [Rh(CO)₂I₂]⁻ is strongly nucleophilic, attacking CH₃I (from CH₃OH + HI) via an SN2 pathway.",
          zh: "阴离子 16e [Rh(CO)₂I₂]⁻ 具强亲核性，以 SN2 机理进攻 CH₃I（来自甲醇与 HI）。",
        },
      },
      {
        id: "mon-me",
        formula: "[CH₃Rh(III)(CO)₂I₃]⁻",
        os: "Rh(+III) d⁶",
        vec: "18e⁻",
        stepToNext: { en: "CO migratory insertion", zh: "CO 1,1-迁移插入" },
        stepDelta: "OS 0 · VEC −2",
        inOut: { en: "Intramolecular shift", zh: "分子内甲基迁移" },
        explanation: {
          en: "Methyl migrates cleanly onto a cis-CO ligand to form a 16e five-coordinate Rh(III) acetyl intermediate.",
          zh: "甲基顺畅迁移至顺位 CO 上，生成 16e 五配位乙酰基铑(III) 中间体。",
        },
      },
      {
        id: "mon-acyl",
        formula: "[CH₃C(O)Rh(III)(CO)I₃]⁻",
        os: "Rh(+III) d⁶",
        vec: "16e⁻",
        stepToNext: { en: "CO coordination", zh: "CO 配位捕获" },
        stepDelta: "OS 0 · VEC +2",
        inOut: { en: "Enters: CO", zh: "进入：CO" },
        explanation: {
          en: "Free CO traps the vacant site to regenerate an 18e octahedral acyl-iodide complex.",
          zh: "游离 CO 捕获配位空位，恢复为 18e 八面体乙酰基-碘配合物。",
        },
      },
      {
        id: "mon-acyl-co",
        formula: "[CH₃C(O)Rh(III)(CO)₂I₃]⁻",
        os: "Rh(+III) d⁶",
        vec: "18e⁻",
        stepToNext: { en: "Reductive elimination (−CH₃COI)", zh: "还原消除 (−CH₃COI)" },
        stepDelta: "OS −2 · VEC −2",
        inOut: { en: "CH₃COI + H₂O → AcOH", zh: "水解生成乙酸 + HI" },
        explanation: {
          en: "Reductive elimination releases acetyl iodide (which hydrolyzes to CH₃COOH + HI) and restores [Rh(CO)₂I₂]⁻.",
          zh: "还原消除释放乙酰碘（水解生成乙酸并循环 HI），同时再生 [Rh(CO)₂I₂]⁻。",
        },
      },
    ],
  },
  {
    id: "chauvin",
    name: { en: "Chauvin Olefin Metathesis", zh: "肖万烯烃复分解循环" },
    badge: { en: "[2+2] Cycloaddition · 2005 Nobel", zh: "[2+2] 环加成 · 2005 诺奖" },
    overallReaction: "2 RCH=CH₂  —[Ru=CHR′]→  RCH=CHR + CH₂=CH₂",
    summary: {
      en: "In the neutral-carbene convention used here, ring closure formally takes Ru(II) to Ru(IV) and opening returns Ru(II). The net reaction is redox-neutral. R′ = R for self-metathesis.",
      zh: "这里按中性卡宾约定计数，成环时形式上由 Ru(II) 升到 Ru(IV)，开环时回到 Ru(II)。总反应无净氧化还原。自身复分解取 R′ = R。",
    },
    nodes: [
      {
        id: "ch-14",
        formula: "LₙRu=CHR",
        os: "Ru(+II) d⁶",
        vec: "14e⁻",
        stepToNext: { en: "Alkene η² coordination", zh: "烯烃 η² 配位" },
        stepDelta: "OS 0 · VEC +2",
        inOut: { en: "Enters: R′CH=CH₂", zh: "进入：底物烯烃" },
        explanation: {
          en: "PCy₃ loss from Grubbs II creates the active 14e alkylidene, which coordinates incoming alkene next to Ru=C.",
          zh: "Grubbs II 解离 PCy₃ 后生成 14e 活性亚烷基物种，在 Ru=C 旁侧向配位底物烯烃。",
        },
      },
      {
        id: "ch-pi",
        formula: "LₙRu(=CHR)(η²-alkene)",
        os: "Ru(+II) d⁶",
        vec: "16e⁻",
        stepToNext: { en: "[2+2] Cycloaddition", zh: "[2+2] 环加成成环" },
        stepDelta: "OS +2 · VEC −2",
        inOut: { en: "Forms 4-membered ring", zh: "构建金属杂四元环" },
        explanation: {
          en: "Alkene and alkylidene undergo concerted [2+2] cycloaddition to form the key metallacyclobutane ring.",
          zh: "配位烯烃与金属卡宾发生协同 [2+2] 环加成，形成核心的钌杂环丁烷中间体。",
        },
      },
      {
        id: "ch-mcb",
        formula: "Ruthenacyclobutane",
        os: "Ru(+IV) d⁴ (formal)",
        vec: "14e⁻",
        stepToNext: { en: "Productive [2+2] cleavage", zh: "正交 [2+2] 逆环裂解" },
        stepDelta: "OS −2 · VEC 0",
        inOut: { en: "Releases: RCH=CHR′", zh: "释放：新烯烃产物" },
        explanation: {
          en: "Cleaving the opposite pair of bonds releases the cross-metathesis alkene and forms methylidene Ru=CH₂.",
          zh: "四元环沿正交方向开环，释放复分解产物烯烃并生成新的亚甲基物种 Ru=CH₂。",
        },
      },
      {
        id: "ch-ch2",
        formula: "LₙRu=CH₂",
        os: "Ru(+II) d⁶",
        vec: "14e⁻",
        stepToNext: { en: "2nd alkene → −C₂H₄", zh: "结合第二分子烯烃 (−乙烯)" },
        stepDelta: "OS 0 · VEC 0",
        inOut: { en: "Releases: CH₂=CH₂ ↑", zh: "逸出：乙烯气体驱动" },
        explanation: {
          en: "Reacting with a second alkene liberates gaseous ethylene (driving equilibrium forward) and regenerates Ru=CHR!",
          zh: "与第二分子烯烃再次环加成/裂解，释放挥发性乙烯气体（熵增推动平衡），再生 Ru=CHR！",
        },
      },
    ],
  },
  {
    id: "heck",
    name: { en: "Mizoroki–Heck Reaction", zh: "沟呂木–赫克反应" },
    badge: { en: "Pd(0) ⇄ Pd(II) · 2010 Nobel", zh: "Pd(0) ⇄ Pd(II) · 2010 诺奖" },
    overallReaction: "Ar–Br + CH₂=CHR  —[Pd(0), Base]→  Ar–CH=CHR (E)",
    summary: {
      en: "Arylation of an alkene: oxidative addition, syn-migratory insertion and syn-β-hydride elimination in one cycle — the base closes the loop by removing HBr from Pd(II).",
      zh: "烯烃的芳基化：氧化加成、顺式迁移插入与顺式 β-氢消除串联成环，最后由碱夺去 Pd(II) 上的 HBr 闭合循环。",
    },
    nodes: [
      {
        id: "heck-pd0",
        formula: "Pd(0)L₂",
        os: "Pd(0) d¹⁰",
        vec: "14e⁻",
        stepToNext: { en: "Oxidative addition (+Ar–Br)", zh: "氧化加成 (+Ar–Br)" },
        stepDelta: "OS +2 · VEC +2",
        inOut: { en: "Enters: Ar–Br", zh: "进入：Ar–Br" },
        explanation: {
          en: "The electron-rich 14e Pd(0) inserts into the C(sp²)–Br bond (Ar–I > Ar–Br ≫ Ar–Cl).",
          zh: "富电子的 14e Pd(0) 插入 C(sp²)–Br 键（反应性 Ar–I > Ar–Br ≫ Ar–Cl）。",
        },
      },
      {
        id: "heck-arpd",
        formula: "Ar–Pd(II)(Br)L₂",
        os: "Pd(+II) d⁸",
        vec: "16e⁻",
        stepToNext: { en: "Alkene binding + syn 1,2-insertion", zh: "烯烃配位 + 顺式 1,2-插入" },
        stepDelta: "OS 0 · VEC 0",
        inOut: { en: "Enters: CH₂=CHR", zh: "进入：烯烃" },
        explanation: {
          en: "After the alkene binds (one L dissociates and later rebinds), Ar migrates to the less-hindered alkene carbon in a syn fashion — this sets the regiochemistry.",
          zh: "烯烃配位（一个 L 解离）后，芳基在所示路径中同面迁移到位阻较小的碳上。L 回配后得到图示烷基钯物种。",
        },
      },
      {
        id: "heck-alkyl",
        formula: "L₂(Br)Pd–CH(R)–CH₂Ar",
        os: "Pd(+II) d⁸",
        vec: "16e⁻",
        stepToNext: { en: "syn β-Hydride elimination", zh: "顺式 β-氢消除" },
        stepDelta: "OS 0 · VEC 0",
        inOut: { en: "Releases: Ar–CH=CHR", zh: "释放：Ar–CH=CHR" },
        explanation: {
          en: "C–C bond rotation brings a β-H syn-coplanar with Pd. Opening a site, eliminating β-H and releasing the alkene can give the E product shown. L rebinds.",
          zh: "C–C 键旋转使 β-H 与 Pd 处于顺式共平面，腾出位点后发生 β-氢消除，随后烯烃离去，L 回配。图示为常见的 E 产物。",
        },
      },
      {
        id: "heck-hpd",
        formula: "H–Pd(II)(Br)L₂",
        os: "Pd(+II) d⁸",
        vec: "16e⁻",
        stepToNext: { en: "Base-assisted reductive elimination (−HBr)", zh: "碱辅助还原消除 (−HBr)" },
        stepDelta: "OS −2 · VEC −2",
        inOut: { en: "Base + HBr → salt", zh: "碱中和 HBr 成盐" },
        explanation: {
          en: "The base (e.g. Et₃N, K₂CO₃) removes HBr, regenerating 14e Pd(0)L₂ — without base the cycle stalls at Pd(II).",
          zh: "碱（如 Et₃N、K₂CO₃）夺去 HBr，再生 14e Pd(0)L₂——没有碱，循环会停滞在 Pd(II)。",
        },
      },
    ],
  },
  ...ADDITIONAL_CYCLES,
];
