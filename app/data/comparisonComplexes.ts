import type { ComplexDef, DLevel, LigandSpec3D } from "./complexes";
import { countElectrons, formatSubscriptNumber, LIGAND_LIBRARY, type LigandId } from "../lib/chemistry.ts";
import { fieldModel, type FieldShape, type Occupation } from "../lib/models.ts";
import type { BiText } from "../lib/i18n";

type Point = [number, number, number];
type Model = Pick<ComplexDef, "id" | "formula" | "category" | "metal" | "pointGroup" | "ligands3D" |
  "name" | "geometry" | "note" | "highlight" | "spectroscopy" | "dLevels" | "dSplittingTitle"> & {
    charge: number;
    ligands: [LigandId, number][];
  };

const bi = (en: string, zh: string): BiText => ({ en, zh });
const axes: Point[] = [[1,0,0], [-1,0,0], [0,1,0], [0,-1,0], [0,0,1], [0,0,-1]];
const tetra: Point[] = [[1,1,1], [-1,-1,1], [1,-1,-1], [-1,1,-1]];
function place(kind: LigandSpec3D["kind"], label: string, axis: Point, r = 1.82): LigandSpec3D {
  const scale = r / Math.hypot(...axis);
  return { kind, label, pos: [axis[0] * scale, axis[1] * scale, axis[2] * scale] };
}
const co = (axis: Point) => place("co", "CO", axis, 1.72);
const level = (label: string, energy: number, ...occupancy: Occupation[]): DLevel =>
  ({ label, energy, electrons: occupancy[0], orbitals: occupancy.length, occupancy });
const oct = bi("Octahedral", "八面体");
const split = bi("Octahedral parent levels", "八面体母体能级");
function field(d: number, low = true, geometry: FieldShape = "oct"): DLevel[] {
  return fieldModel(d, geometry, low).levels.map((row, i) =>
    level(row.label.replace("e_g", "eɡ"), 84 - i * 24, ...row.occupation));
}

// The comparison series reuse the sandbox's charge convention. Independent
// reference counts, spin populations and ligand positions are checked in tests.
function build({ ligands, charge, ...m }: Model): ComplexDef {
  const countPreset = { metal: m.metal, charge, metalMetalBonds: 0,
    ligands: ligands.map(([id, count]) => ({ id, count })) };
  const r = countElectrons(m.metal, countPreset.ligands, charge);
  const dCount = "d" + formatSubscriptNumber(r.dCount);
  const donors = ligands.map(([id, n]) => {
    const donor = LIGAND_LIBRARY.find(l => l.id === id)!;
    const label = ({ R: "Me⁻", PR3: "PMe₃", Cl: "Cl⁻" } as Partial<Record<LigandId, string>>)[id] ?? donor.formula;
    return n + " × " + label + " (" + donor.ionicElectrons + "e)";
  }).join(" + ");
  const ionic = dCount + " + " + r.ionicLigandElectrons + "e = " + r.ionicTotal + "e⁻";
  const neutral = r.metal.group + " + " + r.neutralLigandElectrons +
    (charge ? (charge < 0 ? " + " : " − ") + Math.abs(charge) : "") + " = " + r.neutralTotal + "e⁻";
  return {
    ...m, countPreset, metals: [{ symbol: m.metal, pos: [0,0,0] }], metalColor: r.metal.color,
    electrons: r.ionicTotal, oxidation: r.oxidationRoman, dCount,
    donors: bi(donors, donors),
    ionicBreakdown: bi("Ionic  " + ionic, "离子法  " + ionic),
    neutralBreakdown: bi("Neutral  " + neutral, "中性法  " + neutral),
  };
}

const carbonyl = {
  category: "carbonyl", geometry: oct, pointGroup: "O_h", ligands: [["CO", 6]] as Model["ligands"],
  dSplittingTitle: split, ligands3D: axes.map(co), dLevels: field(6),
} satisfies Partial<Model>;

