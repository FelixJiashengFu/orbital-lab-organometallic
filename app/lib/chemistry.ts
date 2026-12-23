import type { BiText } from "./i18n";

export type MetalDef = {
  symbol: string;
  name: BiText;
  group: number; // 3..12
  period: 4 | 5 | 6;
  atomicNumber: number;
  color: string;
};

export const D_BLOCK_METALS: MetalDef[] = [
  // Period 4 (3d)
  { symbol: "Sc", name: { en: "Scandium", zh: "钪" }, group: 3, period: 4, atomicNumber: 21, color: "#9eb8b0" },
  { symbol: "Ti", name: { en: "Titanium", zh: "钛" }, group: 4, period: 4, atomicNumber: 22, color: "#ef786f" },
  { symbol: "V", name: { en: "Vanadium", zh: "钒" }, group: 5, period: 4, atomicNumber: 23, color: "#8fb6d8" },
  { symbol: "Cr", name: { en: "Chromium", zh: "铬" }, group: 6, period: 4, atomicNumber: 24, color: "#8fb3c4" },
  { symbol: "Mn", name: { en: "Manganese", zh: "锰" }, group: 7, period: 4, atomicNumber: 25, color: "#b6a7e8" },
  { symbol: "Fe", name: { en: "Iron", zh: "铁" }, group: 8, period: 4, atomicNumber: 26, color: "#ee714c" },
  { symbol: "Co", name: { en: "Cobalt", zh: "钴" }, group: 9, period: 4, atomicNumber: 27, color: "#68a9d1" },
  { symbol: "Ni", name: { en: "Nickel", zh: "镍" }, group: 10, period: 4, atomicNumber: 28, color: "#e6b952" },
  { symbol: "Cu", name: { en: "Copper", zh: "铜" }, group: 11, period: 4, atomicNumber: 29, color: "#d67a54" },
  { symbol: "Zn", name: { en: "Zinc", zh: "锌" }, group: 12, period: 4, atomicNumber: 30, color: "#95a8b8" },
  // Period 5 (4d)
  { symbol: "Y", name: { en: "Yttrium", zh: "钇" }, group: 3, period: 5, atomicNumber: 39, color: "#84bfb3" },
  { symbol: "Zr", name: { en: "Zirconium", zh: "锆" }, group: 4, period: 5, atomicNumber: 40, color: "#67c1ba" },
  { symbol: "Nb", name: { en: "Niobium", zh: "铌" }, group: 5, period: 5, atomicNumber: 41, color: "#78c2ce" },
  { symbol: "Mo", name: { en: "Molybdenum", zh: "钼" }, group: 6, period: 5, atomicNumber: 42, color: "#6ab3a6" },
  { symbol: "Tc", name: { en: "Technetium", zh: "锝" }, group: 7, period: 5, atomicNumber: 43, color: "#76b99d" },
  { symbol: "Ru", name: { en: "Ruthenium", zh: "钌" }, group: 8, period: 5, atomicNumber: 44, color: "#7dc2a3" },
  { symbol: "Rh", name: { en: "Rhodium", zh: "铑" }, group: 9, period: 5, atomicNumber: 45, color: "#e89cb5" },
  { symbol: "Pd", name: { en: "Palladium", zh: "钯" }, group: 10, period: 5, atomicNumber: 46, color: "#9eb4cf" },
  { symbol: "Ag", name: { en: "Silver", zh: "银" }, group: 11, period: 5, atomicNumber: 47, color: "#cfd8df" },
  { symbol: "Cd", name: { en: "Cadmium", zh: "镉" }, group: 12, period: 5, atomicNumber: 48, color: "#d6c58b" },
  // Period 6 (5d)
  { symbol: "La", name: { en: "Lanthanum", zh: "镧" }, group: 3, period: 6, atomicNumber: 57, color: "#7ec3d4" },
  { symbol: "Hf", name: { en: "Hafnium", zh: "铪" }, group: 4, period: 6, atomicNumber: 72, color: "#7ab5dc" },
  { symbol: "Ta", name: { en: "Tantalum", zh: "钽" }, group: 5, period: 6, atomicNumber: 73, color: "#7ca8d4" },
  { symbol: "W", name: { en: "Tungsten", zh: "钨" }, group: 6, period: 6, atomicNumber: 74, color: "#5fa0c6" },
  { symbol: "Re", name: { en: "Rhenium", zh: "铼" }, group: 7, period: 6, atomicNumber: 75, color: "#7f9ec4" },
  { symbol: "Os", name: { en: "Osmium", zh: "锇" }, group: 8, period: 6, atomicNumber: 76, color: "#7c94b8" },
  { symbol: "Ir", name: { en: "Iridium", zh: "铱" }, group: 9, period: 6, atomicNumber: 77, color: "#8cdac7" },
  { symbol: "Pt", name: { en: "Platinum", zh: "铂" }, group: 10, period: 6, atomicNumber: 78, color: "#cbd5e1" },
  { symbol: "Au", name: { en: "Gold", zh: "金" }, group: 11, period: 6, atomicNumber: 79, color: "#e5be54" },
  { symbol: "Hg", name: { en: "Mercury", zh: "汞" }, group: 12, period: 6, atomicNumber: 80, color: "#b6c2cc" },
];

