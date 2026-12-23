// Original research and methods. These are reading links, never runtime requests.
export const AI_SOURCES = {
  adam: {en:"Kingma & Ba · Adam", zh:"Adam 优化算法", url:"https://arxiv.org/abs/1412.6980"},
  mlp: {en:"Supervised neural networks", zh:"多层感知机与反向传播", url:"https://scikit-learn.org/stable/modules/neural_networks_supervised.html"},
  tmqm: {
    en:"tmQM 2024 · data and methods", zh:"tmQM 2024 数据与方法",
    url:"https://github.com/uiocompcat/tmQM/tree/ece824419c9006fe66436daf233822b75533b82f",
  },
  paper: {
    en:"Balcells & Skjelstad · original tmQM", zh:"tmQM 原始论文（2020 版）",
    url:"https://doi.org/10.1021/acs.jcim.0c01041",
  },
  linear: {
    en:"Linear models · least squares", zh:"最小二乘与线性模型",
    url:"https://scikit-learn.org/stable/modules/linear_model.html",
  },
  leakage: {
    en:"Model evaluation pitfalls", zh:"预处理与标签泄漏",
    url:"https://scikit-learn.org/stable/common_pitfalls",
  },
  neighbors: {
    en:"Nearest neighbours", zh:"近邻回归与距离",
    url:"https://scikit-learn.org/stable/modules/neighbors.html",
  },
  validation: {
    en:"Group-wise cross-validation", zh:"按组划分与交叉验证",
    url:"https://scikit-learn.org/stable/modules/cross_validation.html",
  },
  metrics: {
    en:"Regression and classification metrics", zh:"分类与回归评估指标",
    url:"https://scikit-learn.org/stable/modules/model_evaluation.html",
  },
  stump: {
    en:"Classification trees · Gini impurity", zh:"分类树与基尼不纯度",
    url:"https://scikit-learn.org/stable/modules/generated/sklearn.tree.DecisionTreeClassifier.html",
  },
  spin: {
    en:"Spin splitting with neural networks", zh:"过渡金属自旋能差的神经网络研究",
    url:"https://arxiv.org/abs/1702.05771",
  },
  graph: {
    en:"Gilmer et al. · neural message passing", zh:"量子化学中的图消息传递",
    url:"https://arxiv.org/abs/1704.01212",
  },
  bayes: {
    en:"LibreTexts · Bayes’ theorem", zh:"贝叶斯定理与先验",
    url:"https://stats.libretexts.org/Bookshelves/Probability_Theory/Probability_Mathematical_Statistics_and_Stochastic_Processes_%28Siegrist%29/02%3A_Probability_Spaces/2.04%3A_Conditional_Probability",
  },
  binomial: {
    en:"LibreTexts · binomial detection model", zh:"二项分布与检出概率",
    url:"https://stats.libretexts.org/Bookshelves/Introductory_Statistics/Introductory_Statistics_%28Lane%29/05%3A_Probability/5.07%3A_Binomial_Distribution",
  },
  spectra: {
    en:"IR structure elucidation with ML", zh:"机器学习与红外结构解析",
    url:"https://www.nature.com/articles/s42004-024-01341-w",
  },
  fingerprint: {
    en:"Reaction fingerprints and classification", zh:"反应指纹与反应分类",
    url:"https://pubmed.ncbi.nlm.nih.gov/25541888/",
  },
  map: {
    en:"Atom-to-atom mapping in organic reactions", zh:"有机反应的原子映射",
    url:"https://www.nature.com/articles/s41467-024-46364-y",
  },
  gp: {
    en:"Rasmussen & Williams · GP regression", zh:"高斯过程回归（第 2 章）",
    url:"https://gaussianprocess.org/gpml/chapters/RW2.pdf",
  },
  ucb: {
    en:"Srinivas et al. · GP optimisation", zh:"高斯过程与上置信界策略",
    url:"https://arxiv.org/abs/0912.3995",
  },
  optim: {
    en:"Shields et al. · Bayesian reaction optimisation", zh:"化学反应的贝叶斯优化",
    url:"https://www.nature.com/articles/s41586-021-03213-y",
  },
  mechanistic: {
    en:"Mechanistic ML for activation energies", zh:"机理信息与活化能预测",
    url:"https://pubs.rsc.org/en/content/articlelanding/2021/sc/d0sc04896h",
  },
  conformal: {
    en:"Angelopoulos & Bates · conformal prediction", zh:"保形预测与覆盖率",
    url:"https://arxiv.org/abs/2107.07511",
  },
  equivariant: {
    en:"Equivariant molecular Hamiltonians", zh:"分子哈密顿量的等变表示",
    url:"https://arxiv.org/abs/2109.12083",
  },
  e3nn: {
    en:"e3nn · Euclidean neural networks", zh:"欧氏对称性与等变神经网络",
    url:"https://arxiv.org/abs/2207.09453",
  },
  units: {
    en:"NIST · energy equivalents", zh:"NIST 能量单位换算",
    url:"https://physics.nist.gov/cuu/Constants/factorlist.html",
  },
} as const;
export type AIReference = keyof typeof AI_SOURCES;