const hexacarbonyls = [
  build({ ...carbonyl, id: "mnco6-plus", name: bi("Hexacarbonylmanganese(I)", "六羰基锰(I)阳离子"),
    formula: "[Mn(CO)₆]⁺", metal: "Mn", charge: 1,
    note: bi("Removing one electron from the group number leaves Mn(I) with six d electrons. Compare this ion with Cr(CO)₆ at the same count.",
      "第 7 族 Mn 取 +I 后剩下 6 个 d 电子。与 Cr(CO)₆ 比较时，金属的 d 电子数和配位数都没有变。"),
    highlight: bi("The more positive metal centre is a poorer π donor to CO. Less occupation of CO π* leaves a stiffer C–O bond.",
      "金属中心的正电性增大，向 CO 的 π 返馈减弱。CO 的 π* 占据减少，C–O 键的力常数增大。"),
    spectroscopy: bi("Representative ν(CO) ≈ 2090 cm⁻¹, higher than Cr(CO)₆ but still below free CO.",
      "代表性 ν(CO) 约 2090 cm⁻¹，高于 Cr(CO)₆，仍低于游离 CO。"),
  }),
  build({ ...carbonyl, id: "vco6", name: bi("Vanadium hexacarbonyl", "六羰基钒"),
    formula: "V(CO)₆", metal: "V", charge: 0, dLevels: field(5),
    note: bi("With six CO ligands, neutral V(0) still lacks one electron relative to Cr(0). Reduction can complete the t₂g set without adding a ligand.",
      "中性 V(0) 已有六个 CO 配体，却比 Cr(0) 少一个电子。接受一个电子即可填满 t₂g，无需增加配体。"),
    highlight: bi("A 17e monomer need not have a vacant coordination site. The Oₕ parent picture neglects small distortions.",
      "17e 单体也能占满六个配位位置。这里采用理想八面体母体模型，忽略微小畸变。"),
    spectroscopy: bi("Low-spin d⁵ has one unpaired electron. Its reduced anion is diamagnetic and shows stronger backbonding.",
      "低自旋 d⁵ 有一个未成对电子。还原后的阴离子呈抗磁性，返馈更强。"),
  }),
  build({ ...carbonyl, id: "vco6-minus", name: bi("Hexacarbonylvanadate(−I)", "六羰基合钒(−I)酸根"),
    formula: "[V(CO)₆]⁻", metal: "V", charge: -1,
    note: bi("CO is formally neutral. The −1 charge gives V(−I), hence 5 − (−1) = 6 d electrons. Count the extra electron just once.",
      "CO 为中性配体，配离子的 −1 电荷给出 V(−I)，所以 d 电子数是 5 − (−1) = 6。不要重复计入负电荷。"),
    highlight: bi("In the neutral method, five valence electrons from V plus twelve from CO plus one from the charge also give 18.",
      "用中性法重算，钒贡献 5e，六个 CO 贡献 12e，负电荷补 1e，合计 18e。"),
    spectroscopy: bi("ν(CO) ≈ 1860 cm⁻¹. A lower wavenumber refers to C–O stretching, not to a weaker V–C bond.",
      "ν(CO) 约 1860 cm⁻¹。红移描述的是 C–O 伸缩，不能由此断定 V–C 键减弱。"),
  }),
  build({ ...carbonyl, id: "tico6", name: bi("Hexacarbonyltitanate(−II)", "六羰基合钛(−II)酸根"),
    formula: "[Ti(CO)₆]²⁻", metal: "Ti", charge: -2,
    note: bi("The same element appears in Cp₂TiCl₂ as Ti(IV), d⁰. Six π-accepting ligands can instead stabilise a formally negative oxidation state.",
      "同样是钛，在 Cp₂TiCl₂ 中为 Ti(IV)、d⁰。六个 π 受体配体却能稳定形式负氧化态的钛。"),
    highlight: bi("4 − (−2) = 6. Formal oxidation state is an electron assignment, not the measured atomic charge.",
      "4 − (−2) = 6。形式氧化态来自电子归属规则，实际原子电荷还受共价性影响。"),
    spectroscopy: bi("The low ν(CO) end of the d⁶ series signals extensive backbonding. Counterion and medium can shift the band.",
      "它位于 d⁶ 系列的低波数端，说明返馈显著。反离子与介质也会改变峰位。"),
  }),
  build({ ...carbonyl, id: "feco6", name: bi("Hexacarbonyliron(II)", "六羰基铁(II)双阳离子"),
    formula: "[Fe(CO)₆]²⁺", metal: "Fe", charge: 2,
    note: bi("An electron-poor dication tests a familiar shortcut. Even with six CO ligands and 18e, C–O stretching can lie above free CO.",
      "这个缺电子的双阳离子是一个反例。即使配有六个 CO、总计 18e，C–O 伸缩波数也可能高于游离 CO。"),
    highlight: bi("Weak backbonding allows electrostatic polarisation and σ donation to dominate the net frequency shift.",
      "当 π 返馈很弱时，静电极化与 σ 给电子对净频移的影响会变得突出。"),
    spectroscopy: bi("Nonclassical carbonyl, ν(CO) around 2204 cm⁻¹ versus 2143 cm⁻¹ for free CO.",
      "非经典羰基配合物，ν(CO) 约 2204 cm⁻¹，游离 CO 约为 2143 cm⁻¹。"),
  }),
];

