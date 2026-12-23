import type { BiText } from "../lib/i18n";

export type ReactionId =
  | "substitution"
  | "oxidative-addition"
  | "reductive-elimination"
  | "migratory-insertion"
  | "beta-hydride"
  | "hapticity" | "sigma-metathesis" | "transmetalation" | "alkene-insertion";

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
  /** If present, the central snapshot is an intermediate between two barriers. */
  well?: [number, number]; // intermediate and second TS in schematic units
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
      en: "An entering ligand replaces a departing one. Saturated 18e complexes often react dissociatively (18e → 16e intermediate → 18e); unsaturated 16e square-planar complexes often react associatively (16e → 18e → 16e).",
      zh: "新配体取代原配位球中的配体。饱和 18e 配合物常走解离机理（18e → 16e 中间体 → 18e）；不饱和 16e 平面四方配合物常走缔合机理（16e → 18e → 16e）。",
    },
    stereoelectronicRule: {
      en: "18e prefers D (dissociative, rate = k[MLₙ]); 16e prefers A (associative, rate = k[MLₙ][L′]).",
      zh: "18e 偏好解离机理 D（一级动力学）；16e 偏好缔合机理 A（二级动力学）。",
    },
    energyProfile: [32, 74, 24],
    well: [48, 60],
    barrierLabel: "D pathway",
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
        label: { en: "16e intermediate", zh: "16e 中间体" },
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
      en: "This mononuclear two-electron path requires access to a higher oxidation state. Concerted H₂ activation can give cis hydrides.",
      zh: "这条单核双电子路径要求金属能升高两个氧化态单位。协同活化 H₂ 可得到顺位氢负配体。",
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
        label: { en: "Three-centre TS ‡", zh: "三中心过渡态 ‡" },
        species: "[LₙIr···(η²-H₂)]‡",
        os: "Ir(+I→III)",
        dCount: "d⁸→d⁶",
        cn: "CN 4→6",
        vec: "16→18e",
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
      en: "The two coupling partners are cis in this concerted square-planar example. Ligand bulk and bite angle can affect the barrier.",
      zh: "在这个平面四方协同偶联实例中，两个待偶联基团互为顺位。配体位阻与咬合角可改变能垒。",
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
        cn: "CN 4→2",
        vec: "16→14e",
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
        cn: "CN 6→5",
        vec: "18→16e",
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
        cn: "CN 4→5",
        vec: "16→18e",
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
    name: { en: "Hapticity change", zh: "哈普托数变化（环滑移）" },
    short: "η⁵-Cp ⇄ η³-Cp (+2e buffer)",
    deltaBadge: "ΔOS 0 · Electron Buffer",
    exampleEquation: "(η⁵-Cp)Rh(CO)₂ + PR₃ → (η³-Cp)Rh(CO)₂(PR₃) → (η⁵-Cp)Rh(CO)(PR₃) + CO",
    desc: {
      en: "Polyhapto π-ligands like Cp (or indenyl!) can slip laterally from η⁵ (6e) to η³ (4e), temporarily freeing 2 electrons of valence capacity so an 18e complex can undergo associative substitution without breaking the 18e rule!",
      zh: "Cp（尤其是茚基！）等多中心 π 配体可由 η⁵ (6e) 侧滑为 η³ (4e)，临时腾出 2 电子价层容量，使 18e 配合物在不违反 18 电子规则的前提下走缔合取代路径！",
    },
    stereoelectronicRule: {
      en: "In an indenyl ligand, the fused six-membered ring gains aromatic stabilisation upon slipping. The rate enhancement depends on the complex and pathway.",
      zh: "茚基效应与滑移时稠合六元环获得芳香稳定化有关。具体加速幅度取决于配合物和反应路径。",
    },
    energyProfile: [30, 68, 22],
    well: [41, 56],
    barrierLabel: "η⁵ ⇄ η³",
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
        label: { en: "η³ adduct", zh: "η³ 环滑移加合物" },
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
  {
    id: "sigma-metathesis", code: "07",
    name: { en: "σ-Bond metathesis", zh: "σ 键复分解" },
    short: "Zr–R + H–H → Zr–H + R–H", deltaBadge: "ΔOS 0 · Δe 0",
    exampleEquation: "[Cp₂Zr–R]⁺ + H₂ → [Cp₂Zr–H]⁺ + R–H",
    desc: { en: "An early d⁰ metal can exchange partners through a four-centre arrangement without a formal Zr(VI) dihydride. Counterion and agostic contacts are omitted.",
      zh: "早过渡 d⁰ 金属能通过四中心排列交换成键伙伴，无需经过形式 Zr(VI) 二氢化物。模型省略反离子与抓氢接触。" },
    stereoelectronicRule: { en: "Follow both H atoms. One joins R and the other replaces the X-type alkyl on Zr. Each Cp cap counts as one site in this sketch.",
      zh: "跟踪两个氢原子。一个与 R 成键，另一个替代锆上的 X 型烷基。此图把每个 Cp 环视为一个配位面。" },
    energyProfile: [29, 81, 18], barrierLabel: "Zr·R·H·H",
    stages: [
      { label: { en: "Zr alkyl", zh: "烷基锆" }, species: "[Cp₂ZrR]⁺ + H₂", os: "Zr(+IV)", dCount: "d⁰", cn: "2 Cp + 1", vec: "14e⁻",
        caption: { en: "Two Cp⁻ and one R⁻ balance Zr(IV) to give a cation. H₂ approaches the Zr–C bond.",
          zh: "两个 Cp⁻ 和一个 R⁻ 与 Zr(IV) 构成阳离子。H₂ 靠近 Zr–C 键。" } },
      { label: { en: "Four centres ‡", zh: "四中心过渡态 ‡" }, species: "[Zr···R···H···H]‡", os: "Zr(+IV)", dCount: "d⁰", cn: "4-centre", vec: "—",
        caption: { en: "The Zr–R and H–H contacts lengthen as R–H and Zr–H form. Dashed bonds have no unique integer electron count.",
          zh: "Zr–R 与 H–H 拉长，同时形成 R–H 与 Zr–H。虚线代表部分成键，此时不指定整数电子总数。" } },
      { label: { en: "Zr hydride", zh: "氢化锆" }, species: "[Cp₂ZrH]⁺ + RH", os: "Zr(+IV)", dCount: "d⁰", cn: "2 Cp + 1", vec: "14e⁻",
        caption: { en: "For a growing polymer chain, RH is the terminated chain. The hydride can initiate a new insertion sequence.",
          zh: "若 R 为增长中的聚合物链，RH 就是终止增长的链。金属氢化物可开始新一轮插入。" } },
    ],
  },
  {
    id: "transmetalation", code: "08",
    name: { en: "Transmetalation", zh: "转金属化" },
    short: "Pd–OH + B–Ar′ → Pd–Ar′ + B–OH", deltaBadge: "ΔOS 0 · Δe 0",
    exampleEquation: "L₂Pd(Ar)OH + Ar′B(OH)₂ → L₂Pd(Ar)Ar′ + B(OH)₃",
    desc: { en: "One Suzuki–Miyaura pathway transfers Ar′ from boron via a Pd–O–B linkage. Boronate speciation and base can change the path.",
      zh: "铃木–宫浦偶联的一条路径通过 Pd–O–B 连接将 Ar′ 从硼转给钯。硼酸盐的形态与碱会影响具体路径。" },
    stereoelectronicRule: { en: "Track the C–B and Pd–O bonds together. The product shown has cis aryl groups positioned for C–C coupling.",
      zh: "同时跟踪 C–B 与 Pd–O 键。图示产物的两个芳基互为顺位，适合下一步 C–C 偶联。" },
    energyProfile: [34, 75, 21], barrierLabel: "Pd·O·B·C",
    stages: [
      { label: { en: "Hydroxo Pd", zh: "羟基钯" }, species: "L₂Pd(Ar)OH + Ar′B(OH)₂", os: "Pd(+II)", dCount: "d⁸", cn: "CN 4", vec: "16e⁻",
        caption: { en: "The first aryl is already on Pd. The oxygen on Pd–OH can engage the Lewis-acidic boron of the second partner.",
          zh: "第一个芳基已经在钯上。Pd–OH 的氧可与另一组分中作为路易斯酸的硼结合。" } },
      { label: { en: "Aryl transfer ‡", zh: "芳基转移 ‡" }, species: "[Pd···OH···B···Ar′]‡", os: "Pd(+II)", dCount: "d⁸", cn: "—", vec: "—",
        caption: { en: "A schematic transfer through a connected Pd–O–B unit trades a B–C bond for a Pd–C bond. L₂ and the first aryl are spectators.",
          zh: "图示通过 Pd–O–B 相连的片段进行转移，以 Pd–C 键替换 B–C 键。L₂ 和第一个芳基保持配位。" } },
      { label: { en: "Diaryl Pd", zh: "二芳基钯" }, species: "cis-L₂Pd(Ar)Ar′ + B(OH)₃", os: "Pd(+II)", dCount: "d⁸", cn: "CN 4", vec: "16e⁻",
        caption: { en: "An X-type aryl has replaced X-type OH. The two aryl groups still have no direct C–C bond until reductive elimination.",
          zh: "X 型芳基替换了 X 型羟基。两个芳基尚未彼此成键，联芳键要到还原消除时才形成。" } },
    ],
  },
  {
    id: "alkene-insertion", code: "09",
    name: { en: "1,2-Alkene insertion", zh: "烯烃 1,2-插入" },
    short: "M–H + η²-C₂H₄ → M–CH₂CH₃", deltaBadge: "ΔOS 0 · Δe −2",
    exampleEquation: "HCo(CO)₃(η²-C₂H₄) → (CO)₃Co–CH₂CH₃",
    desc: { en: "The metal and hydrogen add to adjacent alkene carbons. Compare the acyl-forming CO insertion, where both new contacts involve the same carbon.",
      zh: "金属与氢分别加到烯烃相邻的两个碳上。对照生成酰基的 CO 插入，后者的两个连接落在同一个碳上。" },
    stereoelectronicRule: { en: "A cis hydride and coordinated alkene can align for syn addition. A substituted alkene offers two orientations, so the alkyl need not be linear.",
      zh: "顺位氢负配体与配位烯烃可排列成同面加成的几何构型。取代烯烃存在两种取向，所得烷基也可能带支链。" },
    energyProfile: [30, 66, 36], barrierLabel: "syn",
    stages: [
      { label: { en: "π adduct", zh: "π 加合物" }, species: "HCo(CO)₃(η²-C₂H₄)", os: "Co(+I)", dCount: "d⁸", cn: "5 sites", vec: "18e⁻",
        caption: { en: "The η²-alkene is a single L donor next to the hydride. Three spectator CO ligands remain attached.",
          zh: "η²-烯烃在氢负配体旁占一个 L 型配位点。另三个 CO 始终保持配位。" } },
      { label: { en: "Syn transfer ‡", zh: "同面迁移 ‡" }, species: "[Co···H···C···C]‡", os: "Co(+I)", dCount: "d⁸", cn: "5→4", vec: "18→16e",
        caption: { en: "As the π bond is consumed, Co–H weakens, one C–H bond forms, and the other carbon acquires a Co–C σ bond.",
          zh: "π 键消耗时，Co–H 逐渐断裂。一个碳形成 C–H 键，另一个碳与钴形成 Co–C σ 键。" } },
      { label: { en: "Ethyl", zh: "乙基" }, species: "EtCo(CO)₃", os: "Co(+I)", dCount: "d⁸", cn: "4 sites", vec: "16e⁻",
        caption: { en: "One alkyl X donor replaces L + X. A new CO can bind or a suitably oriented β-H can reverse the step.",
          zh: "一个烷基 X 给体取代原本的 L + X。随后可配位新的 CO，也可以通过合适取向的 β-H 逆转这一步。" } },
    ],
  },
];
