import type { BiText } from "../lib/i18n";

export type ReactionId =
  | "substitution"
  | "oxidative-addition"
  | "reductive-elimination"
  | "migratory-insertion"
  | "beta-hydride"
  | "hapticity";

export type ReactionStageMetrics = {
  label: BiText;
  species: string;
  os: string;
  dCount: string;
  cn: string;
  vec: string;
  caption: BiText;
};

export type ReactionDef = {
  id: ReactionId;
  code: string;
  name: BiText;
  short: string;
  deltaBadge: string;
  exampleEquation: string;
  desc: BiText;
  stereoelectronicRule: BiText;
  /** Energy levels (normalized 0..100, higher = higher free energy) for [reactant, ts, product] */
  energyProfile: [number, number, number];
  barrierLabel: string;
  stages: [ReactionStageMetrics, ReactionStageMetrics, ReactionStageMetrics];
};

export const REACTIONS: ReactionDef[] = [
  {
    id: "substitution",
    code: "01",
    name: { en: "Ligand substitution", zh: "配体取代" },
    short: "M–L + L′ → M–L′ + L",
    deltaBadge: "ΔOS 0 · ΔCN 0 · Δe 0",
    exampleEquation: "Cr(CO)₆ + PPh₃ ⇄ Cr(CO)₅(PPh₃) + CO",
    desc: {
      en: "An entering ligand replaces a departing one. Saturated 18e complexes proceed dissociatively (18e → 16e intermediate → 18e); unsaturated 16e square-planar complexes react associatively (16e → 18e → 16e).",
      zh: "新配体取代原配位球中的配体。饱和 18e 配合物走解离机理（18e → 16e 中间体 → 18e）；不饱和 16e 平面四方配合物则走缔合机理（16e → 18e → 16e）。",
    },
    stereoelectronicRule: {
      en: "18e prefers D (dissociative, rate = k[MLₙ]); 16e prefers A (associative, rate = k[MLₙ][L′]).",
      zh: "18e 偏好解离机理 D（一级动力学）；16e 偏好缔合机理 A（二级动力学）。",
    },
    energyProfile: [32, 74, 24],
    barrierLabel: "ΔG‡ (D-pathway)",
    stages: [
      {
        label: { en: "Reactants", zh: "反应物" },
        species: "Cr(CO)₆ + PPh₃",
        os: "Cr(0)",
        dCount: "d⁶",
        cn: "CN 6",
        vec: "18e⁻",
        caption: {
          en: "Coordinatively saturated 18e octahedral Cr(CO)₆ cannot accept PPh₃ until one CO dissociates.",
          zh: "配位饱和的 18e 八面体 Cr(CO)₆ 需先解离一个 CO 才能接纳 PPh₃。",
        },
      },
      {
        label: { en: "16e Intermediate ‡", zh: "16e 活性中间体 ‡" },
        species: "[Cr(CO)₅] + CO + PPh₃",
        os: "Cr(0)",
        dCount: "d⁶",
        cn: "CN 5",
        vec: "16e⁻",
        caption: {
          en: "CO departs to expose an empty square-pyramidal coordination site; incoming PPh₃ approaches.",
          zh: "CO 离去暴露出四方锥配位空位，进入配体 PPh₃ 顺势靠近金属中心。",
        },
      },
      {
        label: { en: "Product", zh: "产物" },
        species: "Cr(CO)₅(PPh₃) + CO",
        os: "Cr(0)",
        dCount: "d⁶",
        cn: "CN 6",
        vec: "18e⁻",
        caption: {
          en: "PPh₃ binds to restore the 18e shell. Oxidation state, d-count, and electron count return unchanged.",
          zh: "PPh₃ 配位恢复 18e 闭壳层；氧化态、d 电子数与总电子数均净变化为零。",
        },
      },
    ],
  },
  {
    id: "oxidative-addition",
    code: "02",
    name: { en: "Oxidative addition", zh: "氧化加成" },
    short: "M + A—B → A—M—B",
    deltaBadge: "ΔOS +2 · ΔCN +2 · Δe +2",
    exampleEquation: "trans-IrCl(CO)(PPh₃)₂ + H₂ → IrH₂Cl(CO)(PPh₃)₂",
    desc: {
      en: "An electron-rich, coordinatively unsaturated metal cleaves an A–B σ bond and forms two new M–A and M–B σ bonds. Metal oxidation state, coordination number, and electron count all increase by +2.",
      zh: "富电子且配位不饱和的金属中心切断 A–B σ 键，生成两条新的 M–A 与 M–B σ 键。金属氧化态、配位数与总电子数同时增加 +2。",
    },
    stereoelectronicRule: {
      en: "Requires ≤16e metal with accessible M⁺² state; nonpolar H₂ / C–H adds concertedly (cis).",
      zh: "要求金属 ≤16e 且具备稳定高两价态；非极性 H₂ / C–H 走协同三中心顺式加成。",
    },
    energyProfile: [42, 76, 18],
    barrierLabel: "3-center cis TS ‡",
    stages: [
      {
        label: { en: "Reactants", zh: "反应物" },
        species: "Ir(I)Cl(CO)L₂ + H₂",
        os: "Ir(+I)",
        dCount: "d⁸",
        cn: "CN 4",
        vec: "16e⁻",
        caption: {
          en: "Electron-rich 16e square-planar Vaska’s complex presents a filled dz² HOMO to incoming H₂.",
          zh: "富电子 16e 平面四方瓦斯卡配合物以全满 dz² 轨道迎向靠近的 H₂ 分子。",
        },
      },
      {
        label: { en: "3-Center σ-Complex ‡", zh: "三中心 σ 配合物 ‡" },
        species: "[LₙIr···(η²-H₂)]‡",
        os: "Ir(+I→III)",
        dCount: "d⁸→d⁶",
        cn: "CN 5‡",
        vec: "18e‡",
        caption: {
          en: "Synergic H₂(σ) → Ir donation and Ir(dπ) → σ*(H–H) backbonding stretches and cleaves H–H while folding ligands back.",
          zh: "H₂(σ) → Ir 给电子与 Ir(dπ) → σ*(H–H) 返馈协同拉长并切断 H–H 键，同时原配体向后折叠。",
        },
      },
      {
        label: { en: "Product", zh: "产物" },
        species: "cis-Ir(III)H₂Cl(CO)L₂",
        os: "Ir(+III)",
        dCount: "d⁶",
        cn: "CN 6",
        vec: "18e⁻",
        caption: {
          en: "18e octahedral Ir(III) dihydride forms with cis-H ligands; ν(CO) jumps from 1967 to 2046 cm⁻¹.",
          zh: "生成顺式 18e 八面体 Ir(III) 二氢化物；ν(CO) 由 1967 跃升至 2046 cm⁻¹。",
        },
      },
    ],
  },
  {
    id: "reductive-elimination",
    code: "03",
    name: { en: "Reductive elimination", zh: "还原消除" },
    short: "A—M—B → M + A—B",
    deltaBadge: "ΔOS −2 · ΔCN −2 · Δe −2",
    exampleEquation: "cis-Pd(CH₃)(Ar)(PPh₃)₂ → Pd(PPh₃)₂ + Ar–CH₃",
    desc: {
      en: "The microscopic reverse of oxidative addition—and the product-releasing finale of cross-coupling catalysis! Two cis ligands couple to form an A–B bond while reducing the metal by 2 units.",
      zh: "氧化加成的微观逆过程，也是交叉偶联催化中释放产物的关键终步！两个顺位配体偶联成 A–B 键，同时金属氧化态、配位数与电子数均减少 2。",
    },
    stereoelectronicRule: {
      en: "Strictly requires cis geometry! Accelerated by electron-poor metals and bulky wide-bite-angle phosphines.",
      zh: "严格要求顺式构型！缺电子金属中心与大位阻/宽咬合角膦配体可显著加速消除。",
    },
    energyProfile: [50, 78, 16],
    barrierLabel: "C–C coupling TS ‡",
    stages: [
      {
        label: { en: "Reactants", zh: "反应物" },
        species: "cis-Pd(II)(Me)(Ar)L₂",
        os: "Pd(+II)",
        dCount: "d⁸",
        cn: "CN 4",
        vec: "16e⁻",
        caption: {
          en: "Methyl and aryl groups sit cis on square-planar Pd(II), pre-organized for orbital overlap.",
          zh: "甲基与芳基处于平面四方 Pd(II) 的顺位，已做好成键轨道重叠的几何预组织。",
        },
      },
      {
        label: { en: "Concerted Coupling ‡", zh: "协同偶联过渡态 ‡" },
        species: "[L₂Pd···(Me—Ar)]‡",
        os: "Pd(+II→0)",
        dCount: "d⁸→d¹⁰",
        cn: "CN 3‡",
        vec: "16e‡",
        caption: {
          en: "C–C σ bond builds smoothly as both Pd–C bonds cleave simultaneously, returning two electrons to Pd.",
          zh: "C–C σ 键逐步建立，两条 Pd–C 键同步断裂并将一对电子归还给钯中心。",
        },
      },
      {
        label: { en: "Product", zh: "产物" },
        species: "Pd(0)L₂ + Ar–CH₃",
        os: "Pd(0)",
        dCount: "d¹⁰",
        cn: "CN 2",
        vec: "14e⁻",
        caption: {
          en: "Organic C–C product departs; active 14e d¹⁰ Pd(0) catalyst is regenerated for the next turnover.",
          zh: "目标偶联产物离去，高活性 14e d¹⁰ Pd(0) 催化剂得以再生并进入下一轮循环。",
        },
      },
    ],
  },
  {
    id: "migratory-insertion",
    code: "04",
    name: { en: "Migratory insertion", zh: "迁移插入" },
    short: "M—R + CO → M—C(O)R",
    deltaBadge: "ΔOS 0 · ΔCN −1 · Δe −2",
    exampleEquation: "CH₃–Mn(CO)₅ → [CH₃C(O)–Mn(CO)₄] + L → CH₃C(O)–Mn(CO)₄L",
    desc: {
      en: "An anionic cis ligand (R or H) migrates intramolecularly onto an adjacent coordinated unsaturated ligand (CO or alkene). The migrating group moves—opening a vacant coordination site with zero oxidation state change.",
      zh: "顺位阴离子配体（R 或 H）分子内迁移至邻近配位的不饱和配体（CO 或烯烃）上。实质是烷基迁移而非 CO 插入，腾出一个配位空位且金属氧化态不变。",
    },
    stereoelectronicRule: {
      en: "1,1-insertion for CO (cis required); 1,2-syn-insertion for alkenes (coplanar M–H/C=C required).",
      zh: "CO 发生 1,1-迁移插入（需顺位）；烯烃发生 1,2-顺式插入（需四元环共平面）。",
    },
    energyProfile: [38, 72, 28],
    barrierLabel: "1,1-migration TS ‡",
    stages: [
      {
        label: { en: "Reactants", zh: "反应物" },
        species: "CH₃–Mn(CO)₅",
        os: "Mn(+I)",
        dCount: "d⁶",
        cn: "CN 6",
        vec: "18e⁻",
        caption: {
          en: "Methyl sits cis to four CO ligands on 18e octahedral Mn(I). ¹³CO labeling proves CH₃ migrates onto CO.",
          zh: "甲基与四个 CO 处于 18e 八面体 Mn(I) 顺位；¹³CO 同位素标记证明是 CH₃ 迁移至 CO。",
        },
      },
      {
        label: { en: "Migration TS ‡", zh: "三中心迁移态 ‡" },
        species: "[(CO)₄Mn(η²-C(O)···CH₃)]‡",
        os: "Mn(+I)",
        dCount: "d⁶",
        cn: "CN 5‡",
        vec: "16e‡",
        caption: {
          en: "CH₃ swings smoothly across onto the adjacent carbonyl carbon, forming the new C–C acyl bond.",
          zh: "甲基顺畅摆移至邻位羰基碳上，构建新的酰基 C–C 键并在原位腾出空位。",
        },
      },
      {
        label: { en: "Acyl Intermediate", zh: "酰基空位中间体" },
        species: "CH₃C(O)–Mn(CO)₄ (□)",
        os: "Mn(+I)",
        dCount: "d⁶",
        cn: "CN 5",
        vec: "16e⁻",
        caption: {
          en: "A 16e acyl complex with an open coordination site (□) ready to trap an incoming ligand L.",
          zh: "形成含配位空位 (□) 的 16e 酰基中间体，随时可被外来配体 L 捕获回到 18e。",
        },
      },
    ],
  },
  {
    id: "beta-hydride",
    code: "05",
    name: { en: "β-Hydride elimination", zh: "β-氢消除" },
    short: "M—CH₂CH₃ → M—H + C=C",
    deltaBadge: "ΔOS 0 · ΔCN +1 · Δe +2",
    exampleEquation: "LₙM–CH₂CH₃ → LₙM(H)(η²-C₂H₄)",
    desc: {
      en: "The microscopic reverse of 1,2-alkene insertion. A β-hydrogen on an alkyl chain transfers to an empty cis coordination site on the metal via a syn-coplanar 4-center agostic transition state, releasing an alkene.",
      zh: "烯烃 1,2-迁移插入的微观逆过程。烷基链上的 β-氢经由顺式共平面四中心抓氢过渡态转移至金属顺位空轨道，同时形成配位烯烃。",
    },
    stereoelectronicRule: {
      en: "Requires: (1) β-H present, (2) syn-coplanar M–C–C–H dihedral ≈ 0°, (3) vacant cis site (≤16e).",
      zh: "三项必备条件：① 存在 β-H；② M–C–C–H 顺式共平面；③ 金属具顺位空轨道（≤16e）。",
    },
    energyProfile: [44, 70, 26],
    barrierLabel: "Syn 4-center agostic ‡",
    stages: [
      {
        label: { en: "Unsaturated Alkyl", zh: "不饱和烷基配合物" },
        species: "LₙM–CH₂CH₃ (□)",
        os: "M(+II)",
        dCount: "d⁸",
        cn: "CN 4",
        vec: "16e⁻",
        caption: {
          en: "16e metal ethyl complex with an open cis coordination orbital adjacent to the β-C–H bond.",
          zh: "16e 金属乙基配合物在 β-C–H 键旁存在配位空位，准备发生 β-抓氢相互作用。",
        },
      },
      {
        label: { en: "Agostic 4-Center ‡", zh: "四中心抓氢态 ‡" },
        species: "[LₙM···H···CH₂=CH₂]‡",
        os: "M(+II)",
        dCount: "d⁸",
        cn: "CN 5‡",
        vec: "18e‡",
        caption: {
          en: "M–Cα–Cβ–H locks into a 0° syn-coplanar ring as Cβ–H breaks and M–H + C=C π bond build in concert.",
          zh: "M–Cα–Cβ–H 锁定为 0° 顺式共平面四元环，Cβ–H 断裂与 M–H、C=C π 键形成同步发生。",
        },
      },
      {
        label: { en: "Hydride-Alkene", zh: "氢负-烯烃配合物" },
        species: "LₙM(H)(η²-C₂H₄)",
        os: "M(+II)",
        dCount: "d⁸",
        cn: "CN 5",
        vec: "18e⁻",
        caption: {
          en: "18e hydride-alkene complex forms with unchanged metal oxidation state; alkene can now dissociate.",
          zh: "生成 18e 氢负-烯烃配合物，金属氧化态不变；随后烯烃可解离完成消除。",
        },
      },
    ],
  },
  {
    id: "hapticity",
    code: "06",
    name: { en: "Hapticity change", zh: "多齿度变化（环滑移）" },
    short: "η⁵-Cp ⇄ η³-Cp (+2e buffer)",
    deltaBadge: "ΔOS 0 · Electron Buffer",
    exampleEquation: "(η⁵-Cp)Rh(CO)₂ + PR₃ → (η³-Cp)Rh(CO)₂(PR₃) → (η⁵-Cp)Rh(CO)(PR₃) + CO",
    desc: {
      en: "Polyhapto π-ligands like Cp (or indenyl!) can slip laterally from η⁵ (6e) to η³ (4e), temporarily freeing 2 electrons of valence capacity so an 18e complex can undergo associative substitution without breaking the 18e rule!",
      zh: "Cp（尤其是茚基！）等多齿 π 配体可由 η⁵ (6e) 侧滑为 η³ (4e)，临时腾出 2 电子价层容量，使 18e 配合物在不违反 18 电子规则的前提下走缔合取代路径！",
    },
    stereoelectronicRule: {
      en: "Indenyl effect: fusing a benzene ring to Cp speeds ring slippage by ~10⁸× via restored aromaticity!",
      zh: "茚基效应：Cp 稠合苯环后，η³ 滑移恢复苯环芳香性，使取代速率暴增约 10⁸ 倍！",
    },
    energyProfile: [30, 68, 22],
    barrierLabel: "η⁵ → η³ Ring-Slip ‡",
    stages: [
      {
        label: { en: "η⁵-Cp Complex", zh: "η⁵-Cp 配合物" },
        species: "(η⁵-Cp)Rh(CO)₂ + L",
        os: "Rh(+I)",
        dCount: "d⁸",
        cn: "η⁵ + 2",
        vec: "18e⁻",
        caption: {
          en: "18e Rh(I) dicarbonyl is electronically saturated while all five Cp carbons coordinate symmetrically.",
          zh: "18e Rh(I) 二羰基配合物处于电子饱和态，Cp 环五个碳原子对称配位。",
        },
      },
      {
        label: { en: "η³-Slipped Adduct ‡", zh: "η³ 环滑移加合物 ‡" },
        species: "(η³-Cp)Rh(CO)₂(L)",
        os: "Rh(+I)",
        dCount: "d⁸",
        cn: "η³ + 3",
        vec: "18e⁻",
        caption: {
          en: "Cp ring slips sideways so 2 carbons fold away as an uncoordinated alkene (−2e), letting L bind (+2e) while staying 18e!",
          zh: "Cp 环侧向滑移弯折使两个碳脱离配位 (−2e)，同时接纳 L 配位 (+2e)，全程维持 18e！",
        },
      },
      {
        label: { en: "Substituted η⁵", zh: "恢复 η⁵ 产物" },
        species: "(η⁵-Cp)Rh(CO)(L) + CO",
        os: "Rh(+I)",
        dCount: "d⁸",
        cn: "η⁵ + 2",
        vec: "18e⁻",
        caption: {
          en: "One CO departs and the Cp ring snaps back to aromatic η⁵ coordination, completing fast substitution.",
          zh: "一分子 CO 离去，Cp 环回弹恢复芳香性 η⁵ 配位，高效完成配体取代。",
        },
      },
    ],
  },
];