const sandwich = {
  category: "metallocene", geometry: bi("Sandwich", "夹心型"), pointGroup: "D₅d",
  ligands: [["Cp", 2]] as Model["ligands"], dSplittingTitle: bi("Staggered d-derived MOs", "交错式的 d 型分子轨道"),
  ligands3D: [
    { kind: "cp", label: "η⁵-C₅H₅", pos: [0,1.48,0], normal: [0,1,0] },
    { kind: "cp", label: "η⁵-C₅H₅", pos: [0,-1.48,0], normal: [0,-1,0], twist: Math.PI / 5 },
  ],
} satisfies Partial<Model>;
const metallocenes = [
  build({ ...sandwich, id: "ferrocenium", name: bi("Ferrocenium", "二茂铁鎓"),
    formula: "[Fe(η⁵-C₅H₅)₂]⁺", metal: "Fe", charge: 1,
    dLevels: [level("e₁g*", 84, 0, 0), level("e₂g", 35, 2, 1), level("a₁g", 25, 2)],
    note: bi("Oxidising ferrocene removes one electron from the metal-rich frontier set. Both Cp rings remain formally anionic.",
      "二茂铁氧化时，失去一个主要分布在金属上的前线电子。两只 Cp 环仍各带一个形式负电荷。"),
    highlight: bi("Fe(II) d⁶ ⇄ Fe(III) d⁵. The staggered model is idealised. The two low d-derived levels are close in energy.",
      "Fe(II) d⁶ ⇄ Fe(III) d⁵。图示为理想交错构型，下方两组 d 型轨道能量相近。"),
    spectroscopy: bi("One unpaired electron changes the magnetic response. The Fc⁺/Fc couple is often used as a nonaqueous potential reference.",
      "一个未成对电子改变了磁响应。非水电化学中常以 Fc⁺/Fc 电对作电位参照。"),
  }),
  build({ ...sandwich, id: "cobaltocene", name: bi("Cobaltocene", "二茂钴"),
    formula: "Co(η⁵-C₅H₅)₂", metal: "Co", charge: 0,
    dLevels: [level("e₁g*", 84, 1, 0), level("e₂g", 35, 2, 2), level("a₁g", 25, 2)],
    note: bi("Moving one group right from Fe adds a nineteenth electron to a weakly antibonding pair of orbitals. Oxidation removes this electron.",
      "从 Fe 向右移一族，多出的第 19 个电子进入一组弱反键轨道。发生氧化时优先失去这个电子。"),
    highlight: bi("Compare the cation [CoCp₂]⁺. The ring count is unchanged, while Co changes from +II to +III.",
      "对比 [CoCp₂]⁺，环数保持不变，Co 从 +II 升至 +III。"),
    spectroscopy: bi("Paramagnetic doublet in the simple MO picture. Removing the unpaired electron gives a diamagnetic ion.",
      "简单分子轨道图给出顺磁性双重态。失去该未成对电子，得到抗磁性阳离子。"),
  }),
  build({ ...sandwich, id: "nickelocene", name: bi("Nickelocene", "二茂镍"),
    formula: "Ni(η⁵-C₅H₅)₂", metal: "Ni", charge: 0,
    dLevels: [level("e₁g*", 84, 1, 1), level("e₂g", 35, 2, 2), level("a₁g", 25, 2)],
    note: bi("Two electrons beyond 18 occupy different members of the e₁g* pair. Hund’s rule explains why an even count can still be paramagnetic.",
      "超出 18e 的两个电子分别占据 e₁g* 的两条轨道。按洪特规则，偶数电子体系也可以具有顺磁性。"),
    highlight: bi("The same Ni(II) d⁸ ion gives a different spin pattern in square-planar [Ni(CN)₄]²⁻.",
      "同样的 Ni(II) d⁸ 在平面四方 [Ni(CN)₄]²⁻ 中会给出不同的自旋排列。"),
    spectroscopy: bi("Triplet ground state, S = 1. Two unpaired electrons give a spin-only estimate of 2.83 μB.",
      "基态为三重态，S = 1。两个未成对电子对应的纯自旋磁矩估计为 2.83 μB。"),
  }),
];

