import type { BiText } from "../lib/i18n";

export type CarbonylSeriesPoint = {
  id: string;
  formula: string;
  chargeLabel: string;
  nuCO: number; // cm^-1 (representative IR value, media-dependent)
  backbondingLevel: number; // 0..100 normalized strength
  bondOrderCO: number; // 3.0 down to ~2.1
  coLengthAngstrom: number;
  mcLengthAngstrom: number;
  note: BiText;
};

/**
 * Classic textbook isoelectronic d^6 octahedral hexacarbonyl series + free CO reference
 * Source: Miessler-Fischer-Tarr / Crabtree / Hartwig
 */
export const CARBONYL_SERIES: CarbonylSeriesPoint[] = [
  {
    id: "free-co",
    formula: "Free CO",
    chargeLabel: "0 (no M)",
    nuCO: 2143,
    backbondingLevel: 0,
    bondOrderCO: 3.0,
    coLengthAngstrom: 1.128,
    mcLengthAngstrom: 0,
    note: {
      en: "Reference uncoordinated carbon monoxide with a pure triple bond (π* completely empty).",
      zh: "游离一氧化碳基准：纯碳氧三键，π* 反键轨道完全空置。",
    },
  },
  {
    id: "mn-co6-plus",
    formula: "[Mn(CO)₆]⁺",
    chargeLabel: "+1 (d⁶)",
    nuCO: 2090,
    backbondingLevel: 20,
    bondOrderCO: 2.86,
    coLengthAngstrom: 1.132,
    mcLengthAngstrom: 1.9,
    note: {
      en: "Positive charge contracts Mn d-orbitals and lowers their energy → weak π-backbonding → high ν(CO).",
      zh: "正电荷使 Mn d 轨道收缩且能级降低 → π 返馈较弱 → ν(CO) 维持高位。",
    },
  },
  {
    id: "cr-co6",
    formula: "Cr(CO)₆",
    chargeLabel: "0 (d⁶)",
    nuCO: 2000,
    backbondingLevel: 48,
    bondOrderCO: 2.66,
    coLengthAngstrom: 1.141,
    mcLengthAngstrom: 1.91,
    note: {
      en: "Neutral Cr(0) provides balanced σ-donation and π-backbonding—the classic 2000 cm⁻¹ benchmark.",
      zh: "中性 Cr(0) 实现均衡的 σ 给电子与 π 返馈——经典的 2000 cm⁻¹ 基准点。",
    },
  },
  {
    id: "v-co6-minus",
    formula: "[V(CO)₆]⁻",
    chargeLabel: "−1 (d⁶)",
    nuCO: 1860,
    backbondingLevel: 76,
    bondOrderCO: 2.38,
    coLengthAngstrom: 1.155,
    mcLengthAngstrom: 1.93,
    note: {
      en: "Anionic V(−I) pushes electron density aggressively into CO π*, sharply weakening C–O and dropping ν(CO) by 283 cm⁻¹!",
      zh: "阴离子 V(−I) 强烈向 CO π* 灌注电子密度，显著削弱 C–O 键并使 ν(CO) 剧降 283 cm⁻¹！",
    },
  },
  {
    id: "ti-co6-2minus",
    formula: "[Ti(CO)₆]²⁻",
    chargeLabel: "−2 (d⁶)",
    nuCO: 1748,
    backbondingLevel: 100,
    bondOrderCO: 2.15,
    coLengthAngstrom: 1.17,
    mcLengthAngstrom: 2.04,
    note: {
      en: "Extreme π-backbonding in dianionic Ti(−II): C–O approaches a double bond (ν = 1748 cm⁻¹) while M=C strengthens!",
      zh: "二价阴离子 Ti(−II) 展现极端 π 返馈：C–O 趋近双键（1748 cm⁻¹），同时 M=C 键显著增强！",
    },
  },
];