export type LigandId =
  | "CO"
  | "PR3"
  | "NHC"
  | "C2H4"
  | "Cl"
  | "H"
  | "R"
  | "OR"
  | "allyl"
  | "Cp"
  | "C6H6"
  | "carbene_L"
  | "alkylidene_X2"
  | "imido_X2L"
  | "NO_lin"
  | "mu_CO"
  | "CN" | "H2O" | "NH3" | "en" | "bpy" | "diene"
  | "H2" | "NO_bent" | "acyl" | "Cp_slip" | "amido" | "silyl";

export type LigandDef = {
  id: LigandId;
  formula: string;
  name: BiText;
  cbc: string; // Covalent Bond Classification (L, X, LX, L2X, L3, X2, X2L, etc.)
  ionicElectrons: number;
  ionicCharge: number; // formal charge assigned to ligand in ionic method
  neutralElectrons: number;
  note: BiText;
};

export const LIGAND_LIBRARY: LigandDef[] = [
  {
    id: "CO",
    formula: "CO",
    name: { en: "Carbonyl (terminal)", zh: "端基羰基" },
    cbc: "L",
    ionicElectrons: 2,
    ionicCharge: 0,
    neutralElectrons: 2,
    note: { en: "Strong σ-donor & π-acceptor", zh: "强 σ 给体与 π 受体" },
  },
  {
    id: "PR3",
    formula: "PR₃",
    name: { en: "Phosphine", zh: "膦配体" },
    cbc: "L",
    ionicElectrons: 2,
    ionicCharge: 0,
    neutralElectrons: 2,
    note: { en: "Tunable steric cone angle & σ-donor", zh: "空间锥角与给电子性可调" },
  },
  {
    id: "NHC",
    formula: "NHC",
    name: { en: "N-Heterocyclic carbene", zh: "氮杂环卡宾" },
    cbc: "L",
    ionicElectrons: 2,
    ionicCharge: 0,
    neutralElectrons: 2,
    note: { en: "Very strong σ-donor, thermally robust", zh: "极强 σ 给体，热稳定性高" },
  },
  {
    id: "C2H4",
    formula: "η²-C₂H₄",
    name: { en: "Alkene (η²)", zh: "烯烃 (η²)" },
    cbc: "L",
    ionicElectrons: 2,
    ionicCharge: 0,
    neutralElectrons: 2,
    note: { en: "Side-on π-donor / π*-acceptor", zh: "侧向 π 给电子 / π* 返馈" },
  },
  {
    id: "Cl",
    formula: "Cl⁻ / X",
    name: { en: "Halide", zh: "卤素配体" },
    cbc: "X",
    ionicElectrons: 2,
    ionicCharge: -1,
    neutralElectrons: 1,
    note: { en: "Anionic 1e neutral / 2e ionic donor", zh: "中性法 1e，离子法 2e（−1 价）" },
  },
  {
    id: "H",
    formula: "H⁻",
    name: { en: "Hydride", zh: "氢负配体" },
    cbc: "X",
    ionicElectrons: 2,
    ionicCharge: -1,
    neutralElectrons: 1,
    note: { en: "Key in hydrogenation & β-H elimination", zh: "加氢与 β-氢消除核心配体" },
  },
  {
    id: "R",
    formula: "R⁻ (Me/Ar)",
    name: { en: "Alkyl / Aryl", zh: "烷基 / 芳基" },
    cbc: "X",
    ionicElectrons: 2,
    ionicCharge: -1,
    neutralElectrons: 1,
    note: { en: "σ-bound carbanion ligand", zh: "σ 键合碳负离子配体" },
  },
  {
    id: "OR",
    formula: "OR⁻",
    name: { en: "Alkoxide", zh: "烷氧基" },
    cbc: "X",
    ionicElectrons: 2,
    ionicCharge: -1,
    neutralElectrons: 1,
    note: { en: "Hard anionic O-donor", zh: "硬碱阴离子氧给体" },
  },
  {
    id: "allyl",
    formula: "η³-C₃H₅",
    name: { en: "η³-Allyl", zh: "η³-烯丙基" },
    cbc: "LX",
    ionicElectrons: 4,
    ionicCharge: -1,
    neutralElectrons: 3,
    note: { en: "Can slip η³ ⇄ η¹ to open a site", zh: "可 η³ ⇄ η¹ 滑移腾出配位空位" },
  },
  {
    id: "Cp",
    formula: "η⁵-C₅H₅",
    name: { en: "Cyclopentadienyl (Cp)", zh: "环戊二烯基 (Cp)" },
    cbc: "L₂X",
    ionicElectrons: 6,
    ionicCharge: -1,
    neutralElectrons: 5,
    note: { en: "Aromatic 6π facial cap; slips η⁵ ⇄ η³", zh: "芳香 6π 面式封端，可环滑移" },
  },
  {
    id: "C6H6",
    formula: "η⁶-C₆H₆",
    name: { en: "Arene (η⁶-Benzene)", zh: "芳烃 (η⁶-苯)" },
    cbc: "L₃",
    ionicElectrons: 6,
    ionicCharge: 0,
    neutralElectrons: 6,
    note: { en: "Neutral 6e aromatic donor", zh: "中性 6 电子芳香给体" },
  },
  {
    id: "carbene_L",
    formula: "=C(OR)R",
    name: { en: "Fischer carbene (L)", zh: "费歇尔卡宾 (L)" },
    cbc: "L",
    ionicElectrons: 2,
    ionicCharge: 0,
    neutralElectrons: 2,
    note: { en: "Singlet electrophilic carbene", zh: "单线态亲电性卡宾" },
  },
  {
    id: "alkylidene_X2",
    formula: "=CHR",
    name: { en: "Schrock alkylidene (X₂)", zh: "施罗克亚烷基 (X₂)" },
    cbc: "X₂",
    ionicElectrons: 4,
    ionicCharge: -2,
    neutralElectrons: 2,
    note: { en: "X₂ limit, often nucleophilic at carbon", zh: "X₂ 极限描述，碳端常呈亲核性" },
  },
  {
    id: "imido_X2L",
    formula: "≡NAr",
    name: { en: "Linear imido (X₂L)", zh: "线性亚胺基 (X₂L)" },
    cbc: "X₂L",
    ionicElectrons: 6,
    ionicCharge: -2,
    neutralElectrons: 4,
    note: { en: "Triple-bonded 4e neutral / 6e ionic donor", zh: "三键合：中性法 4e / 离子法 6e" },
  },
  {
    id: "NO_lin",
    formula: "NO (lin)",
    name: { en: "Linear Nitrosyl (NO⁺)", zh: "线性亚硝酰基 (NO⁺)" },
    cbc: "LX (NO⁺ ionic)",
    ionicElectrons: 2,
    ionicCharge: 1,
    neutralElectrons: 3,
    note: { en: "Isoelectronic with CO as NO⁺; 3e neutral", zh: "NO⁺ 与 CO 等电子，中性法计 3e" },
  },
  {
    id: "mu_CO",
    formula: "μ₂-CO",
    name: { en: "Bridging μ₂-CO (per M)", zh: "桥联 μ₂-CO（单金属计）" },
    cbc: "μ-L",
    ionicElectrons: 1,
    ionicCharge: 0,
    neutralElectrons: 1,
    note: { en: "Contributes 1e to each bridged metal", zh: "向每个桥联金属各提供 1e" },
  },
  {
    id: "CN", formula: "CN⁻", cbc: "X", ionicElectrons: 2, ionicCharge: -1, neutralElectrons: 1,
    name: { en: "Cyanido (C-bound)", zh: "氰基（碳端配位）" },
    note: { en: "Strong field, isoelectronic with CO but anionic", zh: "强场，与 CO 等电子，但带负电" },
  },
  {
    id: "H2O", formula: "H₂O", cbc: "L", ionicElectrons: 2, ionicCharge: 0, neutralElectrons: 2,
    name: { en: "Aqua", zh: "水配体" },
    note: { en: "O lone pair, weaker field than CN⁻", zh: "氧孤对电子给体，配体场弱于 CN⁻" },
  },
  {
    id: "NH3", formula: "NH₃", cbc: "L", ionicElectrons: 2, ionicCharge: 0, neutralElectrons: 2,
    name: { en: "Ammine", zh: "氨配体" },
    note: { en: "Neutral N donor, distinct from amido", zh: "中性氮给体，区别于负一价氨基" },
  },
  {
    id: "en", formula: "κ²-en", cbc: "L₂", ionicElectrons: 4, ionicCharge: 0, neutralElectrons: 4,
    name: { en: "Ethylenediamine", zh: "乙二胺" },
    note: { en: "Two N donors in one five-membered chelate", zh: "双氮配位，形成五元螯合环" },
  },
  {
    id: "bpy", formula: "κ²-bpy", cbc: "L₂", ionicElectrons: 4, ionicCharge: 0, neutralElectrons: 4,
    name: { en: "2,2′-Bipyridine", zh: "2,2′-联吡啶" },
    note: { en: "Neutral diimine with low-lying π* orbitals", zh: "具有低能 π* 轨道的中性二亚胺" },
  },
  {
    id: "diene", formula: "η⁴-C₄H₆", cbc: "L₂", ionicElectrons: 4, ionicCharge: 0, neutralElectrons: 4,
    name: { en: "Butadiene", zh: "丁二烯" },
    note: { en: "Two coordinated C=C units donate 4e in total", zh: "两组 C=C 共同配位，共给出 4e" },
  },
  {
    id: "H2", formula: "η²-H₂", cbc: "L", ionicElectrons: 2, ionicCharge: 0, neutralElectrons: 2,
    name: { en: "Dihydrogen", zh: "分子氢" },
    note: { en: "Intact σ bond, compare with two hydrides", zh: "保留 H–H 键，可与两个氢负配体对比" },
  },
  {
    id: "NO_bent", formula: "NO (bent)", cbc: "X", ionicElectrons: 2, ionicCharge: -1, neutralElectrons: 1,
    name: { en: "Bent nitrosyl (NO⁻ limit)", zh: "弯曲亚硝酰基（NO⁻ 极限）" },
    note: { en: "Formal X limit. NO can be redox non-innocent", zh: "形式 X 型，氧化还原也可能发生在 NO 上" },
  },
  {
    id: "acyl", formula: "C(O)R⁻", cbc: "X", ionicElectrons: 2, ionicCharge: -1, neutralElectrons: 1,
    name: { en: "Acyl (κ¹-C)", zh: "酰基（κ¹-C）" },
    note: { en: "R + coordinated CO → acyl, freeing a site", zh: "烃基与配位 CO 合为酰基，腾出一个位点" },
  },
  {
    id: "Cp_slip", formula: "η³-C₅H₅", cbc: "LX", ionicElectrons: 4, ionicCharge: -1, neutralElectrons: 3,
    name: { en: "Slipped Cp", zh: "滑移后的 Cp" },
    note: { en: "Retains −1 charge but donates 2e less than η⁵-Cp", zh: "形式电荷仍为 −1，较 η⁵-Cp 少给 2e" },
  },
  {
    id: "amido", formula: "NR₂⁻", cbc: "X", ionicElectrons: 2, ionicCharge: -1, neutralElectrons: 1,
    name: { en: "Amido (σ limit)", zh: "氨基（σ 模型）" },
    note: { en: "X donor in a Pd–amido coupling intermediate", zh: "钯催化胺化中间体中的 X 型给体" },
  },
  {
    id: "silyl", formula: "SiR₃⁻", cbc: "X", ionicElectrons: 2, ionicCharge: -1, neutralElectrons: 1,
    name: { en: "Silyl", zh: "硅基" },
    note: { en: "M–Si bond after oxidative addition of Si–H", zh: "Si–H 氧化加成后形成 M–Si 键" },
  },
];