const substituted = [
  build({ id: "hcoco4", name: bi("Cobalt tetracarbonyl hydride", "四羰基氢化钴"),
    category: "catalyst", formula: "HCo(CO)₄", metal: "Co", charge: 0,
    geometry: bi("Trigonal bipyramid", "三角双锥"), pointGroup: "C₃v",
    ligands: [["H", 1], ["CO", 4]],
    ligands3D: [place("hydride", "H", axes[2], 1.27), co(axes[3]), co(axes[0]),
      co([-0.5,0,Math.sqrt(3)/2]), co([-0.5,0,-Math.sqrt(3)/2])],
    dSplittingTitle: bi("Trigonal bipyramid limit", "三角双锥极限"),
    dLevels: [level("a₁ (dz²)", 86, 0), level("e (upper)", 45, 2, 2), level("e (lower)", 18, 2, 2)],
    note: bi("A hydride is X-type. H⁻ and four neutral carbonyls give Co(I) d⁸. Loss of CO opens the alkene binding site in cobalt hydroformylation.",
      "氢负配体为 X 型。一个 H⁻ 和四个中性羰基对应 Co(I) d⁸。钴催化氢甲酰化时先离去一个 CO，为烯烃打开位点。"),
    highlight: bi("The axial hydride lies opposite one CO. Three further CO groups occupy the equatorial plane.",
      "轴向氢负配体正对一个 CO，另外三个 CO 位于赤道面。"),
    spectroscopy: bi("An ideal C₃ᵥ CO set gives 2A₁ + E, hence three allowed stretching frequencies for four CO bonds.",
      "理想 C₃ᵥ 模型中四个 CO 伸缩分解为 2A₁ + E，因此有三个红外允许频率。"),
  }),
  build({ id: "memnco5", name: bi("Methylmanganese pentacarbonyl", "五羰基甲基锰"),
    category: "carbonyl", formula: "CH₃Mn(CO)₅", metal: "Mn", charge: 0,
    geometry: oct, pointGroup: "C₄v (local)", ligands: [["R", 1], ["CO", 5]],
    ligands3D: [place("methyl", "Me", axes[0], 1.46), ...axes.slice(1).map(co)],
    dSplittingTitle: split, dLevels: field(6),
    note: bi("Pick one of the four carbonyls at 90° to Me. Transfer of Me to that coordinated CO makes an acyl at Mn(I) and opens a site.",
      "找出与 Me 成 90° 的四个羰基。Me 迁移到其中一个已配位的 CO 后，在 Mn(I) 上形成酰基并腾出一个位点。"),
    highlight: bi("The 18e reactant gives a formal 16e acyl fragment before another donor binds. The trans CO cannot accept a direct cis migration.",
      "18e 反应物先给出形式 16e 的酰基片段，然后才结合另一个给体。反位 CO 无法直接接受这一步顺位迁移。"),
    spectroscopy: bi("In a trapping experiment, incoming ¹³CO can occupy the vacated site, cis to the newly formed acyl. Exchange can obscure this pattern.",
      "捕获实验中，外来 ¹³CO 可占据刚腾出的位点，位于新生酰基的顺位。后续配体交换可能掩盖此分布。"),
  }),
];

