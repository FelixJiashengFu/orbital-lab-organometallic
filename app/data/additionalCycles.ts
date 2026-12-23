import type { CatalyticCycleDef, CycleNode } from "./cycles";

const t = (en: string, zh: string) => ({ en, zh });
type Text = ReturnType<typeof t>;
function step(id: string, formula: string, os: string, count: number, stepDelta: string, stepToNext: Text, inOut: Text, explanation: Text): CycleNode {
  return { id, formula, os, vec: count + "e⁻", stepDelta, stepToNext, inOut, explanation };
}

const add = "OS 0 · VEC +2";
const drop = "OS 0 · VEC −2";
const oa = "OS +2 · VEC +2";
const re = "OS −2 · VEC −2";
const co = "Co(+I) d⁸";
const zr = "Zr(+IV) d⁰";
const pd = "Pd(+II) d⁸";
const pt = "Pt(+II) d⁸";

export const ADDITIONAL_CYCLES: CatalyticCycleDef[] = [
  {
    id: "hydroformylation", name: t("Cobalt hydroformylation", "钴催化氢甲酰化"),
    badge: t("Co(I) ⇄ Co(III) · C₁ growth", "Co(I) ⇄ Co(III) · 增加一个碳"),
    overallReaction: "RCH=CH₂ + CO + H₂ → RCH₂CH₂CHO",
    summary: t("HCo(CO)₄ ⇄ HCo(CO)₃ + CO supplies the 16e species. Follow the linear branch with R′ = RCH₂CH₂. The hydrogenolysis step uses one limiting mononuclear model.",
      "HCo(CO)₄ ⇄ HCo(CO)₃ + CO 提供 16e 物种。沿直链产物路径追踪 R′ = RCH₂CH₂。氢解步骤采用一种单核极限模型。"),
    nodes: [
      step("hf-h", "HCo(CO)₃", co, 16, add, t("Alkene binding", "烯烃配位"), t("Enters RCH=CH₂", "进入 RCH=CH₂"),
        t("CO and alkene compete for a site. More CO can shift the pre-equilibrium back towards saturated HCo(CO)₄.",
          "CO 与烯烃竞争同一个位点。增加 CO 可使预平衡移向饱和的 HCo(CO)₄。")),
      step("hf-pi", "HCo(CO)₃(alkene)", co, 18, drop, t("1,2-Insertion", "1,2-插入"), t("Choose an orientation", "选择烯烃取向"),
        t("Delivering H to the internal carbon and Co to the terminal carbon gives the linear alkyl. Reversing the orientation gives the branched path.",
          "氢加到内侧碳、钴加到末端碳，得到直链烷基。反过来则进入支链路径。")),
      step("hf-r", "R′Co(CO)₃", co, 16, add, t("CO capture", "捕获 CO"), t("Enters CO", "进入 CO"),
        t("The new alkyl occupies one site and can undergo β-H elimination. CO capture competes with that reverse step.",
          "新烷基占据一个位点，也可能发生 β-氢消除。CO 配位与这条逆反应路径竞争。")),
      step("hf-rco", "R′Co(CO)₄", co, 18, drop, t("1,1-Migration", "1,1-迁移"), t("Alkyl → acyl", "烷基变酰基"),
        t("R′ migrates onto a cis carbonyl. This CO supplies the aldehyde carbon. Exchange can scramble the identity of an incoming labelled CO.",
          "R′ 迁移到顺位羰基碳上，该碳成为醛基碳。若有羰基交换，刚进入的标记 CO 未必就是这个 CO。")),
      step("hf-acyl", "R′C(O)Co(CO)₃", co, 16, oa, t("H₂ oxidative addition", "H₂ 氧化加成"), t("Enters H₂", "进入 H₂"),
        t("The acyl counts as one X ligand. In this route a vacant site permits activation of H₂, giving a formal Co(III) acyl dihydride.",
          "酰基计作一个 X 配体。这条路径中配位空位允许活化 H₂，得到形式上的 Co(III) 酰基二氢化物。")),
      step("hf-hh", "H₂Co(COR′)(CO)₃", "Co(+III) d⁶", 18, re, t("C–H reductive elimination", "C–H 还原消除"), t("Releases R′CHO", "释放 R′CHO"),
        t("One hydride couples with the acyl carbon. The other stays on cobalt so the next alkene can enter.",
          "一个氢负配体与酰基碳偶联，另一个留在钴上，下一分子烯烃可以进入循环。")),
    ],
  },
  {
    id: "polymerization", name: t("Zirconocene chain growth", "茂锆催化链增长"),
    badge: t("Zr(IV) · d⁰ propagation", "Zr(IV) · d⁰ 链增长"),
    overallReaction: "[Cp₂Zr–R]⁺ + n CH₂=CH₂ → [Cp₂Zr–(CH₂CH₂)ₙR]⁺",
    summary: t("Two insertions show how the occupied and free sites trade places. R becomes a longer chain on each pass. Counterions, reversible contacts and termination are omitted.",
      "连续两次插入展示链与空位如何交换位置。每轮结束后 R 代表更长的链。此处省略反离子、可逆接触与终止步骤。"),
    nodes: [
      step("zr-a", "[Cp₂Zr–R]⁺", zr, 14, add, t("Bind ethylene at B", "乙烯在 B 位配位"), t("Chain at A", "链位于 A"),
        t("Alkylation and ionisation of a precursor can generate this electrophilic cation. Counting the two Cp⁻ caps and R⁻ gives Zr(IV).",
          "前体经烷基化和离子化可形成这一亲电性阳离子。两个 Cp⁻ 和一个 R⁻ 对应 Zr(IV)。")),
      step("zr-ab", "[Cp₂ZrR(C₂H₄)]⁺", zr, 16, drop, t("Insert into Zr–R", "插入 Zr–R 键"), t("R₁ = CH₂CH₂R", "R₁ = CH₂CH₂R"),
        t("The chain end bonds to one ethylene carbon as Zr bonds to the other. The chain moves to B and the former A site opens.",
          "链末端与乙烯的一个碳成键，锆与另一个碳成键。链移至 B，原先的 A 位腾空。")),
      step("zr-b", "[Cp₂Zr–R₁]⁺", zr, 14, add, t("Bind ethylene at A", "乙烯在 A 位配位"), t("Chain at B", "链位于 B"),
        t("The new alkyl is still X-type. The metal remains d⁰. Chain transfer or β-H elimination can compete with the next monomer.",
          "新烷基仍为 X 型，金属依然是 d⁰。链转移或 β-氢消除可与下一分子单体的进入竞争。")),
      step("zr-ba", "[Cp₂ZrR₁(C₂H₄)]⁺", zr, 16, drop, t("Repeat insertion", "再次插入"), t("R₂ = CH₂CH₂R₁", "R₂ = CH₂CH₂R₁"),
        t("After the second insertion the chain returns to A, now four carbons longer. The active-site pattern repeats even though the molecule has grown.",
          "第二次插入后，链回到 A 位，已增加四个碳。活性位点的排列恢复了，分子却在增长。")),
    ],
  },
  {
    id: "amination", name: t("Buchwald–Hartwig amination", "布赫瓦尔德–哈特维希胺化"),
    badge: t("Pd(0) ⇄ Pd(II) · C–N", "Pd(0) ⇄ Pd(II) · C–N 成键"),
    overallReaction: "ArBr + HNR₂ + Base → ArNR₂ + [BaseH]Br",
    summary: t("One monophosphine path with L = PR₃. Only the main donor contacts are counted. Amine, base and ligand identity can change the sequence and resting state.",
      "这里展示单膦路径，L = PR₃，仅计主要给体接触。胺、碱和配体的种类都可能改变步骤顺序和静息态。"),
    nodes: [
      step("cn-pd", "LPd", "Pd(0) d¹⁰", 12, oa, t("Oxidative addition", "氧化加成"), t("Enters ArBr", "进入 ArBr"),
        t("A bulky monophosphine can support a low-coordinate Pd centre. Cleaving Ar–Br installs two X donors. Solvent or arene contacts are omitted.",
          "大位阻单膦可稳定低配位钯中心。切断 Ar–Br 后引入两个 X 型给体。图中省略溶剂或芳环的弱接触。")),
      step("cn-br", "LPd(Ar)Br", pd, 14, add, t("Amine binding", "胺配位"), t("Enters HNR₂", "进入 HNR₂"),
        t("The neutral amine binds via its nitrogen lone pair. Binding can make the N–H proton easier to remove.",
          "中性胺以氮孤对电子配位。配位后 N–H 上的质子可能更容易被移走。")),
      step("cn-nh", "LPd(Ar)Br(HNR₂)", pd, 16, drop, t("Deprotonation and Br⁻ loss", "去质子并脱去 Br⁻"), t("Base accepts H⁺", "碱接受 H⁺"),
        t("Deprotonation changes an L donor to X. Departure of bromide gives a neutral three-coordinate amido complex. This arrow groups proton and ligand transfer.",
          "去质子使 L 给体变为 X 给体。溴离子离去后，形成中性三配位氨基钯。此箭头合并了质子转移与配体离去。")),
      step("cn-n", "LPd(Ar)(NR₂)", pd, 14, re, t("C–N reductive elimination", "C–N 还原消除"), t("Releases ArNR₂", "释放 ArNR₂"),
        t("Using the σ-amido convention, Ar and NR₂ are two X ligands. Their coupling forms the arylamine and regenerates Pd(0).",
          "按 σ 氨基模型，Ar 和 NR₂ 是两个 X 配体。两者偶联得到芳胺，同时再生 Pd(0)。")),
    ],
  },
  {
    id: "hydrosilylation", name: t("Chalk–Harrod hydrosilylation", "Chalk–Harrod 硅氢加成"),
    badge: t("Pt(0) ⇄ Pt(II) · C–Si", "Pt(0) ⇄ Pt(II) · C–Si 成键"),
    overallReaction: "RCH=CH₂ + HSiR′₃ → RCH₂CH₂SiR′₃",
    summary: t("An ideal L₂Pt cycle with neutral 2e donors illustrates the classical hydride insertion route. The modified mechanism inserts into Pt–Si instead.",
      "用带两个中性 2e 给体的 L₂Pt 模型展示经典的 Pt–H 插入路径。修正机理中烯烃则插入 Pt–Si 键。"),
    nodes: [
      step("si-pt", "L₂Pt", "Pt(0) d¹⁰", 14, oa, t("Si–H oxidative addition", "Si–H 氧化加成"), t("Enters HSiR′₃", "进入 HSiR′₃"),
        t("Si–H cleavage gives one hydride and one silyl. Both count as X donors, raising the oxidation state by two.",
          "断裂 Si–H 键得到氢负配体和硅基。两者都按 X 型给体计数，铂的氧化态升高二。")),
      step("si-h", "L₂PtH(SiR′₃)", pt, 16, add, t("Alkene binding", "烯烃配位"), t("Enters RCH=CH₂", "进入 RCH=CH₂"),
        t("Binding a neutral alkene supplies two electrons. An actual catalyst may lose a donor before binding the alkene.",
          "中性烯烃配位提供两个电子。实际催化剂也可能先解离一个给体，再结合烯烃。")),
      step("si-pi", "L₂PtH(SiR′₃)(π)", pt, 18, drop, t("Insertion into Pt–H", "插入 Pt–H 键"), t("Forms a Pt alkyl", "形成烷基铂"),
        t("On the linear branch H goes to the internal carbon. The terminal carbon bonds to Pt and is now poised to couple with Si.",
          "直链路径中，氢转移至内侧碳，末端碳与铂成键，为随后和硅偶联作准备。")),
      step("si-c", "L₂Pt(alkyl)(SiR′₃)", pt, 16, re, t("C–Si reductive elimination", "C–Si 还原消除"), t("Releases alkylsilane", "释放烷基硅烷"),
        t("C–Si formation couples alkyl and silyl ligands. In the modified route the final coupling would instead form a C–H bond.",
          "烷基与硅基偶联形成 C–Si 键。若走修正路径，最后一步形成的将是 C–H 键。")),
    ],
  },
];
