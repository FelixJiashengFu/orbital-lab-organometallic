import { COMPARISON_COMPLEXES } from "./comparisonComplexes.ts";
import type { LigandEntry } from "../lib/chemistry";
import type { BiText } from "../lib/i18n";

export type ComplexCategory =
  | "all"
  | "metallocene"
  | "carbonyl"
  | "catalyst"
  | "pi-carbene"
  | "coordination";

export type LigandVisualKind =
  | "cp"
  | "benzene"
  | "co"
  | "mu-co"
  | "alkene"
  | "phosphine"
  | "halide"
  | "nhc"
  | "alkylidene"
  | "fischer-carbene"
  | "imido"
  | "alkoxide"
  | "cyanide" | "hydride" | "aqua" | "methyl";

export type LigandSpec3D = {
  kind: LigandVisualKind;
  label: string;
  /** Direction or anchor position relative to parent metal center */
  pos: [number, number, number];
  /** Optional index of parent metal (0 or 1 for dinuclear complexes) */
  metalIndex?: number;
  /** Optional secondary metal index for bridging ligands */
  bridgeMetalIndex?: number;
  /** Optional custom ring tilt normal for bent metallocenes */
  normal?: [number, number, number];
  /** Optional ring twist rotation in radians */
  twist?: number;
  /** Optional accent color override (e.g. Cl green, Br brown) */
  color?: string;
};

export type DLevel = {
  label: string;
  energy: number; // 0 (bottom) to 100 (top)
  electrons: 0 | 1 | 2;
  orbitals: number; // degeneracy 1, 2, or 3
  occupancy?: (0 | 1 | 2)[]; // for partially filled degenerate sets
};

export type ComplexDef = {
  id: string;
  name: BiText;
  formula: string;
  category: Exclude<ComplexCategory, "all">;
  metal: string;
  metalColor: string;
  pointGroup: string;
  geometry: BiText;
  oxidation: string;
  dCount: string;
  electrons: number;
  perMetal?: boolean;
  donors: BiText;
  note: BiText;
  highlight: BiText;
  spectroscopy: BiText;
  ionicBreakdown: BiText;
  neutralBreakdown: BiText;
  dSplittingTitle: BiText;
  dLevels: DLevel[];
  /** Metal center coordinates (1 for mononuclear, 2 for dinuclear) */
  metals: { symbol: string; pos: [number, number, number]; color?: string }[];
  metalMetalBond?: [number, number];
  ligands3D: LigandSpec3D[];
  /** Optional special animation/isomer capability */
  feature?: "berry" | "co2-isomer" | "staggered-eclipsed" | "dcd-orbitals";
  /** Preset for loading into the Electron Counting Sandbox */
  countPreset: {
    metal: string;
    charge: number;
    metalMetalBonds: number;
    ligands: LigandEntry[];
  };
};