// Ideal donor skeletons isolate the selection rules. Rotations of methyl groups
// and lower symmetry in a real sample can lift degeneracies or allow weak bands.
function phosphineIsomer(id: "cis" | "trans" | "fac" | "mer", positions: number[],
  title: BiText, note: BiText, highlight: BiText, spectroscopy: BiText) {
  const p = positions.length;
  return build({
    id: "mo-" + id, metal: "Mo", name: title, category: "carbonyl",
    formula: id + (p === 2 ? "-Mo(CO)₄(PMe₃)₂" : "-Mo(CO)₃(PMe₃)₃"),
    pointGroup: { cis: "C₂v", trans: "D₄h", fac: "C₃v", mer: "C₂v" }[id] + " (local)",
    geometry: bi("Octahedral model", "八面体模型"), charge: 0, ligands: [["PR3", p], ["CO", 6-p]],
    ligands3D: axes.map((ax, i) => positions.includes(i) ? place("phosphine", "PMe₃", ax, 1.6) : co(ax)),
    dSplittingTitle: split, dLevels: field(6), note, highlight, spectroscopy,
  });
}
const isomers = [
  phosphineIsomer("cis", [0,2], bi("cis-Mo tetracarbonyl", "顺式四羰基双膦钼"),
    bi("Place the two phosphorus donors on adjacent axes. Two CO ligands are trans to P and two face each other.",
      "将两个磷给体放在相邻轴上。两个 CO 分别与 P 互为反位，另两个 CO 彼此相对。"),
    bi("Two CO environments in a static ¹³C NMR model can still give four IR bands. Each technique counts something different.",
      "静态 ¹³C NMR 模型仅有两类 CO，却可以出现四个红外峰。两种技术所数的对象不同。"),
    bi("C₂ᵥ, 2A₁ + B₁ + B₂. All four CO stretching modes are IR allowed.",
      "C₂ᵥ，2A₁ + B₁ + B₂。四个 CO 伸缩均为红外允许模式。")),
  phosphineIsomer("trans", [0,1], bi("trans-Mo tetracarbonyl", "反式四羰基双膦钼"),
    bi("Move one P donor opposite the other. The four CO ligands now form a square and the ideal skeleton has an inversion centre.",
      "将一个 P 给体移到另一个 P 的正对面。四个 CO 形成正方形，理想骨架具有反演中心。"),
    bi("Keeping both formula and 18e count fixed changes the IR pattern sharply. Inspect the four equivalent carbonyls in 3D.",
      "保持分子式和 18e 计数不变，红外峰型却明显改变。转动模型观察四个对称等价的羰基。"),
    bi("D₄ₕ, A₁g + B₁g + Eᵤ. Only doubly degenerate Eᵤ is IR active, giving one frequency.",
      "D₄ₕ，A₁g + B₁g + Eᵤ。只有二重简并的 Eᵤ 具有红外活性，给出一个频率。")),
  phosphineIsomer("fac", [0,2,4], bi("fac-Mo tricarbonyl", "面式三羰基三膦钼"),
    bi("All three P atoms define a triangular face. Every carbonyl lies opposite a P donor, so the three CO sites are equivalent.",
      "三个 P 构成一个三角形面。每个 CO 都位于一个 P 的反位，因此三个 CO 位点对称等价。"),
    bi("An ideal static ³¹P spectrum has one P environment before considering coupling or isotopic satellites.",
      "忽略耦合和同位素卫星峰时，理想静态 ³¹P 谱只反映一种磷环境。"),
    bi("C₃ᵥ, A₁ + E. One symmetric stretch and one doubly degenerate pair give two IR bands.",
      "C₃ᵥ，A₁ + E。一个对称伸缩和一组二重简并模式给出两个红外峰。")),
  phosphineIsomer("mer", [0,1,2], bi("mer-Mo tricarbonyl", "经式三羰基三膦钼"),
    bi("A trans P–Mo–P line and a third P define a plane through Mo. One CO lies trans to P and the other two are opposite each other.",
      "一对反位 P 与第三个 P 构成通过 Mo 的平面。一个 CO 位于 P 的反位，其余两个 CO 彼此相对。"),
    bi("Two ³¹P environments in a 2 to 1 ratio are expected for this static skeleton, independent of multiplet splitting.",
      "该静态骨架预计有两类磷环境，位点数之比为二比一。耦合导致的多重峰要另行分析。"),
    bi("C₂ᵥ, 2A₁ + B (axis convention dependent). All three frequencies are allowed.",
      "C₂ᵥ，2A₁ + B（B₁ 或 B₂ 取决于坐标轴约定）。三个频率均为红外允许。")),
];