export type LigandEntry = {
  id: LigandId;
  count: number;
};

export type ElectronCountResult = {
  metal: MetalDef;
  charge: number;
  metalMetalBonds: number;
  oxidationState: number;
  oxidationRoman: string;
  dCount: number;
  ionicLigandElectrons: number;
  ionicTotal: number;
  neutralLigandElectrons: number;
  neutralChargeAdjustment: number;
  neutralTotal: number;
  converged: boolean;
  status: "18e" | "17e" | "16e" | "electron-poor" | "electron-rich";
  /** Chemically impossible / suspicious inputs worth flagging to learners */
  warnings: ("negative-d" | "d-over-10" | "no-ligands" | "odd-electron")[];
};

export function formatRomanOxidation(os: number): string {
  if (os === 0) return "0";
  const sign = os > 0 ? "+" : "−";
  const abs = Math.abs(os);
  const numerals = ["0", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
  return `${sign}${numerals[abs] ?? String(abs)}`;
}

export function formatSubscriptNumber(n: number): string {
  const map: Record<string, string> = {
    "0": "⁰",
    "1": "¹",
    "2": "²",
    "3": "³",
    "4": "⁴",
    "5": "⁵",
    "6": "⁶",
    "7": "⁷",
    "8": "⁸",
    "9": "⁹",
    "-": "⁻",
  };
  return String(n)
    .split("")
    .map((ch) => map[ch] ?? ch)
    .join("");
}

export function countElectrons(
  metalSymbol: string,
  ligands: LigandEntry[],
  charge = 0,
  metalMetalBonds = 0,
): ElectronCountResult {
  const metal =
    D_BLOCK_METALS.find((m) => m.symbol === metalSymbol) ?? D_BLOCK_METALS[5]; // default Fe

  let ligandFormalChargeSum = 0;
  let ionicLigandElectrons = 0;
  let neutralLigandElectrons = 0;

  for (const entry of ligands) {
    if (entry.count <= 0) continue;
    const def = LIGAND_LIBRARY.find((l) => l.id === entry.id);
    if (!def) continue;
    ligandFormalChargeSum += def.ionicCharge * entry.count;
    ionicLigandElectrons += def.ionicElectrons * entry.count;
    neutralLigandElectrons += def.neutralElectrons * entry.count;
  }

  // Ionic method: OS(M) + sum(ligand formal charges) = overall charge
  const oxidationState = charge - ligandFormalChargeSum;
  const dCount = metal.group - oxidationState;
  const ionicTotal = dCount + ionicLigandElectrons + metalMetalBonds;

  // Neutral method: group - charge + sum(neutral ligand e-) + M-M bonds
  const neutralChargeAdjustment = -charge;
  const neutralTotal =
    metal.group +
    neutralChargeAdjustment +
    neutralLigandElectrons +
    metalMetalBonds;

  // 17e radicals (V(CO)6, ferrocenium) are one electron SHORT of 18,
  // so they must never be labelled "electron-rich (>18e)".
  const status: ElectronCountResult["status"] =
    ionicTotal === 18
      ? "18e"
      : ionicTotal === 17
        ? "17e"
        : ionicTotal === 16
          ? "16e"
          : ionicTotal < 16
            ? "electron-poor"
            : "electron-rich";

  const warnings: ElectronCountResult["warnings"] = [];
  if (dCount < 0) warnings.push("negative-d");
  if (dCount > 10) warnings.push("d-over-10");
  if (ligands.every((l) => l.count <= 0)) warnings.push("no-ligands");
  if (ionicTotal % 2 !== 0) warnings.push("odd-electron");

  return {
    metal,
    charge,
    metalMetalBonds,
    oxidationState,
    oxidationRoman: formatRomanOxidation(oxidationState),
    dCount,
    ionicLigandElectrons,
    ionicTotal,
    neutralLigandElectrons,
    neutralChargeAdjustment,
    neutralTotal,
    converged: ionicTotal === neutralTotal,
    status,
    warnings,
  };
}