export type TolmanLigand = {
  id: string;
  formula: string;
  name: BiText;
  coneAngle: number; // degrees (Tolman theta or steric equivalent)
  tep: number; // Tolman Electronic Parameter: A1 nu(CO) in Ni(CO)3L (cm^-1)
  kind: "pi-acceptor" | "phosphine" | "nhc";
  note: BiText;
};

/**
 * Tolman Electronic Parameter (TEP, cm^-1 in Ni(CO)3L; lower = stronger net donor)
 * vs Tolman Steric Cone Angle (theta, degrees; larger = bulkier)
 */
export const TOLMAN_LIGANDS: TolmanLigand[] = [
  {
    id: "pf3",
    formula: "PF₃",
    name: { en: "Trifluorophosphine", zh: "三氟化磷" },
    coneAngle: 104,
    tep: 2110.8,
    kind: "pi-acceptor",
    note: {
      en: "Compact, extreme π-acceptor—almost rivals CO electronically.",
      zh: "体积极小、极强 π 受体，电子效应几乎媲美 CO。",
    },
  },
  {
    id: "p-oph-3",
    formula: "P(OPh)₃",
    name: { en: "Triphenyl phosphite", zh: "亚磷酸三苯酯" },
    coneAngle: 128,
    tep: 2085.3,
    kind: "pi-acceptor",
    note: {
      en: "Electronegative O atoms lower P–O σ* orbitals → strong π-acceptor.",
      zh: "电负性氧原子降低 P–O σ* 轨道能级，使其成为较强 π 受体。",
    },
  },
  {
    id: "pme3",
    formula: "PMe₃",
    name: { en: "Trimethylphosphine", zh: "三甲基膦" },
    coneAngle: 118,
    tep: 2064.1,
    kind: "phosphine",
    note: {
      en: "Small and strongly electron-donating; binds tightly without steric crowding.",
      zh: "位阻小且给电子能力强，配位紧密不易解离。",
    },
  },
  {
    id: "pph3",
    formula: "PPh₃",
    name: { en: "Triphenylphosphine", zh: "三苯基膦" },
    coneAngle: 145,
    tep: 2068.9,
    kind: "phosphine",
    note: {
      en: "The ubiquitous benchmark ligand (Wilkinson, Vaska, Pd(PPh₃)₄): balanced sterics & electronics.",
      zh: "最经典的基准膦配体（威尔金森、瓦斯卡与四钯催化剂）：位阻与电子效应高度均衡。",
    },
  },
  {
    id: "pcy3",
    formula: "PCy₃",
    name: { en: "Tricyclohexylphosphine", zh: "三环己基膦" },
    coneAngle: 170,
    tep: 2056.4,
    kind: "phosphine",
    note: {
      en: "Bulky & electron-rich—promotes oxidative addition and fast dissociation in Grubbs catalysis.",
      zh: "大位阻强给电子——既促进氧化加成，又易于在 Grubbs 催化中解离。",
    },
  },
  {
    id: "ptbu3",
    formula: "P(t-Bu)₃",
    name: { en: "Tri-tert-butylphosphine", zh: "三叔丁基膦" },
    coneAngle: 182,
    tep: 2056.1,
    kind: "phosphine",
    note: {
      en: "Extreme steric bulk stabilizes low-coordinate 12e/14e Pd(0) intermediates for aryl chloride coupling!",
      zh: "超大锥角 (182°) 稳定低配位 12e/14e Pd(0)，可高效活化惰性氯代芳烃！",
    },
  },
  {
    id: "imes",
    formula: "IMes (NHC)",
    name: { en: "NHC (IMes / H₂IMes)", zh: "氮杂环卡宾 (IMes)" },
    coneAngle: 165,
    tep: 2050.7,
    kind: "nhc",
    note: {
      en: "Even stronger σ-donor than PCy₃! Anchors Grubbs II and modern Pd cross-coupling catalysts.",
      zh: "σ 给电子能力超越 PCy₃！支撑 Grubbs II 及现代高活性钯偶联催化剂。",
    },
  },
];
