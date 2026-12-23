import type { SourceId } from "./sources";
import type { BiText } from "../lib/i18n";

const text = (en: string, zh: string): BiText => ({en, zh});

export const EXPERIMENTS = [
  { id: "angular", name: text("3D d orbitals", "三维 d 轨道"), sources: ["harmonics","aom","aomsigma","salc"] },
  { id: "field", name: text("Ligand field", "配体场"), sources: ["field", "spin", "cfse", "jt"] },
  { id: "symmetry", name: text("CO symmetry", "羰基对称性"), sources: ["ir","symmetry","carbonyl"] },
  { id: "isotope", name: text("Isotope shift", "同位素位移"), sources: ["isotope","back"] },
  { id: "beta", name: text("β-H geometry", "β-氢几何"), sources: ["alkyl", "insert"] },
  { id: "kinetics", name: text("Rate & selectivity", "速率与选择性"), sources: ["eyring", "tst"] },
] as const satisfies readonly { id: string; name: BiText; sources: readonly SourceId[] }[];

export type ExperimentId = typeof EXPERIMENTS[number]["id"];
export type Mode = { symbol: string; dimension: number; ir: boolean; raman: boolean };
function mode(symbol: string, dimension: number, ir: boolean, raman = true): Mode {
  return { symbol, dimension, ir, raman };
}
const a = mode("A₁",1,true);
const e = mode("E",2,true);

export const CO_SYMMETRY = [
  { complex: "crco6", formula: "Cr(CO)₆", pg: "O_h", sites: [6],
    modes: [mode("A₁g",1,false), mode("Eg",2,false), mode("T₁ᵤ",3,true,false)],
    note: text("The inversion centre separates IR and Raman fundamentals. All six carbonyls are equivalent.",
      "反演中心使红外与拉曼基频互斥。六个羰基位点全部等价。") },
  { complex: "nico4", formula: "Ni(CO)₄", pg: "T_d", sites: [4],
    modes: [mode("A₁",1,false),mode("T₂",3,true)],
    note: text("The triply degenerate T₂ mode is both IR and Raman active. The symmetric A₁ stretch has no net dipole change.",
      "三重简并 T₂ 模式同时具有红外和拉曼活性。全对称 A₁ 伸缩没有净偶极矩变化。") },
  { complex: "feco5", formula: "Fe(CO)₅", pg: "D₃h", sites: [2,3],
    modes: [mode("A₁′",1,false), mode("A₁′",1,false), mode("A₂″",1,true,false), mode("E′",2,true)],
    note: text("Static axial and equatorial sites can average in fast-exchange NMR. The two allowed IR frequencies remain distinct in the ideal trigonal bipyramid.",
      "轴向与赤道位点在快速交换的核磁谱中可被平均。理想三角双锥仍有两个不同的红外允许频率。") },
  { complex: "mo-cis", formula: "cis-M(CO)₄L₂", pg: "C₂v", sites: [2,2],
    modes: [a,a,mode("B₁",1,true),mode("B₂",1,true)],
    note: text("Two A₁ modes of the same symmetry can mix and have different frequencies. The two pairs of CO sites give four allowed frequencies.",
      "两条 A₁ 模式对称性相同，仍能相互混合并具有不同频率。两类 CO 位点共给出四个允许频率。") },
  { complex: "mo-trans", formula: "trans-M(CO)₄L₂", pg: "D₄h", sites: [4],
    modes: [mode("A₁g",1,false),mode("B₁g",1,false),mode("Eᵤ",2,true,false)],
    note: text("The two Eᵤ components transform as in-plane x and y. Their common frequency gives one ideal IR band.",
      "Eᵤ 的两个分量分别按平面内 x、y 方向变换，共用同一频率，因此只产生一个理想红外峰。") },
  { complex: "mo-fac", formula: "fac-M(CO)₃L₃", pg: "C₃v", sites: [3], modes: [a,e],
    note: text("A threefold rotation relates all three sites. The E pair is degenerate, while the A₁ mode has its own frequency.",
      "三重旋转把三个位置联系起来。E 组二重简并，A₁ 模式有独立频率。") },
  { complex: "mo-mer", formula: "mer-M(CO)₃L₃", pg: "C₂v", sites: [2,1], modes: [a,a,mode("B₁",1,true)],
    note: text("With the trans pair on x and the C₂ axis on z, the antisymmetric pair gives B₁. Interchanging x and y changes the name to B₂ but not the band count.",
      "取反位对沿 x、二重轴沿 z，则反对称组合为 B₁。互换 x 与 y 可把名称变为 B₂，峰数不变。") },
  { complex: "hcoco4", formula: "HCo(CO)₄", pg: "C₃v", sites: [1,3], modes: [a,a,e],
    note: text("One axial CO contributes an A₁ coordinate. The three equatorial CO add A₁ + E. The two A₁ modes can couple.",
      "一个轴向 CO 贡献 A₁ 坐标，三个赤道 CO 贡献 A₁ + E。两条 A₁ 模式可发生耦合。") },
];

export const ALKYLS = [
  { id: "ethyl", formula: "M–CH₂–CH₃", h: 3, back: ["H","H","H"],
    explanation: text("All three β hydrogens are candidates. Rotate by 120° to align another one.", "三个 β 氢都可参与。转过 120°，另一个氢便会对齐。") },
  { id: "propyl", formula: "M–CH₂–CH₂Me", h: 2, back: ["H","H","Me"],
    explanation: text("The β carbon has two H atoms and one methyl group. Only an H aligned with M can transfer on this path.", "β 碳有两个氢和一个甲基。这条路径只允许对准 M 的氢转移。") },
  { id: "isobutyl", formula: "M–CH₂–CHMe₂", h: 1, back: ["H","Me","Me"],
    explanation: text("The single β hydrogen makes the alignment requirement easy to isolate. A methyl group pointing at M does not qualify.", "只有一个 β 氢，便于单独考察取向条件。指向 M 的甲基不满足要求。") },
  { id: "neopentyl", formula: "M–CH₂–CMe₃", h: 0, back: ["Me","Me","Me"],
    explanation: text("The β carbon has four carbon neighbours. All nine methyl hydrogens are at γ positions, so rotation cannot unlock this path.", "β 碳与四个碳相连。九个甲基氢都处在 γ 位，转动也无法满足这条路径。") },
];
