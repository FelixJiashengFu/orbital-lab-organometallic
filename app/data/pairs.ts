import type { BiText } from "../lib/i18n";

export type Comparison = {
  ids: [string,string];
  focus: BiText;
  conclusion: BiText;
};
function pair(a:string, b:string, en:string, zh:string, explain:string, explainZh:string): Comparison {
  return {ids:[a,b],focus:{en,zh},conclusion:{en:explain,zh:explainZh}};
}

// Each atlas entry participates in a matched question. The reader can also
// override the suggested partner to inspect any other member of the atlas.
export const PAIRS: Comparison[] = [
  pair("ferrocene","ferrocenium","One-electron oxidation","单电子氧化",
    "Both rings stay η⁵. Removing a metal-rich electron changes Fe(II) d⁶ to Fe(III) d⁵ and creates a single occupation.",
    "两只环保持 η⁵。失去一个以金属为主的电子，使 Fe(II) d⁶ 变成 Fe(III) d⁵，并产生一条单占轨道。"),
  pair("cobaltocene","cobaltocenium","Remove a weakly antibonding electron","移走一个弱反键电子",
    "CoCp₂ loses its nineteenth electron on oxidation. The cation is diamagnetic. Compare the opposite change in the ferrocene pair.",
    "二茂钴氧化失去第 19 个电子，阳离子变为抗磁性。对比二茂铁氧化后相反的磁性变化。"),
  pair("nickelocene","ni-cn4","A sandwich and a square","夹心与平面四方",
    "Both are Ni(II) d⁸. The high-lying pair in nickelocene accommodates two singles. The square-planar ion fills four lower orbitals with pairs.",
    "两者均为 Ni(II) d⁸。二茂镍的上方二重简并组容纳两个单占电子，平面四方配离子则将四条低能轨道全部填成对。"),
  pair("cp2ticl2","cp2zrcl2","A change of period","同族换周期",
    "Exchanging Ti for Zr preserves d⁰ and the 16e count in the bent sandwich. Orbital size, bond lengths and insertion barriers need not stay the same.",
    "将钛换成锆，弯曲夹心构型仍为 d⁰、16e。轨道大小、键长与插入能垒却未必相同。"),
  pair("cr-arene-co3","cymantrene","Two piano stools","两种钢琴凳构型",
    "An η⁶-arene and an η⁵-Cp⁻ each supply 6e ionically. Changing Cr(0) to Mn(I) compensates the extra negative charge while preserving d⁶.",
    "η⁶-芳烃与 η⁵-Cp⁻ 按离子法各给 6e。Cr(0) 换成 Mn(I) 抵消配体增加的负电荷，d⁶ 保持不变。"),
  pair("cr-benzene","crco6","The same metal and count","相同金属与电子数",
    "Two neutral 6e arenes or six neutral 2e carbonyls both complete an 18e shell at Cr(0). Number of ligand molecules and donation are separate quantities.",
    "两个中性 6e 芳烃或六个中性 2e 羰基，均使 Cr(0) 达到 18e。配体分子数和给电子数应分开计算。"),
  pair("vco6","vco6-minus","Reduction without substitution","无取代的还原",
    "Both have six CO ligands. Adding an electron fills the hole in the low-spin t₂g set and can enhance backbonding.",
    "两者均有六个羰基。多出的电子填入低自旋 t₂g 组的空缺，并可增强返馈。"),
  pair("tico6","feco6","Ends of the d⁶ series","d⁶ 系列的两端",
    "Although both are formally d⁶, the titanium dianion is the stronger π donor to CO. Its C–O stretch lies well below that of the iron dication.",
    "两者形式上都是 d⁶，钛双阴离子向 CO 的 π 返馈更强，其 C–O 伸缩波数明显低于铁双阳离子。"),
  pair("mnco6-plus","memnco5","Replace CO with Me⁻","把一个 CO 换成 Me⁻",
    "The change from neutral CO to anionic methyl lowers overall charge by one while leaving Mn(I) d⁶ intact. The methyl can now migrate to a cis carbonyl.",
    "中性 CO 换成带负电的甲基，总电荷降低一，Mn(I) d⁶ 保持不变。此时甲基可向顺位羰基迁移。"),
  pair("feco5","hcoco4","Replace an axial CO with H⁻","轴向羰基换成氢负配体",
    "Fe(0) and Co(I) are both d⁸. Substituting one axial donor lowers the symmetry of the carbonyl set. The ideal IR counts are two and three, respectively.",
    "Fe(0) 与 Co(I) 均为 d⁸。替换一个轴向给体会降低羰基骨架的对称性，理想红外峰数分别为二和三。"),
  pair("mn2co10","co2co8","Per-metal counting","逐金属计数",
    "Both dimers use one metal–metal bond. Relative to each Mn, each Co contributes two more group electrons and needs two fewer electrons from CO.",
    "两个二聚体都含一条金属–金属键。每个 Co 比 Mn 多贡献两个族价电子，相应地少需要两个来自 CO 的电子。"),
  pair("mo-cis","mo-trans","Cis or trans?","顺式还是反式？",
    "The phosphines are 90° apart in cis and 180° apart in trans. Ideal CO stretching spectra show four versus one allowed frequencies at the same count.",
    "顺式的两个膦夹角为 90°，反式为 180°。电子总数相同，理想 CO 伸缩却分别允许四个和一个红外频率。"),
  pair("mo-fac","mo-mer","A face or a meridian?","面式还是经式？",
    "The facial CO groups are all mutually cis. The meridional structure contains a trans pair. Static ³¹P NMR distinguishes one P environment from two.",
    "面式的三个 CO 彼此均为顺位。经式则含一对反位 CO。静态 ³¹P NMR 可区分一种与两种磷环境。"),
  pair("fe-aqua","ferrocyanide","Spin at fixed oxidation state","固定氧化态比较自旋",
    "Both ions are Fe(II), d⁶ and 18e. Pairing all six electrons in t₂g is favoured for cyanide. The aqua ion leaves four electrons unpaired.",
    "两个离子均为 Fe(II)、d⁶、18e。氰配体有利于六个电子全部在 t₂g 中成对，水合离子则留下四个未成对电子。"),
  pair("ferricyanide","cu-aqua","Two routes to one unpaired electron","单占轨道来自哪一组？",
    "Low-spin d⁵ Fe(III) and d⁹ Cu(II) each have one single occupation, in different sets. Strong axial distortion is especially characteristic of the latter.",
    "低自旋 d⁵ 的 Fe(III) 与 d⁹ 的 Cu(II) 各有一个未成对电子，但分属不同轨道组。明显的轴向畸变在后者尤为典型。"),
  pair("ni-cl4","zeise","Four sites and d⁸","四配位 d⁸ 的不同几何",
    "Count the η² alkene as one site. Both centres have four sites and 16e, but the weak-field nickel ion is tetrahedral and the platinum anion is square planar.",
    "将 η²-烯烃记作一个配位位置。两个中心均有四个位点和 16e，但弱场镍离子为四面体，铂配阴离子为平面四方。"),
  pair("nico4","pd-pph3-4","Tetrahedral d¹⁰ precursors","四面体 d¹⁰ 配合物",
    "Both group-10 metals accept four L donors. Exchanging CO for bulky phosphines and moving to Pd changes ligand exchange and the tendency to form low-coordinate fragments.",
    "两个第 10 族金属都结合四个 L 给体。把 CO 换成大位阻膦并将金属换成 Pd，会改变配体交换和生成低配位片段的倾向。"),
  pair("vaska","wilkinson","Square-planar d⁸ catalysts","平面四方 d⁸ 配合物",
    "Vaska’s complex carries an IR reporter CO. Wilkinson’s catalyst can instead release a phosphine before oxidative addition. A 16e count permits several pathways.",
    "瓦斯卡配合物带有可用红外追踪的 CO。威尔金森催化剂可在氧化加成前释放膦。16e 计数允许多条不同路径。"),
  pair("grubbs2","schrock-mo","Two metathesis platforms","两类复分解催化中心",
    "The Ru model counts the alkylidene as neutral L. The high-valent Mo model uses X₂. The coordination spheres and formal conventions must both be specified.",
    "钌模型将亚烷基按中性 L 计数，高价钼模型则采用 X₂。比较时需要同时说明配位环境和形式记账约定。"),
  pair("fischer-carbene","rh-co2-i2","Carbonyl ligands in different roles","羰基配体的不同角色",
    "The tungsten carbonyls help stabilise a low-valent Fischer carbene environment. A coordinated CO in the Rh cycle becomes part of an acyl group and ultimately the acid product.",
    "钨上的羰基有助于稳定低价 Fischer 卡宾环境。铑循环中的配位 CO 则可进入酰基，最终成为酸产物的一部分。"),
];