const coordination = [
  build({ id: "fe-aqua", metal: "Fe", category: "coordination", formula: "[Fe(H₂O)₆]²⁺",
    name: bi("Hexaaquairon(II)", "六水合铁(II)离子"), charge: 2, geometry: oct, pointGroup: "O_h",
    ligands: [["H2O", 6]], ligands3D: axes.map(a => place("aqua", "H₂O", a, 1.5)),
    dSplittingTitle: bi("Weak field, high spin", "弱场，高自旋"), dLevels: field(6, false),
    note: bi("Six neutral waters leave Fe(II) d⁶. The energy cost of pairing favours two electrons in the upper set before pairing begins below.",
      "六个中性水配体对应 Fe(II) d⁶。成对代价较大，电子先分占五条轨道，再在低能组形成第一对。"),
    highlight: bi("t₂g⁴ eɡ² gives four unpaired electrons despite a formal count of 18. Compare the cyanido complex at the same oxidation state.",
      "t₂g⁴ eɡ² 有四个未成对电子，形式总数仍是 18e。对比相同氧化态下的氰配合物。"),
    spectroscopy: bi("Spin-only μ ≈ 4.90 μB. Orbital contributions can shift measured values away from this estimate.",
      "纯自旋磁矩约 4.90 μB。轨道贡献会使实测值偏离该估计。"),
  }),
  build({ id: "ferrocyanide", metal: "Fe", category: "coordination", formula: "[Fe(CN)₆]⁴⁻",
    name: bi("Hexacyanidoferrate(II)", "六氰合铁(II)酸根"), charge: -4, geometry: oct, pointGroup: "O_h",
    ligands: [["CN", 6]], ligands3D: axes.map(a => place("cyanide", "CN", a)),
    dSplittingTitle: bi("Strong field, low spin", "强场，低自旋"), dLevels: field(6),
    note: bi("Six CN⁻ ligands contribute −6. To obtain −4 overall requires Fe(II) d⁶. The large splitting favours pairing in the three lower orbitals.",
      "六个 CN⁻ 总形式电荷为 −6。配离子带 −4 电荷，所以金属是 Fe(II) d⁶。较大的分裂使电子优先在三条低能轨道中成对。"),
    highlight: bi("CN⁻ binds through carbon in this model. The nitrogen termini can act as additional donors to other metals in extended structures.",
      "模型中 CN⁻ 以碳端配位。氮端在延展结构中还可以连接其他金属中心。"),
    spectroscopy: bi("Diamagnetic t₂g⁶. Oxidation to ferricyanide removes one electron and generally raises ν(CN) as backbonding decreases.",
      "t₂g⁶ 呈抗磁性。氧化成铁(III)配合物时少一个电子，返馈减弱，ν(CN) 通常升高。"),
  }),
  build({ id: "ferricyanide", metal: "Fe", category: "coordination", formula: "[Fe(CN)₆]³⁻",
    name: bi("Hexacyanidoferrate(III)", "六氰合铁(III)酸根"), charge: -3, geometry: oct, pointGroup: "O_h",
    ligands: [["CN", 6]], ligands3D: axes.map(a => place("cyanide", "CN", a)),
    dSplittingTitle: bi("Low-spin d⁵", "低自旋 d⁵"), dLevels: field(5),
    note: bi("One-electron oxidation changes the charge from −4 to −3 without replacing ligands. Fe(III) retains five d electrons.",
      "单电子氧化使电荷从 −4 变成 −3，无需取代配体。Fe(III) 剩余五个 d 电子。"),
    highlight: bi("Low-spin d⁵ retains one unpaired electron in t₂g. Contrast the five unpaired electrons in its high-spin limit.",
      "低自旋 d⁵ 在 t₂g 中保留一个未成对电子。对照同一 d 电子数的高自旋极限，后者有五个。"),
    spectroscopy: bi("Paramagnetic. Intense charge-transfer absorption can dominate over weak d–d features.",
      "具有顺磁性。强烈的电荷转移吸收可能掩盖较弱的 d–d 跃迁。"),
  }),
  build({ id: "ni-cl4", metal: "Ni", category: "coordination", formula: "[NiCl₄]²⁻",
    name: bi("Tetrachloridonickelate(II)", "四氯合镍(II)酸根"), charge: -2,
    geometry: bi("Tetrahedral", "四面体"), pointGroup: "T_d",
    ligands: [["Cl", 4]], ligands3D: tetra.map(a => place("halide", "Cl", a)),
    dSplittingTitle: bi("Tetrahedral d⁸", "四面体 d⁸"), dLevels: field(8, false, "tet"),
    note: bi("Four chloride ligands favour a tetrahedral structure here. The lower e pair fills, leaving four electrons across the upper three t₂ orbitals.",
      "四个氯配体在这里倾向形成四面体。低能 e 组填满后，剩余四个电子分布在上方三条 t₂ 轨道中。"),
    highlight: bi("Ni(II), four ligands and 16e also describe [Ni(CN)₄]²⁻. The geometry and spin are different.",
      "Ni(II)、四配位、16e 也适用于 [Ni(CN)₄]²⁻，但两者的几何构型与自旋不同。"),
    spectroscopy: bi("Two unpaired electrons. Without an inversion centre the Laporte restriction is relaxed.",
      "有两个未成对电子。四面体没有反演中心，拉波特限制放宽。"),
  }),
  build({ id: "ni-cn4", metal: "Ni", category: "coordination", formula: "[Ni(CN)₄]²⁻",
    name: bi("Tetracyanidonickelate(II)", "四氰合镍(II)酸根"), charge: -2,
    geometry: bi("Square planar", "平面四方"), pointGroup: "D₄h",
    ligands: [["CN", 4]], ligands3D: axes.slice(0,4).map(a => place("cyanide", "CN", a)),
    dSplittingTitle: bi("Square-planar d⁸", "平面四方 d⁸"), dLevels: field(8, true, "square"),
    note: bi("Four carbon donors approach on the x and y axes. The strongly σ-antibonding dx²−y² orbital stays empty while the four lower levels fill.",
      "四个碳给体沿 x 与 y 轴靠近。强 σ 反键性的 dx²−y² 轨道保持空置，其余四条低能轨道填满。"),
    highlight: bi("Paired d⁸ is compatible with a 16e count. Ordering within the lower four orbitals depends on the ligand set.",
      "16e 也可以对应全部成对的 d⁸ 构型。下方四条轨道的具体能级次序取决于配体。"),
    spectroscopy: bi("Diamagnetic. Comparing magnetic behaviour with [NiCl₄]²⁻ tests the geometrical assignment.",
      "呈抗磁性。对比 [NiCl₄]²⁻ 的磁性，可检验几何构型的指认。"),
  }),
  build({ id: "cu-aqua", metal: "Cu", category: "coordination", formula: "[Cu(H₂O)₆]²⁺",
    name: bi("Elongated aquacopper(II)", "轴向拉长的水合铜(II)离子"), charge: 2,
    geometry: bi("Elongated octahedral model", "拉长八面体模型"), pointGroup: "D₄h (local)",
    ligands: [["H2O", 6]], ligands3D: axes.map((a,i) => place("aqua", "H₂O", a, i > 3 ? 1.95 : 1.44)),
    dSplittingTitle: bi("Tetragonal distortion", "四方畸变"),
    dLevels: [level("dx²−y²", 90, 1), level("dz²", 63, 2), level("dxy", 29, 2), level("dxz, dyz", 12, 2, 2)],
    note: bi("A d⁹ ion in an ideal octahedron has asymmetric occupation of the eɡ pair. Elongation along z stabilises dz² relative to dx²−y².",
      "理想八面体 d⁹ 离子在 eɡ 二重简并轨道中的占据不对称。沿 z 轴拉长后，dz² 相对 dx²−y² 降低。"),
    highlight: bi("This 4 + 2 model illustrates the Jahn–Teller effect. Solution hydration is dynamic and can involve other coordination numbers.",
      "用四短两长的模型说明 Jahn–Teller 效应。溶液中的水合结构会动态变化，也可能有其他配位数。"),
    spectroscopy: bi("One unpaired electron, S = ½. Anisotropic EPR can probe the local distortion.",
      "一个未成对电子，S = ½。电子顺磁共振的各向异性可用于研究局部畸变。"),
  }),
];

export const COMPARISON_COMPLEXES = [...hexacarbonyls, ...metallocenes, ...substituted, ...isomers, ...coordination];