export const COMPLEXES: ComplexDef[] = [
  {
    id: "ferrocene",
    name: { en: "Ferrocene", zh: "二茂铁" },
    formula: "Fe(η⁵-C₅H₅)₂",
    category: "metallocene",
    metal: "Fe",
    metalColor: "#ee714c",
    pointGroup: "D₅d / D₅h",
    geometry: { en: "Sandwich (metallocene)", zh: "夹心型（茂金属）" },
    oxidation: "+II",
    dCount: "d⁶",
    electrons: 18,
    donors: { en: "2 × η⁵-Cp⁻ (6e each)", zh: "2 × η⁵-Cp⁻（各 6e）" },
    note: {
      en: "The archetypal sandwich complex that launched modern organometallic chemistry (1973 Nobel Prize). Two aromatic 6π cyclopentadienyl rings cradle Fe²⁺ with virtually free ring rotation.",
      zh: "开创现代有机金属化学的典范夹心化合物（1973 年诺贝尔化学奖）。两个 6π 芳香环戊二烯基环上下夹持 Fe²⁺，环间旋转势垒极低。",
    },
    highlight: {
      en: "Fe–C = 2.06 Å · Fe–centroid = 1.66 Å · Ring rotation barrier ≈ 4 kJ/mol",
      zh: "Fe–C 键长 2.06 Å · 铁至环中心 1.66 Å · 环旋转势垒仅约 4 kJ/mol",
    },
    spectroscopy: {
      en: "¹H NMR: single sharp singlet at δ 4.15 ppm (all 10 H equivalent)",
      zh: "¹H NMR：δ 4.15 ppm 处呈现单一尖锐单峰（10 个氢完全等价）",
    },
    ionicBreakdown: {
      en: "Fe(+II) d⁶ (6e) + 2 × Cp⁻ (12e) = 18e⁻",
      zh: "Fe(+II) d⁶ (6e) + 2 × Cp⁻ (12e) = 18e⁻",
    },
    neutralBreakdown: {
      en: "Fe (group 8) + 2 × Cp• (10e) = 18e⁻",
      zh: "Fe（第 8 族，8e）+ 2 × Cp• (10e) = 18e⁻",
    },
    dSplittingTitle: { en: "Sandwich MO d-set", zh: "夹心构型 d 轨道能级" },
    dLevels: [
      { label: "e₁g* (dxz, dyz)", energy: 84, electrons: 0, orbitals: 2 },
      { label: "a₁g (dz²)", energy: 36, electrons: 2, orbitals: 1 },
      { label: "e₂g (dx²-y², dxy)", energy: 20, electrons: 2, orbitals: 2 },
    ],
    metals: [{ symbol: "Fe", pos: [0, 0, 0] }],
    ligands3D: [
      { kind: "cp", label: "η⁵-C₅H₅", pos: [0, 1.42, 0], normal: [0, 1, 0], twist: 0 },
      { kind: "cp", label: "η⁵-C₅H₅", pos: [0, -1.42, 0], normal: [0, -1, 0], twist: Math.PI / 5 },
    ],
    feature: "staggered-eclipsed",
    countPreset: {
      metal: "Fe",
      charge: 0,
      metalMetalBonds: 0,
      ligands: [{ id: "Cp", count: 2 }],
    },
  },
  {
    id: "zeise",
    name: { en: "Zeise’s salt", zh: "蔡斯盐" },
    formula: "K[PtCl₃(η²-C₂H₄)]·H₂O",
    category: "pi-carbene",
    metal: "Pt",
    metalColor: "#cbd5e1",
    pointGroup: "C₂v",
    geometry: { en: "Square planar (⊥ η²-alkene)", zh: "平面四方（垂直 η²-烯烃）" },
    oxidation: "+II",
    dCount: "d⁸",
    electrons: 16,
    donors: { en: "3 × Cl⁻ (6e) + η²-C₂H₄ (2e)", zh: "3 × Cl⁻ (6e) + η²-C₂H₄ (2e)" },
    note: {
      en: "Synthesized in 1827—the first organometallic π-complex. Ethylene binds side-on perpendicular to the PtCl₃ plane; Pt(dπ) → π*(C=C) backbonding elongates the C=C bond and bends hydrogens away from Pt.",
      zh: "1827 年合成的首个有机金属 π 配合物。乙烯以 η² 侧向垂直于 PtCl₃ 平面配位；Pt(dπ) → π*(C=C) 返馈成键使 C=C 键伸长、氢原子向背离铂的方向微弯。",
    },
    highlight: {
      en: "C=C lengthens 1.337 → 1.375 Å · H atoms bend back ~16° · Trans Pt–Cl elongated",
      zh: "C=C 键长由 1.337 增至 1.375 Å · H 原子外折约 16° · 反位 Pt–Cl 键显著拉长",
    },
    spectroscopy: {
      en: "C=C stretching shifts from about 1623 cm⁻¹ (free, Raman) to a lower frequency on coordination. The free symmetric stretch is IR forbidden.",
      zh: "游离乙烯的对称 C=C 伸缩约 1623 cm⁻¹，具有拉曼活性、红外禁阻。配位后该伸缩向低波数移动。",
    },
    ionicBreakdown: {
      en: "Pt(+II) d⁸ (8e) + 3 × Cl⁻ (6e) + C₂H₄ (2e) = 16e⁻",
      zh: "Pt(+II) d⁸ (8e) + 3 × Cl⁻ (6e) + C₂H₄ (2e) = 16e⁻",
    },
    neutralBreakdown: {
      en: "Pt (10e) + 1e (−1 charge) + 3 × Cl• (3e) + C₂H₄ (2e) = 16e⁻",
      zh: "Pt (10e) + 1e（负电荷）+ 3 × Cl• (3e) + C₂H₄ (2e) = 16e⁻",
    },
    dSplittingTitle: { en: "Square-planar d⁸ splitting", zh: "平面四方 d⁸ 分裂" },
    dLevels: [
      { label: "dx²-y² (empty)", energy: 90, electrons: 0, orbitals: 1 },
      { label: "dxy", energy: 46, electrons: 2, orbitals: 1 },
      { label: "dz²", energy: 30, electrons: 2, orbitals: 1 },
      { label: "dxz, dyz", energy: 14, electrons: 2, orbitals: 2 },
    ],
    metals: [{ symbol: "Pt", pos: [0, 0, 0] }],
    ligands3D: [
      { kind: "halide", label: "Cl", pos: [1.65, 0, 0], color: "#4ade80" },
      { kind: "halide", label: "Cl", pos: [-1.65, 0, 0], color: "#4ade80" },
      { kind: "halide", label: "Cl (trans)", pos: [0, 0, -1.75], color: "#4ade80" },
      { kind: "alkene", label: "η²-C₂H₄", pos: [0, 0, 1.62] },
    ],
    feature: "dcd-orbitals",
    countPreset: {
      metal: "Pt",
      charge: -1,
      metalMetalBonds: 0,
      ligands: [
        { id: "Cl", count: 3 },
        { id: "C2H4", count: 1 },
      ],
    },
  },
  {
    id: "vaska",
    name: { en: "Vaska’s complex", zh: "瓦斯卡配合物" },
    formula: "trans-IrCl(CO)(PPh₃)₂",
    category: "catalyst",
    metal: "Ir",
    metalColor: "#8cdac7",
    pointGroup: "C₂v",
    geometry: { en: "Square planar", zh: "平面四方" },
    oxidation: "+I",
    dCount: "d⁸",
    electrons: 16,
    donors: { en: "Cl⁻ (2e) + CO (2e) + 2 × PPh₃ (4e)", zh: "Cl⁻ (2e) + CO (2e) + 2 × PPh₃ (4e)" },
    note: {
      en: "A textbook 16e square-planar Ir(I) benchmark for oxidative addition. Its CO stretch acts as a built-in electronic voltmeter: oxidizing Ir(I) → Ir(III) reduces backbonding and shifts ν(CO) dramatically upward.",
      zh: "氧化加成研究的教科书级 16e 平面四方 Ir(I) 基准配合物。其 CO 伸缩频率犹如内置“电子传感器”：Ir(I) 氧化为 Ir(III) 后返馈减弱，ν(CO) 显著蓝移。",
    },
    highlight: {
      en: "Reversibly binds O₂ and H₂ · cis-addition converts 16e Ir(I) → 18e Ir(III) octahedral",
      zh: "可逆结合 O₂ 与 H₂ · 顺式氧化加成使 16e Ir(I) 变为 18e 八面体 Ir(III)",
    },
    spectroscopy: {
      en: "IR ν(CO) = 1967 cm⁻¹ → jumps to 2046 cm⁻¹ (+H₂) or 2075 cm⁻¹ (+Cl₂)",
      zh: "红外 ν(CO) = 1967 cm⁻¹ → 加成 H₂ 后升至 2046 cm⁻¹，加成 Cl₂ 升至 2075 cm⁻¹",
    },
    ionicBreakdown: {
      en: "Ir(+I) d⁸ (8e) + Cl⁻ (2e) + CO (2e) + 2 PPh₃ (4e) = 16e⁻",
      zh: "Ir(+I) d⁸ (8e) + Cl⁻ (2e) + CO (2e) + 2 PPh₃ (4e) = 16e⁻",
    },
    neutralBreakdown: {
      en: "Ir (group 9) + Cl• (1e) + CO (2e) + 2 PPh₃ (4e) = 16e⁻",
      zh: "Ir（第 9 族，9e）+ Cl• (1e) + CO (2e) + 2 PPh₃ (4e) = 16e⁻",
    },
    dSplittingTitle: { en: "Square-planar d⁸ splitting", zh: "平面四方 d⁸ 分裂" },
    dLevels: [
      { label: "dx²-y²", energy: 88, electrons: 0, orbitals: 1 },
      { label: "dxy", energy: 45, electrons: 2, orbitals: 1 },
      { label: "dz²", energy: 32, electrons: 2, orbitals: 1 },
      { label: "dxz, dyz", energy: 15, electrons: 2, orbitals: 2 },
    ],
    metals: [{ symbol: "Ir", pos: [0, 0, 0] }],
    ligands3D: [
      { kind: "phosphine", label: "PPh₃", pos: [1.75, 0, 0] },
      { kind: "phosphine", label: "PPh₃", pos: [-1.75, 0, 0] },
      { kind: "co", label: "CO", pos: [0, 0, 1.55] },
      { kind: "halide", label: "Cl", pos: [0, 0, -1.65], color: "#4ade80" },
    ],
    countPreset: {
      metal: "Ir",
      charge: 0,
      metalMetalBonds: 0,
      ligands: [
        { id: "Cl", count: 1 },
        { id: "CO", count: 1 },
        { id: "PR3", count: 2 },
      ],
    },
  },
  {
    id: "wilkinson",
    name: { en: "Wilkinson’s catalyst", zh: "威尔金森催化剂" },
    formula: "RhCl(PPh₃)₃",
    category: "catalyst",
    metal: "Rh",
    metalColor: "#e89cb5",
    pointGroup: "C₂v (distorted)",
    geometry: { en: "Square planar (slightly distorted)", zh: "微畸变平面四方" },
    oxidation: "+I",
    dCount: "d⁸",
    electrons: 16,
    donors: { en: "Cl⁻ (2e) + 3 × PPh₃ (6e)", zh: "Cl⁻ (2e) + 3 × PPh₃ (6e)" },
    note: {
      en: "The landmark homogeneous alkene hydrogenation catalyst. Bulky cis-PPh₃ ligands drive phosphine dissociation to form a reactive 14e [RhCl(PPh₃)₂] species that rapidly activates H₂.",
      zh: "均相烯烃催化加氢的里程碑催化剂。顺位大位阻 PPh₃ 促进膦配体解离，生成高活性 14e [RhCl(PPh₃)₂] 中间体以快速活化 H₂。",
    },
    highlight: {
      en: "True square-planar Rh(I) d⁸ geometry · Steric crowding (θ = 145°) accelerates PPh₃ loss",
      zh: "真实平面四方 Rh(I) d⁸ 构型 · 大锥角 (145°) 空间拥挤驱动 PPh₃ 解离",
    },
    spectroscopy: {
      en: "³¹P NMR: doublet of triplets (trans-P) & doublet of doublets (2 cis-P)",
      zh: "³¹P NMR：呈现两组特征磷裂分峰（1 个反位 P 与 2 个等价顺位 P）",
    },
    ionicBreakdown: {
      en: "Rh(+I) d⁸ (8e) + Cl⁻ (2e) + 3 × PPh₃ (6e) = 16e⁻",
      zh: "Rh(+I) d⁸ (8e) + Cl⁻ (2e) + 3 × PPh₃ (6e) = 16e⁻",
    },
    neutralBreakdown: {
      en: "Rh (group 9) + Cl• (1e) + 3 × PPh₃ (6e) = 16e⁻",
      zh: "Rh（第 9 族，9e）+ Cl• (1e) + 3 × PPh₃ (6e) = 16e⁻",
    },
    dSplittingTitle: { en: "Square-planar d⁸ splitting", zh: "平面四方 d⁸ 分裂" },
    dLevels: [
      { label: "dx²-y²", energy: 88, electrons: 0, orbitals: 1 },
      { label: "dxy", energy: 44, electrons: 2, orbitals: 1 },
      { label: "dz²", energy: 29, electrons: 2, orbitals: 1 },
      { label: "dxz, dyz", energy: 14, electrons: 2, orbitals: 2 },
    ],
    metals: [{ symbol: "Rh", pos: [0, 0, 0] }],
    ligands3D: [
      { kind: "phosphine", label: "PPh₃", pos: [1.75, 0.08, 0] },
      { kind: "phosphine", label: "PPh₃", pos: [-1.75, 0.08, 0] },
      { kind: "phosphine", label: "PPh₃", pos: [0, -0.1, 1.75] },
      { kind: "halide", label: "Cl", pos: [0, -0.06, -1.65], color: "#4ade80" },
    ],
    countPreset: {
      metal: "Rh",
      charge: 0,
      metalMetalBonds: 0,
      ligands: [
        { id: "Cl", count: 1 },
        { id: "PR3", count: 3 },
      ],
    },
  },
  {
    id: "mn2co10",
    name: { en: "Dimanganese decacarbonyl", zh: "十羰基二锰" },
    formula: "Mn₂(CO)₁₀",
    category: "carbonyl",
    metal: "Mn",
    metalColor: "#b6a7e8",
    pointGroup: "D₄d",
    geometry: { en: "Staggered bioctahedral (M–M bond)", zh: "交错双八面体（含金属–金属键）" },
    oxidation: "0",
    dCount: "d⁷",
    electrons: 18,
    perMetal: true,
    donors: { en: "5 × CO (10e) + Mn–Mn (1e) per Mn", zh: "每锰：5 × CO (10e) + Mn–Mn 单键 (1e)" },
    note: {
      en: "Each monomeric Mn(CO)₅ fragment is a 17e radical. Pairing two fragments through an unsupported Mn–Mn single bond (2.90 Å) satisfies the 18e rule at both Mn(0) centers in a staggered D₄d geometry.",
      zh: "单个 Mn(CO)₅ 片段为 17e 自由基。两个片段通过无桥配体支撑的 Mn–Mn 单键（2.90 Å）偶联，呈交错 D₄d 构型，使两个 Mn(0) 中心同时满足 18 电子规则。",
    },
    highlight: {
      en: "Unsupported Mn–Mn = 2.90 Å · Equatorial COs staggered by 45° to minimize repulsion",
      zh: "无桥 Mn–Mn 键长 2.90 Å · 两组赤道 CO 交错 45° 以减小空间排斥",
    },
    spectroscopy: {
      en: "IR ν(CO) = 2044, 2013, 1983 cm⁻¹ (terminal CO only; zero bridging bands)",
      zh: "红外 ν(CO) = 2044, 2013, 1983 cm⁻¹（全为端基羰基，无桥联吸收峰）",
    },
    ionicBreakdown: {
      en: "Per Mn: Mn(0) d⁷ (7e) + 5 × CO (10e) + 1 Mn–Mn bond (1e) = 18e⁻",
      zh: "单锰计：Mn(0) d⁷ (7e) + 5 × CO (10e) + 1 条 Mn–Mn 键 (1e) = 18e⁻",
    },
    neutralBreakdown: {
      en: "Per Mn: Mn (7e) + 5 × CO (10e) + 1 Mn–Mn bond (1e) = 18e⁻",
      zh: "单锰计：Mn (7e) + 5 × CO (10e) + 1 条 Mn–Mn 键 (1e) = 18e⁻",
    },
    dSplittingTitle: { en: "Octahedral-like d⁷ + σ(M–M)", zh: "类八面体 d⁷ + σ(M–M)" },
    dLevels: [
      { label: "σ*(Mn–Mn) / dx²-y²", energy: 85, electrons: 0, orbitals: 2 },
      { label: "σ(Mn–Mn) (dz²)", energy: 50, electrons: 2, orbitals: 1 },
      { label: "t₂g (dxy, dxz, dyz)", energy: 22, electrons: 2, orbitals: 3 },
    ],
    metals: [
      { symbol: "Mn", pos: [0, 1.15, 0] },
      { symbol: "Mn", pos: [0, -1.15, 0] },
    ],
    metalMetalBond: [0, 1],
    ligands3D: [
      // Top Mn(CO)5
      { kind: "co", label: "CO", pos: [0, 1.42, 0], metalIndex: 0 },
      { kind: "co", label: "CO", pos: [1.38, -0.08, 0], metalIndex: 0 },
      { kind: "co", label: "CO", pos: [-1.38, -0.08, 0], metalIndex: 0 },
      { kind: "co", label: "CO", pos: [0, -0.08, 1.38], metalIndex: 0 },
      { kind: "co", label: "CO", pos: [0, -0.08, -1.38], metalIndex: 0 },
      // Bottom Mn(CO)5 staggered by 45 deg
      { kind: "co", label: "CO", pos: [0, -1.42, 0], metalIndex: 1 },
      { kind: "co", label: "CO", pos: [0.98, 0.08, 0.98], metalIndex: 1 },
      { kind: "co", label: "CO", pos: [-0.98, 0.08, 0.98], metalIndex: 1 },
      { kind: "co", label: "CO", pos: [0.98, 0.08, -0.98], metalIndex: 1 },
      { kind: "co", label: "CO", pos: [-0.98, 0.08, -0.98], metalIndex: 1 },
    ],
    countPreset: {
      metal: "Mn",
      charge: 0,
      metalMetalBonds: 1,
      ligands: [{ id: "CO", count: 5 }],
    },
  },
  {
    id: "nico4",
    name: { en: "Nickel tetracarbonyl", zh: "四羰基镍" },
    formula: "Ni(CO)₄",
    category: "carbonyl",
    metal: "Ni",
    metalColor: "#e6b952",
    pointGroup: "T_d",
    geometry: { en: "Tetrahedral", zh: "正四面体" },
    oxidation: "0",
    dCount: "d¹⁰",
    electrons: 18,
    donors: { en: "4 × CO (8e)", zh: "4 × CO (8e)" },
    note: {
      en: "Discovered by Ludwig Mond in 1890—the foundation of the Mond nickel refining process. Closed-shell d¹⁰ Ni(0) adopts an ideal tetrahedral geometry with strong Ni → CO backbonding.",
      zh: "1890 年由蒙德发现，是蒙德法精炼高纯镍的化学核心。闭壳层 d¹⁰ Ni(0) 采取理想正四面体构型，并具有显著的 Ni → CO π 返馈作用。",
    },
    highlight: {
      en: "Volatile liquid (bp 43 °C) · Thermally decomposes >180 °C to ultrapure Ni + 4 CO",
      zh: "易挥发液体（沸点 43 °C）· >180 °C 热解得到超高纯镍与 4 CO",
    },
    spectroscopy: {
      en: "IR ν(CO) = 2057 cm⁻¹ (T₂ mode, shifted −86 cm⁻¹ from free CO 2143 cm⁻¹)",
      zh: "红外 ν(CO) = 2057 cm⁻¹（T₂ 振动模式，较游离 CO 2143 cm⁻¹ 红移 86 cm⁻¹）",
    },
    ionicBreakdown: {
      en: "Ni(0) d¹⁰ (10e) + 4 × CO (8e) = 18e⁻",
      zh: "Ni(0) d¹⁰ (10e) + 4 × CO (8e) = 18e⁻",
    },
    neutralBreakdown: {
      en: "Ni (group 10) + 4 × CO (8e) = 18e⁻",
      zh: "Ni（第 10 族，10e）+ 4 × CO (8e) = 18e⁻",
    },
    dSplittingTitle: { en: "Tetrahedral d¹⁰ (filled)", zh: "四面体 d¹⁰（全满）" },
    dLevels: [
      { label: "t₂ (dxy, dxz, dyz)", energy: 58, electrons: 2, orbitals: 3 },
      { label: "e (dz², dx²-y²)", energy: 26, electrons: 2, orbitals: 2 },
    ],
    metals: [{ symbol: "Ni", pos: [0, 0, 0] }],
    ligands3D: [
      { kind: "co", label: "CO", pos: [0.95, 0.95, 0.95] },
      { kind: "co", label: "CO", pos: [-0.95, -0.95, 0.95] },
      { kind: "co", label: "CO", pos: [-0.95, 0.95, -0.95] },
      { kind: "co", label: "CO", pos: [0.95, -0.95, -0.95] },
    ],
    countPreset: {
      metal: "Ni",
      charge: 0,
      metalMetalBonds: 0,
      ligands: [{ id: "CO", count: 4 }],
    },
  },
  {
    id: "cr-benzene",
    name: { en: "Bis(benzene)chromium", zh: "双苯铬" },
    formula: "Cr(η⁶-C₆H₆)₂",
    category: "metallocene",
    metal: "Cr",
    metalColor: "#8fb3c4",
    pointGroup: "D₆h",
    geometry: { en: "Arene sandwich", zh: "芳烃夹心型" },
    oxidation: "0",
    dCount: "d⁶",
    electrons: 18,
    donors: { en: "2 × η⁶-C₆H₆ (6e each)", zh: "2 × η⁶-C₆H₆（各 6e）" },
    note: {
      en: "Synthesized by E. O. Fischer in 1955. Unlike ferrocene’s anionic Cp⁻ rings, both benzene rings are neutral L₃ ligands donating 12 electrons total to zero-valent Cr(0).",
      zh: "1955 年由 E. O. Fischer 合成。与二茂铁中的阴离子 Cp⁻ 不同，两个苯环均为中性 L₃ 配体，共向零价 Cr(0) 提供 12 个电子。",
    },
    highlight: {
      en: "Eclipsed D₆h sandwich · Cr–C = 2.14 Å · Air-sensitive (easily oxidized to the 17e cation)",
      zh: "重叠 D₆h 夹心结构 · Cr–C 键长 2.14 Å · 易被氧化为 17e 单阳离子",
    },
    spectroscopy: {
      en: "¹H NMR: δ 4.12 ppm (shielded ~3 ppm upfield relative to free benzene 7.36 ppm)",
      zh: "¹H NMR：δ 4.12 ppm（较游离苯 7.36 ppm 向高场显著屏蔽约 3 ppm）",
    },
    ionicBreakdown: {
      en: "Cr(0) d⁶ (6e) + 2 × η⁶-C₆H₆ (12e) = 18e⁻",
      zh: "Cr(0) d⁶ (6e) + 2 × η⁶-C₆H₆ (12e) = 18e⁻",
    },
    neutralBreakdown: {
      en: "Cr (group 6) + 2 × η⁶-C₆H₆ (12e) = 18e⁻",
      zh: "Cr（第 6 族，6e）+ 2 × η⁶-C₆H₆ (12e) = 18e⁻",
    },
    dSplittingTitle: { en: "D₆h sandwich d⁶ set", zh: "D₆h 夹心 d⁶ 能级" },
    dLevels: [
      { label: "e₁g* (dxz, dyz)", energy: 84, electrons: 0, orbitals: 2 },
      { label: "a₁g (dz²)", energy: 38, electrons: 2, orbitals: 1 },
      { label: "e₂g (dx²-y², dxy)", energy: 20, electrons: 2, orbitals: 2 },
    ],
    metals: [{ symbol: "Cr", pos: [0, 0, 0] }],
    ligands3D: [
      { kind: "benzene", label: "η⁶-C₆H₆", pos: [0, 1.46, 0], normal: [0, 1, 0], twist: 0 },
      { kind: "benzene", label: "η⁶-C₆H₆", pos: [0, -1.46, 0], normal: [0, -1, 0], twist: 0 },
    ],
    countPreset: {
      metal: "Cr",
      charge: 0,
      metalMetalBonds: 0,
      ligands: [{ id: "C6H6", count: 2 }],
    },
  },
  {
    id: "cobaltocenium",
    name: { en: "Cobaltocenium", zh: "二茂钴阳离子" },
    formula: "[Co(η⁵-C₅H₅)₂]⁺",
    category: "metallocene",
    metal: "Co",
    metalColor: "#68a9d1",
    pointGroup: "D₅d",
    geometry: { en: "Cationic sandwich", zh: "阳离子夹心型" },
    oxidation: "+III",
    dCount: "d⁶",
    electrons: 18,
    donors: { en: "2 × η⁵-Cp⁻ (12e)", zh: "2 × η⁵-Cp⁻ (12e)" },
    note: {
      en: "Neutral cobaltocene has 19 electrons, with the extra electron occupying an antibonding e₁g* orbital. Losing that electron yields the extraordinarily stable 18e isoelectronic twin of ferrocene.",
      zh: "中性二茂钴含 19 个电子，多出的电子位于反键 e₁g* 轨道，因而极易被氧化；失去 1 个电子后形成与二茂铁等电子、异常稳定的 18e 阳离子。",
    },
    highlight: {
      en: "Co(Cp)₂ is a potent 1e reductant (E° ≈ −1.33 V vs Fc⁺/Fc) driven by 19e → 18e stabilization",
      zh: "二茂钴是强单电子还原剂（E° ≈ −1.33 V vs Fc⁺/Fc），驱动力来自 19e → 18e 稳定化",
    },
    spectroscopy: {
      en: "Diamagnetic (S = 0) · ¹H NMR singlet at δ 5.75 ppm (deshielded by +1 charge)",
      zh: "抗磁性（S = 0）· ¹H NMR 单峰位于 δ 5.75 ppm（正电荷导致去屏蔽）",
    },
    ionicBreakdown: {
      en: "Co(+III) d⁶ (6e) + 2 × Cp⁻ (12e) = 18e⁻",
      zh: "Co(+III) d⁶ (6e) + 2 × Cp⁻ (12e) = 18e⁻",
    },
    neutralBreakdown: {
      en: "Co (9e) − 1e (+1 charge) + 2 × Cp• (10e) = 18e⁻",
      zh: "Co (9e) − 1e（+1 电荷）+ 2 × Cp• (10e) = 18e⁻",
    },
    dSplittingTitle: { en: "18e low-spin d⁶ (e₁g* empty)", zh: "低自旋 18e d⁶（e₁g* 空）" },
    dLevels: [
      { label: "e₁g* (empty!)", energy: 86, electrons: 0, orbitals: 2 },
      { label: "a₁g (dz²)", energy: 36, electrons: 2, orbitals: 1 },
      { label: "e₂g (dx²-y², dxy)", energy: 20, electrons: 2, orbitals: 2 },
    ],
    metals: [{ symbol: "Co", pos: [0, 0, 0] }],
    ligands3D: [
      { kind: "cp", label: "η⁵-C₅H₅", pos: [0, 1.38, 0], normal: [0, 1, 0], twist: 0 },
      { kind: "cp", label: "η⁵-C₅H₅", pos: [0, -1.38, 0], normal: [0, -1, 0], twist: Math.PI / 5 },
    ],
    countPreset: {
      metal: "Co",
      charge: 1,
      metalMetalBonds: 0,
      ligands: [{ id: "Cp", count: 2 }],
    },
  },
  {
    id: "feco5",
    name: { en: "Iron pentacarbonyl", zh: "五羰基铁" },
    formula: "Fe(CO)₅",
    category: "carbonyl",
    metal: "Fe",
    metalColor: "#d4865f",
    pointGroup: "D₃h",
    geometry: { en: "Trigonal bipyramidal (fluxional)", zh: "三角双锥（流变分子）" },
    oxidation: "0",
    dCount: "d⁸",
    electrons: 18,
    donors: { en: "5 × CO (10e)", zh: "5 × CO (10e)" },
    note: {
      en: "A classic stereochemically non-rigid molecule. Axial and equatorial CO ligands exchange rapidly via Berry pseudorotation through a C₄v square-pyramidal transition state—toggle the animation in 3D!",
      zh: "经典的立体化学流变分子。轴向与赤道 CO 配体通过 C₄v 四方锥过渡态进行快速 Berry 赝旋转互换——可在 3D 视图中实时开启该动态演示！",
    },
    highlight: {
      en: "Berry pseudorotation barrier < 10 kJ/mol · Only ONE ¹³C NMR peak even at −100 °C",
      zh: "Berry 赝旋转势垒 < 10 kJ/mol · 即使在 −100 °C 下 ¹³C NMR 也仅见单峰",
    },
    spectroscopy: {
      en: "IR ν(CO) = 2023 (A₂″), 2000 (E′) cm⁻¹ (IR timescale faster than pseudorotation!)",
      zh: "红外 ν(CO) = 2023 (A₂″), 2000 (E′) cm⁻¹（红外时间尺度快于流变互换！）",
    },
    ionicBreakdown: {
      en: "Fe(0) d⁸ (8e) + 5 × CO (10e) = 18e⁻",
      zh: "Fe(0) d⁸ (8e) + 5 × CO (10e) = 18e⁻",
    },
    neutralBreakdown: {
      en: "Fe (group 8) + 5 × CO (10e) = 18e⁻",
      zh: "Fe（第 8 族，8e）+ 5 × CO (10e) = 18e⁻",
    },
    dSplittingTitle: { en: "Trigonal bipyramidal d⁸", zh: "三角双锥 d⁸ 分裂" },
    dLevels: [
      { label: "a₁′ (dz²)", energy: 86, electrons: 0, orbitals: 1 },
      { label: "e′ (dx²-y², dxy)", energy: 46, electrons: 2, orbitals: 2 },
      { label: "e″ (dxz, dyz)", energy: 18, electrons: 2, orbitals: 2 },
    ],
    metals: [{ symbol: "Fe", pos: [0, 0, 0] }],
    ligands3D: [
      { kind: "co", label: "CO (ax)", pos: [0, 1.56, 0] },
      { kind: "co", label: "CO (ax)", pos: [0, -1.56, 0] },
      { kind: "co", label: "CO (eq)", pos: [1.56, 0, 0] },
      { kind: "co", label: "CO (eq)", pos: [-0.78, 0, 1.35] },
      { kind: "co", label: "CO (eq)", pos: [-0.78, 0, -1.35] },
    ],
    feature: "berry",
    countPreset: {
      metal: "Fe",
      charge: 0,
      metalMetalBonds: 0,
      ligands: [{ id: "CO", count: 5 }],
    },
  },
  {
    id: "cp2ticl2",
    name: { en: "Titanocene dichloride", zh: "二氯二茂钛" },
    formula: "Ti(η⁵-C₅H₅)₂Cl₂",
    category: "metallocene",
    metal: "Ti",
    metalColor: "#ef786f",
    pointGroup: "C₂v",
    geometry: { en: "Bent metallocene", zh: "弯曲茂金属" },
    oxidation: "+IV",
    dCount: "d⁰",
    electrons: 16,
    donors: { en: "2 × η⁵-Cp⁻ (12e) + 2 × Cl⁻ (4e)", zh: "2 × η⁵-Cp⁻ (12e) + 2 × Cl⁻ (4e)" },
    note: {
      en: "A landmark 16e d⁰ bent metallocene (Cp–Ti–Cp ≈ 131°, Cl–Ti–Cl ≈ 95°) and prototype for Ziegler–Natta olefin polymerization precatalysts. Demonstrates why early transition metals stabilize <18e counts.",
      zh: "经典的 16e d⁰ 弯曲茂金属（Cp–Ti–Cp 夹角约 131°，Cl–Ti–Cl 约 95°），也是齐格勒–纳塔烯烃聚合催化剂的原型，展示了前过渡金属稳定小于 18e 构型的规律。",
    },
    highlight: {
      en: "16e⁻ · Two Cl⁻ donors use the open wedge of the bent Cp₂Ti fragment. One low-lying orbital remains available.",
      zh: "严格电子计数为 16e⁻ · 楔形前线轨道与 2 个 Cl⁻ 成键并留出一个空 LUMO 催化位点",
    },
    spectroscopy: {
      en: "Deep red diamagnetic d⁰ solid · ¹H NMR singlet at δ 6.57 ppm",
      zh: "深红色抗磁性 d⁰ 晶体 · ¹H NMR 单峰位于 δ 6.57 ppm",
    },
    ionicBreakdown: {
      en: "Ti(+IV) d⁰ (0e) + 2 × Cp⁻ (12e) + 2 × Cl⁻ (4e) = 16e⁻",
      zh: "Ti(+IV) d⁰ (0e) + 2 × Cp⁻ (12e) + 2 × Cl⁻ (4e) = 16e⁻",
    },
    neutralBreakdown: {
      en: "Ti (group 4) + 2 × Cp• (10e) + 2 × Cl• (2e) = 16e⁻",
      zh: "Ti（第 4 族，4e）+ 2 × Cp• (10e) + 2 × Cl• (2e) = 16e⁻",
    },
    dSplittingTitle: { en: "Bent Cp₂M wedge (d⁰ empty)", zh: "弯曲茂金属前线轨道（d⁰ 空）" },
    dLevels: [
      { label: "b₂ (Ti–Cl σ*)", energy: 82, electrons: 0, orbitals: 1 },
      { label: "2a₁ (Ti–Cl σ*)", energy: 66, electrons: 0, orbitals: 1 },
      { label: "1a₁ (LUMO, in wedge)", energy: 36, electrons: 0, orbitals: 1 },
    ],
    metals: [{ symbol: "Ti", pos: [0, 0, 0] }],
    ligands3D: [
      {
        kind: "cp",
        label: "η⁵-C₅H₅",
        pos: [0, 1.32, -0.62],
        normal: [0, 0.905, -0.425],
        twist: 0,
      },
      {
        kind: "cp",
        label: "η⁵-C₅H₅",
        pos: [0, -1.32, -0.62],
        normal: [0, -0.905, -0.425],
        twist: Math.PI / 5,
      },
      { kind: "halide", label: "Cl", pos: [1.18, 0, 1.1], color: "#4ade80" },
      { kind: "halide", label: "Cl", pos: [-1.18, 0, 1.1], color: "#4ade80" },
    ],
    countPreset: {
      metal: "Ti",
      charge: 0,
      metalMetalBonds: 0,
      ligands: [
        { id: "Cp", count: 2 },
        { id: "Cl", count: 2 },
      ],
    },
  },
  {
    id: "grubbs2",
    name: { en: "Grubbs II catalyst", zh: "第二代格拉布斯催化剂" },
    formula: "RuCl₂(H₂IMes)(PCy₃)(=CHPh)",
    category: "catalyst",
    metal: "Ru",
    metalColor: "#7dc2a3",
    pointGroup: "C_s (approx.)",
    geometry: { en: "Distorted square pyramidal", zh: "畸变四方锥" },
    oxidation: "+II",
    dCount: "d⁶",
    electrons: 16,
    donors: { en: "2 Cl⁻ + NHC + PCy₃ + =CHPh", zh: "2 Cl⁻ + NHC + PCy₃ + 亚苄基" },
    note: {
      en: "2005 Nobel Prize olefin metathesis workhorse. Replacing one PCy₃ with a strongly σ-donating NHC (H₂IMes) stabilizes the active 14e intermediate after PCy₃ dissociation and boosts functional-group tolerance.",
      zh: "2005 年诺贝尔化学奖烯烃复分解主力催化剂。用强 σ 给体 NHC (H₂IMes) 取代一个 PCy₃，在 PCy₃ 解离生成 14e 活性物种后显著提升催化活性与官能团耐受性。",
    },
    highlight: {
      en: "Apical Ru=CHPh (1.84 Å) · Trans Cl ligands · PCy₃ dissociates to enter Chauvin cycle",
      zh: "顶端 Ru=CHPh 双键 (1.84 Å) · 反式双 Cl · PCy₃ 解离后进入 Chauvin 复分解循环",
    },
    spectroscopy: {
      en: "¹H NMR: diagnostic carbene α-H resonance way downfield at δ 19.16 ppm",
      zh: "¹H NMR：特征卡宾 α-H 信号位于极低场 δ 19.16 ppm",
    },
    ionicBreakdown: {
      en: "Neutral-carbene convention · Ru(+II) d⁶ (6e) + 2 Cl⁻ (4e) + NHC (2e) + PCy₃ (2e) + =CHPh (2e) = 16e⁻",
      zh: "中性卡宾记法：Ru(+II) d⁶ (6e) + 2 Cl⁻ (4e) + NHC (2e) + PCy₃ (2e) + =CHPh (2e) = 16e⁻",
    },
    neutralBreakdown: {
      en: "Ru (group 8) + 2 Cl• (2e) + NHC (2e) + PCy₃ (2e) + =CHPh (2e) = 16e⁻",
      zh: "Ru（第 8 族，8e）+ 2 Cl• (2e) + NHC (2e) + PCy₃ (2e) + =CHPh (2e) = 16e⁻",
    },
    dSplittingTitle: { en: "Square-pyramidal d⁶", zh: "四方锥 d⁶ 分裂" },
    dLevels: [
      { label: "dx²-y²", energy: 88, electrons: 0, orbitals: 1 },
      { label: "dz²", energy: 66, electrons: 0, orbitals: 1 },
      { label: "dxy", energy: 34, electrons: 2, orbitals: 1 },
      { label: "dxz, dyz", energy: 16, electrons: 2, orbitals: 2 },
    ],
    metals: [{ symbol: "Ru", pos: [0, -0.1, 0] }],
    ligands3D: [
      { kind: "alkylidene", label: "=CHPh", pos: [0, 1.55, 0] },
      { kind: "halide", label: "Cl", pos: [1.62, -0.22, 0], color: "#4ade80" },
      { kind: "halide", label: "Cl", pos: [-1.62, -0.22, 0], color: "#4ade80" },
      { kind: "nhc", label: "H₂IMes (NHC)", pos: [0, -0.22, 1.65] },
      { kind: "phosphine", label: "PCy₃", pos: [0, -0.22, -1.72] },
    ],
    countPreset: {
      metal: "Ru",
      charge: 0,
      metalMetalBonds: 0,
      ligands: [
        { id: "Cl", count: 2 },
        { id: "NHC", count: 1 },
        { id: "PR3", count: 1 },
        { id: "carbene_L", count: 1 },
      ],
    },
  },
  {
    id: "co2co8",
    name: { en: "Dicobalt octacarbonyl", zh: "八羰基二钴" },
    formula: "Co₂(CO)₈",
    category: "carbonyl",
    metal: "Co",
    metalColor: "#788fbe",
    pointGroup: "C₂v ⇄ D₃d",
    geometry: { en: "Bridged C₂v / Unbridged D₃d", zh: "桥联 C₂v / 非桥联 D₃d 互变" },
    oxidation: "0",
    dCount: "d⁹",
    electrons: 18,
    perMetal: true,
    donors: { en: "3 CO + 2 μ-CO + Co–Co per Co", zh: "每钴：3 端基 CO + 2 桥联 μ-CO + Co–Co" },
    note: {
      en: "Bridged and unbridged structures can coexist in solution. Switch the idealised skeleton and compare the ligand counts per cobalt.",
      zh: "桥联与非桥联结构可在溶液中共存。切换理想化骨架，比较每个钴中心的配体计数。",
    },
    highlight: {
      en: "Co–Co = 2.52 Å (bridged) · Industrial hydroformylation (oxo) & Pauson–Khand catalyst precursor",
      zh: "桥联态 Co–Co 键长 2.52 Å · 工业氢甲酰化（羰基合成）与 Pauson–Khand 反应前体",
    },
    spectroscopy: {
      en: "IR ν(CO): terminal 2071–2022 cm⁻¹; bridging μ₂-CO drops sharply to 1857 cm⁻¹!",
      zh: "红外 ν(CO)：端基 2071–2022 cm⁻¹；桥联 μ₂-CO 特征峰剧降至 1857 cm⁻¹！",
    },
    ionicBreakdown: {
      en: "Per Co: Co(0) d⁹ (9e) + 3 terminal CO (6e) + 2 μ-CO (2e) + Co–Co (1e) = 18e⁻",
      zh: "单钴计：Co(0) d⁹ (9e) + 3 端基 CO (6e) + 2 桥联 μ-CO (2e) + Co–Co (1e) = 18e⁻",
    },
    neutralBreakdown: {
      en: "Per Co: Co (9e) + 8e from CO ligands + 1e from Co–Co bond = 18e⁻",
      zh: "单钴计：Co (9e) + CO 体系共 8e + Co–Co 键 1e = 18e⁻",
    },
    dSplittingTitle: { en: "Dinuclear Co(0) d⁹ + Co–Co", zh: "双核 Co(0) d⁹ + Co–Co 键" },
    dLevels: [
      { label: "σ*(Co–Co)", energy: 86, electrons: 0, orbitals: 1 },
      { label: "σ(Co–Co)", energy: 50, electrons: 2, orbitals: 1 },
      { label: "dπ / nonbonding", energy: 22, electrons: 2, orbitals: 4 },
    ],
    metals: [
      { symbol: "Co", pos: [-1.1, 0, 0] },
      { symbol: "Co", pos: [1.1, 0, 0] },
    ],
    metalMetalBond: [0, 1],
    ligands3D: [
      // Bridging mu-COs (2)
      { kind: "mu-co", label: "μ₂-CO", pos: [0, 1.05, 0.55], metalIndex: 0, bridgeMetalIndex: 1 },
      { kind: "mu-co", label: "μ₂-CO", pos: [0, -1.05, 0.55], metalIndex: 0, bridgeMetalIndex: 1 },
      // Left Co terminal COs (3)
      { kind: "co", label: "CO", pos: [-1.35, 0, -0.35], metalIndex: 0 },
      { kind: "co", label: "CO", pos: [-0.72, 1.0, -0.82], metalIndex: 0 },
      { kind: "co", label: "CO", pos: [-0.72, -1.0, -0.82], metalIndex: 0 },
      // Right Co terminal COs (3)
      { kind: "co", label: "CO", pos: [1.35, 0, -0.35], metalIndex: 1 },
      { kind: "co", label: "CO", pos: [0.72, 1.0, -0.82], metalIndex: 1 },
      { kind: "co", label: "CO", pos: [0.72, -1.0, -0.82], metalIndex: 1 },
    ],
    feature: "co2-isomer",
    countPreset: {
      metal: "Co",
      charge: 0,
      metalMetalBonds: 1,
      ligands: [
        { id: "CO", count: 3 },
        { id: "mu_CO", count: 2 },
      ],
    },
  },
  {
    id: "crco6",
    name: { en: "Chromium hexacarbonyl", zh: "六羰基铬" },
    formula: "Cr(CO)₆",
    category: "carbonyl",
    metal: "Cr",
    metalColor: "#79a8bc",
    pointGroup: "O_h",
    geometry: { en: "Octahedral", zh: "正八面体" },
    oxidation: "0",
    dCount: "d⁶",
    electrons: 18,
    donors: { en: "6 × CO (12e)", zh: "6 × CO (12e)" },
    note: {
      en: "The quintessential octahedral 18e carbonyl standard. All six t₂g d-electrons engage symmetrically in π-backbonding to the six CO π* orbitals, giving a huge Δ_oct and remarkable stability.",
      zh: "最标准的正八面体 18e 羰基配合物基准。6 个 t₂g d 电子对称地向 6 个 CO 的 π* 轨道返馈，产生极大分裂能 Δ_oct 与极佳的热稳定性。",
    },
    highlight: {
      en: "Anchor point of the isoelectronic series [Ti(CO)₆]²⁻ → [V(CO)₆]⁻ → Cr(CO)₆ → [Mn(CO)₆]⁺",
      zh: "等电子序列 [Ti(CO)₆]²⁻ → [V(CO)₆]⁻ → Cr(CO)₆ → [Mn(CO)₆]⁺ 的中性基准点",
    },
    spectroscopy: {
      en: "IR ν(CO) = 2000 cm⁻¹ (T₁u mode) · Cr–C = 1.91 Å, C–O = 1.14 Å",
      zh: "红外 ν(CO) = 2000 cm⁻¹ (T₁u) · Cr–C = 1.91 Å，C–O = 1.14 Å",
    },
    ionicBreakdown: {
      en: "Cr(0) d⁶ (6e) + 6 × CO (12e) = 18e⁻",
      zh: "Cr(0) d⁶ (6e) + 6 × CO (12e) = 18e⁻",
    },
    neutralBreakdown: {
      en: "Cr (group 6) + 6 × CO (12e) = 18e⁻",
      zh: "Cr（第 6 族，6e）+ 6 × CO (12e) = 18e⁻",
    },
    dSplittingTitle: { en: "Octahedral O_h (low-spin d⁶)", zh: "正八面体 O_h 低自旋 d⁶" },
    dLevels: [
      { label: "eg* (dz², dx²-y²)", energy: 86, electrons: 0, orbitals: 2 },
      { label: "t₂g (dxy, dxz, dyz)", energy: 22, electrons: 2, orbitals: 3 },
    ],
    metals: [{ symbol: "Cr", pos: [0, 0, 0] }],
    ligands3D: [
      { kind: "co", label: "CO", pos: [1.55, 0, 0] },
      { kind: "co", label: "CO", pos: [-1.55, 0, 0] },
      { kind: "co", label: "CO", pos: [0, 1.55, 0] },
      { kind: "co", label: "CO", pos: [0, -1.55, 0] },
      { kind: "co", label: "CO", pos: [0, 0, 1.55] },
      { kind: "co", label: "CO", pos: [0, 0, -1.55] },
    ],
    countPreset: {
      metal: "Cr",
      charge: 0,
      metalMetalBonds: 0,
      ligands: [{ id: "CO", count: 6 }],
    },
  },
  {
    id: "pd-pph3-4",
    name: { en: "Pd(PPh₃)₄", zh: "四(三苯基膦)钯" },
    formula: "Pd(PPh₃)₄",
    category: "catalyst",
    metal: "Pd",
    metalColor: "#9eb4cf",
    pointGroup: "T_d",
    geometry: { en: "Tetrahedral", zh: "正四面体" },
    oxidation: "0",
    dCount: "d¹⁰",
    electrons: 18,
    donors: { en: "4 × PPh₃ (8e)", zh: "4 × PPh₃ (8e)" },
    note: {
      en: "The iconic cross-coupling precatalyst behind Suzuki–Miyaura, Heck, Negishi, and Stille C–C bond formations (2010 Nobel Prize). Dissociates two phosphines in solution to yield active 14e Pd(PPh₃)₂.",
      zh: "支撑 Suzuki–Miyaura、Heck、Negishi 与 Stille 交叉偶联反应（2010 年诺贝尔化学奖）的经典钯(0) 前催化剂。在溶液中解离两个膦配体生成高活性 14e Pd(PPh₃)₂。",
    },
    highlight: {
      en: "Steric pressure from 4 × PPh₃ (θ = 145°) drives 18e → 16e → 14e catalytic activation",
      zh: "4 个大位阻 PPh₃ (θ = 145°) 的空间排斥驱动 18e → 16e → 14e 催化活化",
    },
    spectroscopy: {
      en: "Bright yellow air-sensitive solid · ³¹P NMR broadens at 25 °C due to fast PPh₃ exchange",
      zh: "亮黄色空气敏感晶体 · 室温 ³¹P NMR 因快速配体解离交换而展宽",
    },
    ionicBreakdown: {
      en: "Pd(0) d¹⁰ (10e) + 4 × PPh₃ (8e) = 18e⁻",
      zh: "Pd(0) d¹⁰ (10e) + 4 × PPh₃ (8e) = 18e⁻",
    },
    neutralBreakdown: {
      en: "Pd (group 10) + 4 × PPh₃ (8e) = 18e⁻",
      zh: "Pd（第 10 族，10e）+ 4 × PPh₃ (8e) = 18e⁻",
    },
    dSplittingTitle: { en: "Tetrahedral d¹⁰ (filled)", zh: "四面体 d¹⁰（全满）" },
    dLevels: [
      { label: "t₂ (dxy, dxz, dyz)", energy: 58, electrons: 2, orbitals: 3 },
      { label: "e (dz², dx²-y²)", energy: 26, electrons: 2, orbitals: 2 },
    ],
    metals: [{ symbol: "Pd", pos: [0, 0, 0] }],
    ligands3D: [
      { kind: "phosphine", label: "PPh₃", pos: [1.05, 1.05, 1.05] },
      { kind: "phosphine", label: "PPh₃", pos: [-1.05, -1.05, 1.05] },
      { kind: "phosphine", label: "PPh₃", pos: [-1.05, 1.05, -1.05] },
      { kind: "phosphine", label: "PPh₃", pos: [1.05, -1.05, -1.05] },
    ],
    countPreset: {
      metal: "Pd",
      charge: 0,
      metalMetalBonds: 0,
      ligands: [{ id: "PR3", count: 4 }],
    },
  },
  {
    id: "fischer-carbene",
    name: { en: "Fischer tungsten carbene", zh: "费歇尔钨卡宾" },
    formula: "(CO)₅W=C(OMe)Me",
    category: "pi-carbene",
    metal: "W",
    metalColor: "#5fa0c6",
    pointGroup: "C₄v (local)",
    geometry: { en: "Octahedral", zh: "八面体" },
    oxidation: "0",
    dCount: "d⁶",
    electrons: 18,
    donors: { en: "5 × CO (10e) + singlet carbene (2e)", zh: "5 × CO (10e) + 单线态卡宾 (2e)" },
    note: {
      en: "The archetype of electrophilic Fischer carbenes (1964). A low-valent W(0) center with π-acceptor COs leaves the carbene carbon δ⁺, stabilized by π-donation from the adjacent –OMe oxygen lone pair.",
      zh: "亲电性费歇尔卡宾的原型（1964 年）。低价 W(0) 与五个强 π 受体 CO 使卡宾碳显正电性（δ⁺），由邻位甲氧基氧孤对电子的 π 共轭提供稳定化。",
    },
    highlight: {
      en: "Electrophilic C_carbene (δ⁺) · Restricted C–OMe rotation (partial double-bond character)",
      zh: "卡宾碳具亲电性 (δ⁺) · C–OMe 具部分双键性质，旋转受阻",
    },
    spectroscopy: {
      en: "¹³C NMR: carbene carbon resonates far downfield at δ 332 ppm!",
      zh: "¹³C NMR：卡宾碳化学位移处于极低场 δ 332 ppm！",
    },
    ionicBreakdown: {
      en: "W(0) d⁶ (6e) + 5 × CO (10e) + :C(OMe)Me (L, 2e) = 18e⁻",
      zh: "W(0) d⁶ (6e) + 5 × CO (10e) + :C(OMe)Me (L, 2e) = 18e⁻",
    },
    neutralBreakdown: {
      en: "W (group 6) + 5 × CO (10e) + :C(OMe)Me (2e) = 18e⁻",
      zh: "W（第 6 族，6e）+ 5 × CO (10e) + :C(OMe)Me (2e) = 18e⁻",
    },
    dSplittingTitle: { en: "Octahedral d⁶ (C₄v)", zh: "八面体 d⁶（C₄v）" },
    dLevels: [
      { label: "eg* (dz², dx²-y²)", energy: 86, electrons: 0, orbitals: 2 },
      { label: "t₂g (dxy, dxz, dyz)", energy: 22, electrons: 2, orbitals: 3 },
    ],
    metals: [{ symbol: "W", pos: [0, 0, 0] }],
    ligands3D: [
      { kind: "fischer-carbene", label: "=C(OMe)Me", pos: [0, 1.65, 0] },
      { kind: "co", label: "CO (trans)", pos: [0, -1.55, 0] },
      { kind: "co", label: "CO", pos: [1.55, 0, 0] },
      { kind: "co", label: "CO", pos: [-1.55, 0, 0] },
      { kind: "co", label: "CO", pos: [0, 0, 1.55] },
      { kind: "co", label: "CO", pos: [0, 0, -1.55] },
    ],
    countPreset: {
      metal: "W",
      charge: 0,
      metalMetalBonds: 0,
      ligands: [
        { id: "CO", count: 5 },
        { id: "carbene_L", count: 1 },
      ],
    },
  },
  {
    id: "schrock-mo",
    name: { en: "Schrock Mo alkylidene", zh: "施罗克钼亚烷基催化剂" },
    formula: "Mo(=CHtBu)(=NAr)(OR)₂",
    category: "pi-carbene",
    metal: "Mo",
    metalColor: "#6ab3a6",
    pointGroup: "C_s",
    geometry: { en: "Pseudo-tetrahedral (14e d⁰)", zh: "拟四面体（14e d⁰ 例外）" },
    oxidation: "+VI",
    dCount: "d⁰",
    electrons: 14,
    donors: { en: "=CHR²⁻ + ≡NAr²⁻ + 2 OR⁻", zh: "=CHR²⁻ (4e) + ≡NAr²⁻ (6e) + 2 OR⁻ (4e)" },
    note: {
      en: "Contrast directly with Fischer carbenes! A high-oxidation-state d⁰ Mo(+VI) center creates a nucleophilic (δ⁻) Wittig-like alkylidene carbon and an electron-deficient 14e complex with blistering metathesis activity (2005 Nobel Prize).",
      zh: "与费歇尔卡宾形成鲜明对照！高氧化态 d⁰ Mo(+VI) 使亚烷基碳显亲核性（δ⁻，类似 Wittig 试剂），14e 电子不饱和构型赋予其极高的烯烃复分解活性（2005 年诺贝尔奖）。",
    },
    highlight: {
      en: "Nucleophilic C_alkylidene (δ⁻) · Linear imido ≡NAr acts as 6e ionic / 4e neutral X₂L donor",
      zh: "亲核性亚烷基碳 (δ⁻) · 线性亚胺基 ≡NAr 作为离子法 6e / 中性法 4e (X₂L) 配体",
    },
    spectroscopy: {
      en: "¹³C NMR: δ 280–295 ppm · ¹H NMR α-H at δ 11–13 ppm with α-agostic C–H interaction",
      zh: "¹³C NMR：δ 280–295 ppm · ¹H NMR α-H 位于 δ 11–13 ppm，伴随 α-抓氢作用",
    },
    ionicBreakdown: {
      en: "Mo(+VI) d⁰ (0e) + =CHR²⁻ (4e) + ≡NAr²⁻ (6e) + 2 OR⁻ (4e) = 14e⁻",
      zh: "Mo(+VI) d⁰ (0e) + =CHR²⁻ (4e) + ≡NAr²⁻ (6e) + 2 OR⁻ (4e) = 14e⁻",
    },
    neutralBreakdown: {
      en: "Mo (6e) + =CHR (2e) + ≡NAr (4e) + 2 OR• (2e) = 14e⁻",
      zh: "Mo (6e) + =CHR (2e) + ≡NAr (4e) + 2 OR• (2e) = 14e⁻",
    },
    dSplittingTitle: { en: "High-valent d⁰ (all empty)", zh: "高价态 d⁰（全空轨道）" },
    dLevels: [
      { label: "t₂* (empty)", energy: 74, electrons: 0, orbitals: 3 },
      { label: "e (LUMO, empty)", energy: 38, electrons: 0, orbitals: 2 },
    ],
    metals: [{ symbol: "Mo", pos: [0, 0, 0] }],
    ligands3D: [
      { kind: "alkylidene", label: "=CHtBu", pos: [0, 1.58, 0.3] },
      { kind: "imido", label: "≡NAr", pos: [0, -0.55, -1.52] },
      { kind: "alkoxide", label: "OR", pos: [1.38, -0.68, 0.72] },
      { kind: "alkoxide", label: "OR", pos: [-1.38, -0.68, 0.72] },
    ],
    countPreset: {
      metal: "Mo",
      charge: 0,
      metalMetalBonds: 0,
      ligands: [
        { id: "alkylidene_X2", count: 1 },
        { id: "imido_X2L", count: 1 },
        { id: "OR", count: 2 },
      ],
    },
  },
  {
    id: "cr-arene-co3",
    name: { en: "(Benzene)chromium tricarbonyl", zh: "苯三羰基铬" },
    formula: "Cr(η⁶-C₆H₆)(CO)₃",
    category: "pi-carbene",
    metal: "Cr",
    metalColor: "#8fb3c4",
    pointGroup: "C₃v",
    geometry: { en: "Three-legged piano stool", zh: "三腿钢琴凳型" },
    oxidation: "0",
    dCount: "d⁶",
    electrons: 18,
    donors: { en: "η⁶-C₆H₆ (6e) + 3 × CO (2e each)", zh: "η⁶-C₆H₆ (6e) + 3 × CO（各 2e）" },
    note: {
      en: "The half-sandwich cousin of bis(benzene)chromium. The electron-withdrawing Cr(CO)₃ fragment pulls density out of the ring, activating it toward nucleophilic aromatic substitution and benzylic deprotonation — a workhorse in synthesis.",
      zh: "双苯铬的“半夹心”近亲。吸电子的 Cr(CO)₃ 片段从苯环中抽走电子密度，使其可发生亲核芳香取代和苄位去质子化，是有机合成中的常用工具。",
    },
    highlight: {
      en: "Cr(CO)₃ acts like a strong electron-withdrawing group on the arene · Ring H's shift ~2 ppm upfield",
      zh: "Cr(CO)₃ 相当于芳环上的强吸电子基 · 芳环质子向高场移动约 2 ppm",
    },
    spectroscopy: {
      en: "IR ν(CO) ≈ 1985 (A₁), 1915 (E) cm⁻¹ · ¹H NMR δ ≈ 5.3 ppm (free C₆H₆ δ 7.36)",
      zh: "IR ν(CO) ≈ 1985 (A₁)、1915 (E) cm⁻¹ · ¹H NMR δ ≈ 5.3 ppm（游离苯 δ 7.36）",
    },
    ionicBreakdown: {
      en: "Cr(0) d⁶ (6e) + η⁶-C₆H₆ (6e) + 3 × CO (6e) = 18e⁻",
      zh: "Cr(0) d⁶ (6e) + η⁶-C₆H₆ (6e) + 3 × CO (6e) = 18e⁻",
    },
    neutralBreakdown: {
      en: "Cr (group 6) + η⁶-C₆H₆ (6e) + 3 × CO (6e) = 18e⁻",
      zh: "Cr（第 6 族，6e）+ η⁶-C₆H₆ (6e) + 3 × CO (6e) = 18e⁻",
    },
    dSplittingTitle: { en: "Piano-stool d-set (pseudo-octahedral)", zh: "钢琴凳型 d 轨道（准八面体）" },
    dLevels: [
      { label: "e (σ*)", energy: 84, electrons: 0, orbitals: 2 },
      { label: "a₁ + e (t₂g-like)", energy: 24, electrons: 2, orbitals: 3 },
    ],
    metals: [{ symbol: "Cr", pos: [0, 0, 0] }],
    ligands3D: [
      { kind: "benzene", label: "η⁶-C₆H₆", pos: [0, 1.46, 0], normal: [0, 1, 0], twist: 0 },
      { kind: "co", label: "CO", pos: [1.10, -0.89, 0.63] },
      { kind: "co", label: "CO", pos: [-1.10, -0.89, 0.63] },
      { kind: "co", label: "CO", pos: [-0.00, -0.89, -1.27] },
    ],
    countPreset: {
      metal: "Cr",
      charge: 0,
      metalMetalBonds: 0,
      ligands: [
        { id: "C6H6", count: 1 },
        { id: "CO", count: 3 },
      ],
    },
  },
  {
    id: "cymantrene",
    name: { en: "Cymantrene", zh: "环戊二烯基三羰基锰" },
    formula: "(η⁵-C₅H₅)Mn(CO)₃",
    category: "metallocene",
    metal: "Mn",
    metalColor: "#b6a7e8",
    pointGroup: "C_s (local C₃v)",
    geometry: { en: "Three-legged piano stool", zh: "三腿钢琴凳型" },
    oxidation: "+I",
    dCount: "d⁶",
    electrons: 18,
    donors: { en: "η⁵-Cp⁻ (6e) + 3 × CO (2e each)", zh: "η⁵-Cp⁻ (6e) + 3 × CO（各 2e）" },
    note: {
      en: "Air-stable half-sandwich that undergoes ferrocene-like aromatic substitution on the Cp ring. Its methyl derivative (MMT) was used commercially as an anti-knock gasoline additive.",
      zh: "对空气稳定的半夹心配合物，Cp 环可像二茂铁一样发生芳香取代。其甲基衍生物 MMT 曾作为汽油抗爆剂商业化使用。",
    },
    highlight: {
      en: "Isoelectronic with Cr(η⁶-C₆H₆)(CO)₃ · Photolysis expels one CO to open a 16e site",
      zh: "与 Cr(η⁶-C₆H₆)(CO)₃ 等电子 · 光照脱去一个 CO 生成 16e 空位",
    },
    spectroscopy: {
      en: "IR ν(CO) ≈ 2025, 1940 cm⁻¹ (higher than the neutral Cr analogue: Mn(+I) back-donates less)",
      zh: "IR ν(CO) ≈ 2025、1940 cm⁻¹（高于中性 Cr 类似物：Mn(+I) 反馈能力更弱）",
    },
    ionicBreakdown: {
      en: "Mn(+I) d⁶ (6e) + Cp⁻ (6e) + 3 × CO (6e) = 18e⁻",
      zh: "Mn(+I) d⁶ (6e) + Cp⁻ (6e) + 3 × CO (6e) = 18e⁻",
    },
    neutralBreakdown: {
      en: "Mn (group 7) + Cp• (5e) + 3 × CO (6e) = 18e⁻",
      zh: "Mn（第 7 族，7e）+ Cp• (5e) + 3 × CO (6e) = 18e⁻",
    },
    dSplittingTitle: { en: "Piano-stool d-set (pseudo-octahedral)", zh: "钢琴凳型 d 轨道（准八面体）" },
    dLevels: [
      { label: "e (σ*)", energy: 84, electrons: 0, orbitals: 2 },
      { label: "a₁ + e (t₂g-like)", energy: 24, electrons: 2, orbitals: 3 },
    ],
    metals: [{ symbol: "Mn", pos: [0, 0, 0] }],
    ligands3D: [
      { kind: "cp", label: "η⁵-C₅H₅", pos: [0, 1.4, 0], normal: [0, 1, 0], twist: 0 },
      { kind: "co", label: "CO", pos: [0.00, -0.89, 1.27] },
      { kind: "co", label: "CO", pos: [-1.10, -0.89, -0.63] },
      { kind: "co", label: "CO", pos: [1.10, -0.89, -0.63] },
    ],
    countPreset: {
      metal: "Mn",
      charge: 0,
      metalMetalBonds: 0,
      ligands: [
        { id: "Cp", count: 1 },
        { id: "CO", count: 3 },
      ],
    },
  },
  {
    id: "cp2zrcl2",
    name: { en: "Zirconocene dichloride", zh: "二氯二茂锆" },
    formula: "Zr(η⁵-C₅H₅)₂Cl₂",
    category: "catalyst",
    metal: "Zr",
    metalColor: "#67c1ba",
    pointGroup: "C₂v",
    geometry: { en: "Bent metallocene", zh: "弯曲茂金属" },
    oxidation: "+IV",
    dCount: "d⁰",
    electrons: 16,
    donors: { en: "2 × η⁵-Cp⁻ (6e) + 2 × Cl⁻ (2e)", zh: "2 × η⁵-Cp⁻（各 6e）+ 2 × Cl⁻（各 2e）" },
    note: {
      en: "Heavier congener of Cp₂TiCl₂ and gateway to two famous reagents: activation with methylaluminoxane (MAO) gives the 14e [Cp₂ZrMe]⁺ cation of Kaminsky single-site olefin polymerization, and reduction gives Schwartz’s reagent Cp₂Zr(H)Cl for hydrozirconation.",
      zh: "Cp₂TiCl₂ 的较重同族物，也是两类著名试剂的入口：经甲基铝氧烷 (MAO) 活化得到 Kaminsky 单活性中心烯烃聚合的 14e [Cp₂ZrMe]⁺ 阳离子；还原则得到用于氢锆化的 Schwartz 试剂 Cp₂Zr(H)Cl。",
    },
    highlight: {
      en: "MAO → 14e [Cp₂ZrMe]⁺ · Empty 1a₁ orbital + cis vacant site drive Cossee–Arlman chain growth",
      zh: "MAO 活化 → 14e [Cp₂ZrMe]⁺ · 空 1a₁ 轨道与顺式空位驱动 Cossee–Arlman 链增长",
    },
    spectroscopy: {
      en: "Colorless diamagnetic d⁰ solid · ¹H NMR singlet at δ ≈ 6.5 ppm (CDCl₃)",
      zh: "无色抗磁性 d⁰ 固体 · ¹H NMR 单峰约 δ 6.5 ppm (CDCl₃)",
    },
    ionicBreakdown: {
      en: "Zr(+IV) d⁰ (0e) + 2 × Cp⁻ (12e) + 2 × Cl⁻ (4e) = 16e⁻",
      zh: "Zr(+IV) d⁰ (0e) + 2 × Cp⁻ (12e) + 2 × Cl⁻ (4e) = 16e⁻",
    },
    neutralBreakdown: {
      en: "Zr (group 4) + 2 × Cp• (10e) + 2 × Cl• (2e) = 16e⁻",
      zh: "Zr（第 4 族，4e）+ 2 × Cp• (10e) + 2 × Cl• (2e) = 16e⁻",
    },
    dSplittingTitle: { en: "Bent Cp₂M wedge (d⁰ empty)", zh: "弯曲茂金属前线轨道（d⁰ 空）" },
    dLevels: [
      { label: "b₂ (Zr–Cl σ*)", energy: 82, electrons: 0, orbitals: 1 },
      { label: "2a₁ (Zr–Cl σ*)", energy: 66, electrons: 0, orbitals: 1 },
      { label: "1a₁ (LUMO, in wedge)", energy: 36, electrons: 0, orbitals: 1 },
    ],
    metals: [{ symbol: "Zr", pos: [0, 0, 0] }],
    ligands3D: [
      { kind: "cp", label: "η⁵-C₅H₅", pos: [0, 1.42, -0.66], normal: [0, 0.905, -0.425], twist: 0 },
      { kind: "cp", label: "η⁵-C₅H₅", pos: [0, -1.42, -0.66], normal: [0, -0.905, -0.425], twist: Math.PI / 5 },
      { kind: "halide", label: "Cl", pos: [1.3, 0, 1.2], color: "#4ade80" },
      { kind: "halide", label: "Cl", pos: [-1.3, 0, 1.2], color: "#4ade80" },
    ],
    countPreset: {
      metal: "Zr",
      charge: 0,
      metalMetalBonds: 0,
      ligands: [
        { id: "Cp", count: 2 },
        { id: "Cl", count: 2 },
      ],
    },
  },
  {
    id: "rh-co2-i2",
    name: { en: "Monsanto catalyst anion", zh: "孟山都催化剂阴离子" },
    formula: "cis-[Rh(CO)₂I₂]⁻",
    category: "catalyst",
    metal: "Rh",
    metalColor: "#e89cb5",
    pointGroup: "C₂v",
    geometry: { en: "Square planar (cis-dicarbonyl)", zh: "平面四方（顺式二羰基）" },
    oxidation: "+I",
    dCount: "d⁸",
    electrons: 16,
    donors: { en: "2 × CO (2e) + 2 × I⁻ (2e)", zh: "2 × CO（各 2e）+ 2 × I⁻（各 2e）" },
    note: {
      en: "The active species of the Monsanto acetic-acid process (see the Catalytic Cycle Lab). The anionic, electron-rich 16e Rh(I) center attacks CH₃I in the rate-determining SN2-type oxidative addition.",
      zh: "孟山都乙酸工艺的活性物种（见催化循环实验）。富电子的阴离子 16e Rh(I) 中心以 SN2 方式进攻 CH₃I，完成决速的氧化加成。",
    },
    highlight: {
      en: "cis-CO pair gives two ν(CO) bands · Negative charge boosts nucleophilicity toward CH₃I",
      zh: "顺式 CO 对给出两条 ν(CO) 谱带 · 负电荷增强对 CH₃I 的亲核性",
    },
    spectroscopy: {
      en: "IR ν(CO) ≈ 2060 (sym), 1990 (asym) cm⁻¹ — the cis arrangement makes both stretches IR-active",
      zh: "IR ν(CO) ≈ 2060（对称）、1990（反对称）cm⁻¹ —— 顺式排列使两种伸缩振动均具红外活性",
    },
    ionicBreakdown: {
      en: "Rh(+I) d⁸ (8e) + 2 × CO (4e) + 2 × I⁻ (4e) = 16e⁻",
      zh: "Rh(+I) d⁸ (8e) + 2 × CO (4e) + 2 × I⁻ (4e) = 16e⁻",
    },
    neutralBreakdown: {
      en: "Rh (group 9) + 1e (−1 charge) + 2 × CO (4e) + 2 × I• (2e) = 16e⁻",
      zh: "Rh（第 9 族，9e）+ 1e（−1 电荷）+ 2 × CO (4e) + 2 × I• (2e) = 16e⁻",
    },
    dSplittingTitle: { en: "Square-planar d⁸ splitting", zh: "平面四方 d⁸ 能级分裂" },
    dLevels: [
      { label: "dx²-y² (empty)", energy: 88, electrons: 0, orbitals: 1 },
      { label: "dxy", energy: 45, electrons: 2, orbitals: 1 },
      { label: "dz²", energy: 31, electrons: 2, orbitals: 1 },
      { label: "dxz, dyz", energy: 15, electrons: 2, orbitals: 2 },
    ],
    metals: [{ symbol: "Rh", pos: [0, 0, 0] }],
    ligands3D: [
      { kind: "co", label: "CO", pos: [1.6, 0, 0] },
      { kind: "co", label: "CO", pos: [0, 0, 1.6] },
      { kind: "halide", label: "I", pos: [-1.85, 0, 0], color: "#a879e6" },
      { kind: "halide", label: "I", pos: [0, 0, -1.85], color: "#a879e6" },
    ],
    countPreset: {
      metal: "Rh",
      charge: -1,
      metalMetalBonds: 0,
      ligands: [
        { id: "CO", count: 2 },
        { id: "Cl", count: 2 },
      ],
    },
  },
  ...COMPARISON_COMPLEXES,
];
