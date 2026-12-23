# Orbital Lab · 有机金属与配位化学学习讲义

[English edition](./study-guide.en.md) · [进入互动实验室](https://felixjiashengfu.github.io/orbital-lab-organometallic/#learn) · [AI 专题讲义](./ai-guide.zh.md)

先读推导，再独立回答每节末尾的问题，最后展开解析。每节均可直接打开相关三维结构、实验或机理动画。

电子计数为形式记账，通常按单个金属中心计算。图示几何经过理想化，实测谱值随条件而变。模型能量与模拟峰形用于解释趋势。

## 目录

- [01 · 形式计数](#topic-count)
- [02 · 配体场与自旋](#topic-field)
- [03 · 金属与配体成键](#topic-bond)
- [04 · 光谱与结构](#topic-spectra)
- [05 · 基元反应](#topic-steps)
- [06 · 催化循环](#topic-cycles)
- [07 · 动力学](#topic-rates)
- [08 · 综合推断](#topic-cases)
- [09 · 轨道与对称性](#topic-symmetry)
- [10 · 电子计数专项练习](#practice)

## 直接进入实验

[三维 d 轨道](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/angular) · [配体场](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field) · [羰基对称性](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/symmetry) · [同位素位移](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/isotope) · [β-氢几何](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/beta) · [速率与选择性](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/kinetics)

<a id="topic-count"></a>

## 01 · 形式计数

### 01 · 总电荷该算在哪里？

`OS(M) = Q − Σqᵢ     ·     dⁿ = group − OS`

先圈出配位实体。只把圈内配体的形式电荷相加，再反求金属氧化态。圈外的反离子负责平衡整份盐的电荷。

K[PtCl₃(C₂H₄)]·H₂O 中，配阴离子带 −1 电荷。三个 Cl⁻ 与中性乙烯给出 Pt(+II)。第 10 族减 2 得 d⁸，再加四个 2e 给体，得到 16e。

> **易错点**  这里的 K⁺ 和结晶水都不直接向 Pt 给电子。

**[Rh(CO)₂I₂]⁻ 中的铑是何种 d 构型？**

- **A**   d¹⁰
- **B**   d⁸
- **C**   d⁶

<details>
<summary>展开答案与推理</summary>

**B**  Rh + 2(−1) = −1，故为 Rh(I)。第 9 族减 1 得 d⁸。CO 的形式电荷为零。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/charge) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/charge) · [蔡斯盐](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/zeise) · [电子计数沙盒](https://felixjiashengfu.github.io/orbital-lab-organometallic/#counting)

延伸阅读  [氧化态](https://goldbook.iupac.org/terms/view/O04365) · [电子计数与 18e 规则](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/10%3A_Organometallic_Chemistry/10.01%3A_Organometallic_Complexes/10.1.04%3A_Electron_Counting_and_the_18_Electron_Rule)

### 02 · 两种计数法为何相等？

`VEC = g − Q + Σe(covalent) = dⁿ + Σe(ionic)`

在单核配合物的离子模型中，普通 X 配体形式上从金属分得一个电子。配体给电子数多算一个，金属 d 电子数便少算一个。

瓦斯卡配合物按离子法为 8 + 2(Cl) + 2(CO) + 4(P) = 16。中性法为 9 + 1 + 2 + 4 = 16。

> **易错点**  只有从中性金属族序数起算才直接减去 Q。用氧化态得到 d 电子数时，Q 已经计入。

**中性法计算 [V(CO)₆]⁻，负电荷要怎样处理？**

- **A**   0e
- **B**   −1e
- **C**   +1e

<details>
<summary>展开答案与推理</summary>

**C**  5 + 12 − (−1) = 18。等价地，V(−I) 为 d⁶，配体共给 12e。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/methods) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/methods) · [瓦斯卡配合物](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/vaska) · [六羰基钒](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/vco6) · [六羰基合钒(−I)酸根](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/vco6-minus) · [电子计数沙盒](https://felixjiashengfu.github.io/orbital-lab-organometallic/#counting)

延伸阅读  [电子计数与 18e 规则](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/10%3A_Organometallic_Chemistry/10.01%3A_Organometallic_Complexes/10.1.04%3A_Electron_Counting_and_the_18_Electron_Rule) · [氧化态](https://goldbook.iupac.org/terms/view/O04365)

### 03 · 分清 η、κ 和 μ

`η⁵-Cp  ·  κ²-N,N′-en  ·  μ₂-CO`

η 表示参与配位的连续原子数。κ 指明配位原子，μ 描述跨金属的桥联。先辨认数字修饰的是哪一种结构信息。

一个 η⁵-Cp 以五个相邻碳参与配位，作为 Cp⁻ 给出 6e。一个 κ²-en 给出两对孤对电子。一个 μ₂-CO 连接两个金属。

> **易错点**  这些符号描述连接方式。判断给电子数还要结合形式电荷与成键模型。

**[Cr(en)₃]³⁺ 中的 en 全为双齿，有几个氮原子配位？**

- **A**   3
- **B**   6
- **C**   9

<details>
<summary>展开答案与推理</summary>

**B**  三个分子各用两个 N 原子。六个给体合计 12e，加 Cr(III) 的 3e 得 15e。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/notation) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/notation) · [二茂铁](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ferrocene) · [八羰基二钴](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/co2co8) · [电子计数沙盒](https://felixjiashengfu.github.io/orbital-lab-organometallic/#counting)

延伸阅读  [哈普托数](https://goldbook.iupac.org/terms/view/08174) · [齿数](https://goldbook.iupac.org/terms/view/D01594) · [配体命名](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/13%3A_Organometallic_Chemistry/13.02%3A_Nomenclature_Ligands_and_Classification) · [等瓣类比与金属簇](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/10%3A_Organometallic_Chemistry/10.03%3A_The_Isolobal_Analogy)

### 04 · 从配位方式拆出 L 与 X

`LₐXᵦ  →  2a + b (neutral)  ·  2a + 2b (ionic)`

对常见的中性 L 与阴离子型 X 组分，离子极限下每个 X 对应一个形式负电荷。同一个配体可以包含多个组分。

η³-烯丙基是 LX，中性法 3e、离子法 4e。η⁵-Cp 是 L₂X，对应 5e 和 6e。二者在离子模型中都只带一个形式负电荷。

> **易错点**  中性 η⁶-芳烃属于 L₃。六个配位碳不能拆成六个 X。

**η³-烯丙基变成 η¹，若无其他配体进入，金属 VEC 怎样变？**

- **A**   +2e
- **B**   −2e
- **C**   0e

<details>
<summary>展开答案与推理</summary>

**B**  LX 变为 X，少了一个 2e 组分，配体形式电荷不变。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/cbc) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/cbc) · [双苯铬](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/cr-benzene) · [苯三羰基铬](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/cr-arene-co3) · [环戊二烯基三羰基锰](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/cymantrene) · [哈普托数变化（环滑移）](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/hapticity)

延伸阅读  [电子计数与 18e 规则](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/10%3A_Organometallic_Chemistry/10.01%3A_Organometallic_Complexes/10.1.04%3A_Electron_Counting_and_the_18_Electron_Rule) · [茂金属与分子轨道](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Map%3A_Inorganic_Chemistry_%28Housecroft%29/24%3A_Organometallic_chemistry-_d-block_elements/24.13%3A_Complexes_Containing_%28eta5%29-cyclopentadienyl_Ligands/24.13A%3A_Ferrocene_and_other_Metallocenes) · [哈普托数](https://goldbook.iupac.org/terms/view/08174)

### 05 · 什么时候 16e 就很合理？

`d⁸ + 4 × 2e = 16e`

平面四方 d⁸ 中心可填满较低的四条 d 型轨道，同时留下高能的平面内反键轨道。这是许多 Pd(II) 与 Pt(II) 配合物常见的排列。

比较 [NiCl₄]²⁻ 和 [Ni(CN)₄]²⁻。二者均为 d⁸、16e，前者四面体、顺磁，后者平面四方、抗磁。

> **易错点**  只看价电子总数无法判定构型、稳定性或催化活性。

**若四个给体沿 xy 平面坐标轴排列，哪条轨道正对给体？**

- **A**   dx²−y²
- **B**   dxz
- **C**   dxy

<details>
<summary>展开答案与推理</summary>

**A**  dx²−y² 的波瓣沿 x、y 轴，dxy 的波瓣位于两轴之间。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/limits) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/limits) · [四氯合镍(II)酸根](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ni-cl4) · [四氰合镍(II)酸根](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ni-cn4) · [配体场](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field)

延伸阅读  [配位化合物的光谱与磁性](https://openstax.org/books/chemistry-atoms-first-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds) · [电子计数与 18e 规则](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/10%3A_Organometallic_Chemistry/10.01%3A_Organometallic_Complexes/10.1.04%3A_Electron_Counting_and_the_18_Electron_Rule)

### 06 · 双核配合物如何逐中心计数？

`Co₂(CO)₈  →  9 + 3×2 + 2×1 + 1 = 18e / Co`

双中心金属–金属单键对每个局部计数贡献一个电子。在对称桥联近似中，每个 μ₂-CO 分别向两个金属各给一个电子。

把 Co₂(CO)₈ 切换到全端基异构体。每个 Co 现在有四个端基 CO 和一条 Co–Co 键，得到 9 + 8 + 1，仍为 18e。

> **易错点**  相加两个局部计数会重复计算共享的金属–金属电子对。整个簇的价电子数为 2×9 + 8×2 = 34e。

**Mn–Mn 键均裂后，每个中性 Mn(CO)₅ 片段有多少价电子？**

- **A**   18e
- **B**   16e
- **C**   17e

<details>
<summary>展开答案与推理</summary>

**C**  第 7 族加五个端基 CO 得 17e。每个中心都失去了原局部计数中的一份金属键贡献。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/bridges) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/bridges) · [八羰基二钴](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/co2co8) · [十羰基二锰](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/mn2co10)

延伸阅读  [等瓣类比与金属簇](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/10%3A_Organometallic_Chemistry/10.03%3A_The_Isolobal_Analogy) · [电子计数与 18e 规则](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/10%3A_Organometallic_Chemistry/10.01%3A_Organometallic_Complexes/10.1.04%3A_Electron_Counting_and_the_18_Electron_Rule)

<a id="topic-field"></a>

## 02 · 配体场与自旋

### 07 · 八面体中为何三条 d 轨道较低？

`t₂g (dxy, dxz, dyz)  <  eɡ (dz², dx²−y²)`

让六个 σ 给体沿三根坐标轴的正负方向接近。两条 d 轨道正对来向，相互作用强，另外三条的波瓣则指向轴间。

只考虑 σ 作用的八面体分子轨道图中，上方以金属为主的 eɡ 组呈反键性。t₂g 找不到对称性匹配的配体 σ 组合，在此极限下保持非键性。

> **易错点**  引入 π 给体或 π 受体会改变 t₂g。单纯的静电晶体场图省略了这种共价贡献。

**八面体 Cr(III) 为 d³，应怎样占据？**

- **A**   t₂g³ eɡ⁰
- **B**   t₂g¹ eɡ²
- **C**   t₂g² eɡ¹

<details>
<summary>展开答案与推理</summary>

**A**  三条低能轨道各占一个电子，既无需成对，也无需升入高能组。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/octahedral) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/octahedral) · [三维 d 轨道](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/angular) · [配体场](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field) · [六羰基铬](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/crco6)

延伸阅读  [配位化合物的光谱与磁性](https://openstax.org/books/chemistry-atoms-first-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds) · [配体场理论与 ν(CO)](https://chem.libretexts.org/Workbench/Elena%27s_Book/Inorganic_Chemistry/2%3A_Ligand_Field_Theory/2.01%3A_Ligand_Field_Theory_Fundamentals) · [配位化合物的分子轨道](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/07%3A_Coordination_Chemistry_II_-_Bonding/7.01%3A_Theories_of_Electronic_Structure)

### 08 · 同为 d⁶，为什么磁性不同？

`t₂g⁴ eɡ² ⇄ t₂g⁶ eɡ⁰     ·     Δₒ vs P`

比较八面体分裂能 Δₒ 与成对能 P。分裂较小时，把电子放进高能组所付的代价，可能低于在低能组内额外成对的代价。

高自旋 Fe(II) 的六个电子形成一对和四个单占。强场氰配离子的低能组则容纳三对。两种局部计数都是 18e。

> **易错点**  简单八面体模型中高低自旋选择影响 d⁴ 至 d⁷。接近自旋交叉时，实际自由能还受温度和周围环境影响。

**八面体低自旋 d⁷ 剩几个未成对电子？**

- **A**   0
- **B**   1
- **C**   3

<details>
<summary>展开答案与推理</summary>

**B**  六个电子填满 t₂g，第七个单独进入 eɡ，所以 S = ½。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/spin) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/spin) · [六水合铁(II)离子](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/fe-aqua) · [六氰合铁(II)酸根](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ferrocyanide) · [配体场](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field)

延伸阅读  [配位化合物的光谱与磁性](https://openstax.org/books/chemistry-atoms-first-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds) · [晶体场稳定化能](https://chem.libretexts.org/Courses/Calvin_University/Chem_230%3A_Essential_Inorganic_Chemistry/05%3A_Coordination_Chemistry_Introduction/5.05%3A_Crystal_Field_Stabilization_Energy)

### 09 · CFSE 的参照能量在哪里？

`E_CF = (−0.4nₜ + 0.6nₑ) Δₒ`

把五条 d 轨道能量的加权重心设为零。三个 −0.4Δₒ 与两个 +0.6Δₒ 的总和为零。先算带符号的晶体场能量项，再另计成对代价。

d⁶ 高自旋得 −0.4Δₒ，低自旋得 −2.4Δₒ。低自旋节省 2Δₒ，却多付两对成对能，所以模型中 E(低) − E(高) = 2(P − Δₒ)。

> **易错点**  这只是能量中的一项，不能直接当成实测生成焓。

**八面体高自旋 d⁵ 的晶体场能量项为多少？**

- **A**   −2.0Δₒ
- **B**   +1.2Δₒ
- **C**   0

<details>
<summary>展开答案与推理</summary>

**C**  低能组三个、高能组两个，按重心为零得 3(−0.4) + 2(0.6) = 0。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/cfse) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/cfse) · [配体场](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field) · [六氰合铁(III)酸根](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ferricyanide)

延伸阅读  [晶体场稳定化能](https://chem.libretexts.org/Courses/Calvin_University/Chem_230%3A_Essential_Inorganic_Chemistry/05%3A_Coordination_Chemistry_Introduction/5.05%3A_Crystal_Field_Stabilization_Energy) · [配位化合物的光谱与磁性](https://openstax.org/books/chemistry-atoms-first-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds)

### 10 · 四面体的分裂次序为何反转？

`e < t₂    ·    Δₜ ≈ 4Δₒ / 9`

四面体给体从坐标轴之间靠近，dxy、dxz、dyz 这一组反而更高。由于没有反演中心，不能再写 g 下标。

四面体 d⁸ 排为 e⁴t₂⁴。上面三条轨道的占据为 2、1、1。以 Δₜ 为单位，晶体场项为 4(−0.6) + 4(0.4) = −0.8。

> **易错点**  4/9 是点电荷模型的近似，要求金属、配体相同且键长相近。

**四面体高自旋 d⁵ 的占据是哪一种？**

- **A**   e⁴t₂¹
- **B**   e²t₂³
- **C**   e³t₂²

<details>
<summary>展开答案与推理</summary>

**B**  高自旋先在两条 e 和三条 t₂ 轨道上各放一个电子。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/tetra) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/tetra) · [四氯合镍(II)酸根](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ni-cl4) · [配体场](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field)

延伸阅读  [配位化合物的光谱与磁性](https://openstax.org/books/chemistry-atoms-first-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds) · [晶体场稳定化能](https://chem.libretexts.org/Courses/Calvin_University/Chem_230%3A_Essential_Inorganic_Chemistry/05%3A_Coordination_Chemistry_Introduction/5.05%3A_Crystal_Field_Stabilization_Energy)

### 11 · 怎样由自旋估计磁矩？

`μₛₒ / μB = √[u(u + 2)]    ·    S = u/2`

对单中心按平行排列的未成对自旋计数，把单占轨道数记为 u。纯自旋估计取 g 约为 2，并忽略轨道角动量贡献。

u = 4 时得 √24 = 4.90 μB，u = 2 时得 √8 = 2.83 μB。磁矩并非每增加一个未成对电子就恰好增加一个 μB。

> **易错点**  自旋–轨道耦合、磁交换与热布居均会影响实测结果。仅凭宏观磁矩通常无法唯一确定构型。

**哪种纯自旋情形给出约 3.87 μB？**

- **A**   u = 3
- **B**   u = 1
- **C**   u = 4

<details>
<summary>展开答案与推理</summary>

**A**  √(3 × 5) = 3.87。八面体 d³ 或高自旋 d⁷ 等情形都可能符合。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/magnetism) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/magnetism) · [配体场](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field) · [二茂镍](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/nickelocene)

延伸阅读  [磁化率与纯自旋磁矩](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/10%3A_Coordination_Chemistry_II_-_Bonding/10.01%3A_Evidence_for_Electronic_Structures/10.1.02%3A_Magnetic_Susceptibility) · [配位化合物的光谱与磁性](https://openstax.org/books/chemistry-atoms-first-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds)

### 12 · 为什么有两条 Cu–O 键较长？

`d⁹ → t₂g⁶ eɡ³ → (dz²)²(dx²−y²)¹`

非线性体系的轨道简并基态可通过畸变降能。八面体 d⁹ 中的三个电子不均匀占据两条 σ 反键 eɡ 轨道。

沿轴向拉远两只给体，dz² 相对 dx²−y² 降低。低能轨道容纳两个电子，高能轨道只容纳一个电子。

> **易错点**  定理说明简并情形有发生畸变的倾向。畸变方向、幅度和动态行为仍需结构或光谱证据。

**哪种情形也有明显的 eɡ 型 Jahn–Teller 畸变倾向？**

- **A**   d³
- **B**   低自旋 d⁶
- **C**   高自旋 d⁴

<details>
<summary>展开答案与推理</summary>

**C**  高自旋 d⁴ 为 t₂g³ eɡ¹。正对配体的简并组中仅有一个电子，容易驱动畸变。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/jt) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/jt) · [轴向拉长的水合铜(II)离子](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/cu-aqua) · [配体场](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field)

延伸阅读  [Jahn–Teller 效应](https://chem.libretexts.org/Courses/Duke_University/Textbook%3A_Modern_Applications_of_Chemistry_%28Cox%29/11%3A_Coordination_Chemistry/11.16%3A_Jahn-Teller_Effect) · [配位化合物的光谱与磁性](https://openstax.org/books/chemistry-atoms-first-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds)

<a id="topic-bond"></a>

## 03 · 金属与配体成键

### 13 · 烯烃配位的两支箭头

`π(C=C) → M    ·    M(dπ) → π*(C=C)`

在 Dewar–Chatt–Duncanson 模型中，烯烃的已占 π 轨道向金属可用轨道给电子。金属上对称性合适的已占轨道再向烯烃的空 π\* 轨道返馈。

旋转蔡斯盐阴离子，观察垂直于 PtCl₃ 平面的 C=C 轴。给电子从成键轨道移走密度，返馈则向反键轨道补入密度，两种作用都削弱 C=C。

> **易错点**  单看 C=C 伸长无法分离两种作用的贡献。游离乙烯约 1623 cm⁻¹ 的对称 C=C 伸缩具有拉曼活性，红外禁阻。

**哪条轨道接受金属返馈？**

- **A**   π\*(C=C)
- **B**   σ(C–H)
- **C**   π(C=C)

<details>
<summary>展开答案与推理</summary>

**A**  受体需要合适的对称性与可用容量。已占 π 轨道负责相反方向的给电子。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/dcd) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/dcd) · [蔡斯盐](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/zeise) · [轨道与红外](https://felixjiashengfu.github.io/orbital-lab-organometallic/#orbitals)

延伸阅读  [烯烃配位与返馈](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Introduction_to_Organometallic_Chemistry_%28Ghosh_and_Balakrishna%29/09%3A_Complexes_of_bound_Ligands/9.01%3A_Metal_Alkene_Complexes) · [NIST · 乙烯振动模式与拉曼谱](https://webbook.nist.gov/cgi/cbook.cgi?ID=C74851&Mask=800) · [配体场理论与 ν(CO)](https://chem.libretexts.org/Workbench/Elena%27s_Book/Inorganic_Chemistry/2%3A_Ligand_Field_Theory/2.01%3A_Ligand_Field_Theory_Fundamentals)

### 14 · M–C 相互作用增强时，C–O 为何变软？

`CO 5σ → M    ·    M(dπ) → CO 2π*`

碳端的 5σ 轨道沿 M–C 轴给电子。金属 d 轨道从侧面与 CO 的 π\* 重叠。后一个相互作用有利于 M–C 成键，同时削弱 C–O。

比较等电子的 [Mn(CO)₆]⁺、Cr(CO)₆、[V(CO)₆]⁻。代表性伸缩波数依次约为 2090、2000、1860 cm⁻¹。族序数与电荷同时改变，d⁶ 保持不变。

> **易错点**  比较时要控制配位环境。反离子、溶剂和振动耦合都会影响峰位。一个 ν(CO) 数值无法直接读出键级。

**同位素质量不变时，局域 C–O 伸缩频率下降说明什么？**

- **A**   力常数变大
- **B**   力常数变小
- **C**   配体数减少

<details>
<summary>展开答案与推理</summary>

**B**  谐振频率正比于 k/μ 的平方根。μ 固定时，力常数越小，频率越低。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/carbonyl) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/carbonyl) · [轨道与红外](https://felixjiashengfu.github.io/orbital-lab-organometallic/#orbitals) · [六羰基合钒(−I)酸根](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/vco6-minus) · [六羰基合钛(−II)酸根](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/tico6)

延伸阅读  [配体场理论与 ν(CO)](https://chem.libretexts.org/Workbench/Elena%27s_Book/Inorganic_Chemistry/2%3A_Ligand_Field_Theory/2.01%3A_Ligand_Field_Theory_Fundamentals) · [等电子羰基系列（第 25 页）](https://uomustansiriyah.edu.iq/media/lectures/6/6_2021_10_02%2104_48_29_PM.pdf#page=25) · [羰基与膦配体](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Advanced_Inorganic_Chemistry_%28Wikibook%29/01%3A_Chapters/1.20%3A_Dative_ligands_-_CO_and_phosphines)

### 15 · 拆开膦配体的位阻与电子效应

`Ni(CO)₃L   ·   ν̃(A₁) → TEP    |    θ → sterics`

Tolman 电子参数比较同一种探针的 CO 对称伸缩。数值越低，通常表示 L 的净给电子性越强。锥角描述配体在金属附近占据的空间。

PMe₃ 与 PPh₃ 的代表性 TEP 分别为 2064.1 和 2068.9 cm⁻¹。PMe₃ 的净给电子性更强，锥角却更小，分别为 118° 和 145°。

> **易错点**  TEP 混合了 σ 与 π 贡献。柔性配体的锥角和由其他探针换算的参数都需要注明模型。

**哪种对比更有利于单独考察位阻变化？**

- **A**   TEP 接近、锥角不同
- **B**   同时改变电荷与配体
- **C**   更换金属

<details>
<summary>展开答案与推理</summary>

**A**  保持探针一致且净电子参数相近，更便于检验位阻解释。其他相互作用仍有可能不同。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/phosphine) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/phosphine) · [轨道与红外](https://felixjiashengfu.github.io/orbital-lab-organometallic/#orbitals) · [四(三苯基膦)钯](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/pd-pph3-4)

延伸阅读  [膦配体的电子与空间参数](https://chem.libretexts.org/Courses/East_Tennessee_State_University/CHEM_3110%3A_Descriptive_Inorganic_Chemistry/11%3A_Organometallic_Chemistry/11.01%3A_Organometallic_Ligands) · [羰基与膦配体](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Advanced_Inorganic_Chemistry_%28Wikibook%29/01%3A_Chapters/1.20%3A_Dative_ligands_-_CO_and_phosphines)

### 16 · M=C 的两种极限图景

`Fischer · L     |     Schrock · X₂`

经典 Fischer 卡宾给出孤对电子并接受金属 π 返馈。高价早过渡金属的 Schrock 亚烷基则常在离子计数中表示为二负的 X₂ 片段。

在 (CO)₅W=C(OMe)Me 中，卡宾给 2e，W 为 d⁶。在 Mo(=CHR)(=NAr)(OR)₂ 中，亚烷基按离子法给 4e，连同线性亚胺基和两个烷氧基，使 d⁰ Mo(VI) 达到 14e。

> **易错点**  这些是极限描述。不能仅凭双键符号推断游离卡宾自旋，或断定所有钌亚烷基的极性。

**经典极限模型中，哪个碳更容易受到亲核进攻？**

- **A**   Schrock 亚烷基碳
- **B**   两者必然相同
- **C**   Fischer 卡宾碳

<details>
<summary>展开答案与推理</summary>

**C**  经典杂原子稳定的 Fischer 卡宾碳呈亲电性。早过渡金属亚烷基碳常具有相反的极化。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/carbene) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/carbene) · [费歇尔钨卡宾](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/fischer-carbene) · [施罗克钼亚烷基催化剂](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/schrock-mo) · [第二代格拉布斯催化剂](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/grubbs2)

延伸阅读  [卡宾与亚烷基](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/13%3A_Organometallic_Chemistry/13.06%3A_Metal-Carbon_Bonds/13.6.02%3A_Carbenes) · [电子计数与 18e 规则](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/10%3A_Organometallic_Chemistry/10.01%3A_Organometallic_Complexes/10.1.04%3A_Electron_Counting_and_the_18_Electron_Rule)

### 17 · H–H 键还在吗？

`η²-H₂ (L) ⇄ H⁻ + H⁻ (X + X)`

分子氢可由 σ(H–H) 给电子，同时金属向 σ\* 返馈。后一作用增强时，完整的配位 H₂ 可逐渐走向两个氢负配体。

把 Kubas 配合物 W(CO)₃(PCy₃)₂(H₂) 视作 W(0) d⁶ 加六个 L，得 18e。假设改成二氢化物，W(II) d⁴ 加五个 L 与两个 X，也得 18e。

> **易错点**  区分两者需要 H–H 距离或光谱证据，例如 HD 同位素体的 H–D 耦合。重原子附近的氢很难用 X 射线精确定位。

**从已经配位的 H₂ 出发，理想氧化断裂后如何变化？**

- **A**   OS +2, VEC 0
- **B**   OS 0, VEC +2
- **C**   OS +2, VEC +2

<details>
<summary>展开答案与推理</summary>

**A**  L 变成两个 X 后，离子法给电子数增加 2e，而 d 电子数减少 2e。先前 H₂ 配位时已经增加过 2e。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/dihydrogen) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/dihydrogen) · [氧化加成](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/oxidative-addition) · [电子计数沙盒](https://felixjiashengfu.github.io/orbital-lab-organometallic/#counting)

延伸阅读  [分子氢配合物](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Map%3A_Inorganic_Chemistry_%28Housecroft%29/24%3A_Organometallic_chemistry-_d-block_elements/24.02%3A_Common_Types_of_Ligand_-_Bonding_and_Spectroscopy/24.2H%3A_Dihydrogen) · [等瓣类比与金属簇](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/10%3A_Organometallic_Chemistry/10.03%3A_The_Isolobal_Analogy)

### 18 · 亚硝酰基与氧化态的歧义

`linear NO⁺ · 2e ionic / 3e neutral    |    bent NO⁻ · 2e / 1e`

把线性 NO⁺ 和弯曲 NO⁻ 视为两种计数极限。金属与 NO 轨道强烈混合时，将电子唯一地划归一方可能产生误导。

[Fe(CN)₅(NO)]²⁻ 中五个氰基与形式 NO⁺ 合计 −4，铁为 +2、d⁶。中性法 8 + 5 + 3 + 2 同样得到 18e。

> **易错点**  M–N–O 键角只是线索。将氧化还原定位到某个原子之前，还应核对 ν(NO)、自旋和电子结构。

**按这里的中性法，线性 NO 给出几个电子？**

- **A**   2e
- **B**   1e
- **C**   3e

<details>
<summary>展开答案与推理</summary>

**C**  按 3e 处理。若直接照搬中性 CO 的 2e 规则，就会少数一个电子。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/nitrosyl) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/nitrosyl) · [电子计数沙盒](https://felixjiashengfu.github.io/orbital-lab-organometallic/#counting) · [六氰合铁(II)酸根](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ferrocyanide)

延伸阅读  [羰基等电子配体与亚硝酰基](https://chem.libretexts.org/Courses/East_Tennessee_State_University/CHEM_4110%3A_Advanced_Inorganic_Chemistry/10%3A_Organometallic_Chemistry/10.02%3A_Nomenclature_Ligands_and_Classification/10.2.01%3A_Survey_of_Organometallic_Ligands/10.2.1.02%3A_Ligands_similar_to_CO) · [氧化态](https://goldbook.iupac.org/terms/view/O04365)

<a id="topic-spectra"></a>

## 04 · 光谱与结构

### 19 · 六条 CO 键为何只见一个红外峰？

`Oₕ   ·   Γ(CO) = A₁g + Eg + T₁ᵤ`

当某一简正振动使偶极矩发生变化时，它才能吸收红外光。理想八面体六羰基中，六个 C–O 伸缩坐标组合成维数为 1、2、3 的三组模式。

只有三重简并的 T₁ᵤ 组与 x、y、z 的变换方式相同。三个红外活性坐标共用一个频率。全对称伸缩则具有拉曼活性。

> **易错点**  这里只数理想骨架中的 CO 基频伸缩。溶剂、晶体堆积或同位素替换都可能使峰分裂。

**理想 Cr(CO)₆ 中，具有红外活性的 CO 伸缩坐标有几个？**

- **A**   3
- **B**   1
- **C**   6

<details>
<summary>展开答案与推理</summary>

**A**  三个 T₁ᵤ 分量给出一个峰。题目问的是坐标数，因此取活性表示的维数。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/ir-active) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/ir-active) · [羰基对称性](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/symmetry) · [六羰基铬](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/crco6) · [四羰基镍](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/nico4)

延伸阅读  [羰基振动模式](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/04%3A_Group_Theory/4.03%3A_Application_to_Vibrational_Spectroscopy/4.3.03%3A_Carbonyl_Vibrational_Modes) · [羰基与膦配体](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Advanced_Inorganic_Chemistry_%28Wikibook%29/01%3A_Chapters/1.20%3A_Dative_ligands_-_CO_and_phosphines)

### 20 · 如何用红外区分顺式与反式？

`M(CO)₄L₂   ·   cis C₂ᵥ ↔ trans D₄ₕ`

反式构型中，相对的 CO 偶极变化可因反演对称而抵消。顺式骨架失去这一反演中心，各伸缩模式不再受同样的对称性约束。

反式给出 A₁g + B₁g + Eᵤ，仅 Eᵤ 吸收，对应一个频率。顺式给出 2A₁ + B₁ + B₂，允许四个伸缩频率。可对照两个钼模型。

> **易错点**  两个未分辨的谱带可能看起来像单峰。判断纯异构体之前还要检查分辨率与其他证据。

**静态顺式 M(CO)₄L₂ 骨架中有几类 CO 位点？**

- **A**   2
- **B**   1
- **C**   4

<details>
<summary>展开答案与推理</summary>

**A**  两个 CO 与 L 相对，另两个与 CO 相对。¹³C 环境数小于允许的伸缩频率数。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/cis-trans) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/cis-trans) · [顺式四羰基双膦钼](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/mo-cis) · [反式四羰基双膦钼](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/mo-trans) · [羰基对称性](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/symmetry)

延伸阅读  [伸缩频率与结构鉴定](https://chem.libretexts.org/Courses/University_of_California_Davis/Chem_124A%3A_Fundamentals_of_Inorganic_Chemistry/04%3A_Symmetry_and_Group_Theory/4.05%3A_Examples_and_Applications_of_Symmetry/4.5.05%3A_Stretching_Frequencies_and_Structure_Determination) · [羰基振动模式](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/04%3A_Group_Theory/4.03%3A_Application_to_Vibrational_Spectroscopy/4.3.03%3A_Carbonyl_Vibrational_Modes)

### 21 · 在三羰基中寻找反位对

`fac-M(CO)₃L₃   ·   mer-M(CO)₃L₃`

面式异构体中任意两个 CO 都互为顺位。经式异构体中有两个 CO 相对，第三个与 L 相对。由此可以判定理想位点类别。

面式的 A₁ 伸缩与二重简并 E 组给出两个允许频率。经式中简并解除，三个伸缩都可分别吸收。

> **易错点**  即便所有位点等价，协同振动也可以有多种不同的简正模式。

**静态 Mo(CO)₃(PR₃)₃ 有两类磷环境，位点数之比为二比一，符合哪种构型？**

- **A**   面式
- **B**   经式
- **C**   二者均符合

<details>
<summary>展开答案与推理</summary>

**B**  经式中两个互为反位的 P 形成一类，第三个 P 与 CO 相对。面式只会有一类磷环境。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/fac-mer) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/fac-mer) · [面式三羰基三膦钼](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/mo-fac) · [经式三羰基三膦钼](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/mo-mer) · [羰基对称性](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/symmetry)

延伸阅读  [伸缩频率与结构鉴定](https://chem.libretexts.org/Courses/University_of_California_Davis/Chem_124A%3A_Fundamentals_of_Inorganic_Chemistry/04%3A_Symmetry_and_Group_Theory/4.05%3A_Examples_and_Applications_of_Symmetry/4.5.05%3A_Stretching_Frequencies_and_Structure_Determination) · [配位化合物的异构](https://chem.libretexts.org/Courses/Colorado_College/CH275%3A_Foundations_of_Inorganic_Chemistry/07%3A_Coordination_Compounds/7.05%3A_Isomerism)

### 22 · 不削弱键也能让峰红移吗？

`ν̃ = (1/2πc) √(k/μ)     ·     μ = m₁m₂/(m₁+m₂)`

替换同位素并保持力常数不变。约化质量变大，即便电子分布几乎不变，局域伸缩波数也会降低。

用质量数估计，¹²C¹⁶O 的 μ 约为 6.857 u，¹³C¹⁶O 约为 7.172 u。仅因质量变化，2000 cm⁻¹ 的局域模式便移至约 1956 cm⁻¹。

> **易错点**  多羰基金属的振动存在耦合。局部标记还会打破对称性，不能当成一组完全独立的双原子弹簧。

**力常数相同时，哪种同位素体的局域频率最低？**

- **A**   ¹²C¹⁸O
- **B**   ¹³C¹⁸O
- **C**   ¹³C¹⁶O

<details>
<summary>展开答案与推理</summary>

**B**  ¹³C¹⁸O 的两个原子都较重，在三者中约化质量最大。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/mass) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/mass) · [同位素位移](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/isotope) · [五羰基甲基锰](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/memnco5)

延伸阅读  [振动光谱的同位素效应](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_%28Physical_and_Theoretical_Chemistry%29/Spectroscopy/Vibrational_Spectroscopy/Vibrational_Modes/Isotope_effects_in_Vibrational_Spectroscopy) · [羰基振动模式](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/04%3A_Group_Theory/4.03%3A_Application_to_Vibrational_Spectroscopy/4.3.03%3A_Carbonyl_Vibrational_Modes)

### 23 · 两类位点为何只见一个核磁信号？

`Fe(CO)₅   ·   D₃ₕ ⇄ C₄ᵥ ⇄ D₃ₕ`

三角双锥有两个轴向位点与三个赤道位点。一次 Berry 赝旋转使两个轴向配体和两个赤道配体互换，另一个赤道配体充当支点。

快速反复交换可在 ¹³C NMR 时间尺度上平均五个羰基环境。红外仍能观察到三角双锥的 A₂″ 和 E′ 两组伸缩频率。

> **易错点**  一个平均信号无法证明分子是五个位点完全等价的刚性结构。

**在刚性极限下，轴向与赤道 CO 的位点数之比是多少？**

- **A**   1 ∶ 4
- **B**   1 ∶ 1
- **C**   2 ∶ 3

<details>
<summary>展开答案与推理</summary>

**C**  三角双锥有两个轴向位点与赤道三角形的三个顶点。若用信号积分求比例，还需满足定量采集条件。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/berry) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/berry) · [五羰基铁](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/feco5) · [羰基对称性](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/symmetry)

延伸阅读  [配位几何与赝旋转](https://chem.libretexts.org/Courses/Barry_University/CHE360%3A_Inorganic_Chemistry/04%3A_Coordination_Chemistry_I-_Structures_and_Isomers/4.05%3A_Coordination_Numbers_and_Structures) · [羰基与膦配体](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Advanced_Inorganic_Chemistry_%28Wikibook%29/01%3A_Chapters/1.20%3A_Dative_ligands_-_CO_and_phosphines) · [羰基振动模式](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/04%3A_Group_Theory/4.03%3A_Application_to_Vibrational_Spectroscopy/4.3.03%3A_Carbonyl_Vibrational_Modes)

### 24 · 激发电子去了哪里？

`MLCT  M → L     ·     LMCT  L → M`

先判断已占轨道与受体轨道主要分布在哪里。若电子从金属为主的轨道转到配体为主的轨道，就是 MLCT。反方向则为 LMCT。

[Ru(bpy)₃]²⁺ 中，联吡啶 π\* 轨道能接收来自 Ru 已占 d 型轨道的密度。高价 d⁰ 氧合配合物则可以从氧接受电子密度。

> **易错点**  谱带强度只能作为支持证据。振电耦合或缺失反演中心都可能使较弱的 d–d 跃迁增强。

**一个 d⁰ 配合物颜色很深。对于基态 d⁰ 离子，哪类指认可以排除？**

- **A**   配体内激发
- **B**   d–d
- **C**   LMCT

<details>
<summary>展开答案与推理</summary>

**B**  d–d 激发需要已占的金属 d 轨道。电荷转移或配体内部跃迁仍然可能。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/transfer) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/transfer) · [六氰合铁(III)酸根](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ferricyanide) · [二氯二茂钛](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/cp2ticl2) · [配体场](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field)

延伸阅读  [电荷转移光谱](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_%28Physical_and_Theoretical_Chemistry%29/Spectroscopy/Electronic_Spectroscopy/Metal_to_Ligand_and_Ligand_to_Metal_Charge_Transfer_Bands) · [配位化合物的光谱与磁性](https://openstax.org/books/chemistry-atoms-first-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds)

<a id="topic-steps"></a>

## 05 · 基元反应

### 25 · 取代时哪个配体先动？

`D · MLₙ → MLₙ₋₁ + L     |     A · MLₙ + Y → MLₙY`

解离型极限从配体离去开始，缔合型极限从新给体进入开始。交换型路径把两种变化耦合在一起，不经过独立的中间体。

按 Cr(CO)₆ 的解离型取代模型，先失去 CO 得到形式 16e 片段，再结合膦恢复 18e。能量图中，片段所在的局部极小值夹在两座峰之间。

> **易错点**  该片段还可能结合溶剂。速率与进入配体无关支持解离控速的解释，却不能单独证明它。

**反应坐标图中的独立中间体应在什么位置？**

- **A**   局部极小值
- **B**   最高能垒
- **C**   局部极大值

<details>
<summary>展开答案与推理</summary>

**A**  中间体位于具有离开能垒的势阱中。沿最小能量路径的峰顶对应过渡结构。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/substitution) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/substitution) · [配体取代](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/substitution) · [六羰基铬](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/crco6)

延伸阅读  [配体解离与取代](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/14%3A_Organometallic_Reactions_and_Catalysis/14.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands/14.1.01%3A_Ligand_Dissociation_and_Substitution) · [有机金属反应](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/12%3A_Organometallic_Reactions_and_Catalysis/12.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands)

### 26 · 断一条键，形成两条键

`Ir(I) d⁸ 16e + H₂ → Ir(III) d⁶ 18e`

单核双电子氧化加成引入两个 X 配体，离子法配体贡献增加 4e。金属 d 电子数减少 2e，所以从游离底物出发总数净增 2e。

在瓦斯卡模型中，两个膦始终相对。H₂ 整体靠近，H–H 逐渐削弱，两个氢负配体最终位于八面体的相邻位置。

> **易错点**  极性 C–X 键也可通过分步或自由基路径反应。净电子变化无法独立证明协同轨迹。

**14e 的 Pd(0)L₂ 加成 Ar–Br，无其他配体离去，得到什么？**

- **A**   Pd(II), 18e
- **B**   Pd(II), 16e
- **C**   Pd(0), 16e

<details>
<summary>展开答案与推理</summary>

**B**  Pd(II) 为 d⁸。两个 L 和两个 X 按离子法共给出 8e，合计 16e。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/oa) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/oa) · [氧化加成](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/oxidative-addition) · [瓦斯卡配合物](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/vaska) · [威尔金森催化加氢](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/wilkinson)

延伸阅读  [有机金属反应](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/12%3A_Organometallic_Reactions_and_Catalysis/12.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands) · [分子氢配合物](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Map%3A_Inorganic_Chemistry_%28Housecroft%29/24%3A_Organometallic_chemistry-_d-block_elements/24.02%3A_Common_Types_of_Ligand_-_Bonding_and_Spectroscopy/24.2H%3A_Dihydrogen)

### 27 · 平面四方钯上的哪两个基团能偶联？

`cis-L₂Pd(Ar)Me → Ar–Me + L₂Pd`

协同还原消除要求两个基团在金属键断裂时彼此靠近。对这里的平面四方模型，相邻配体具备直接偶联所需的几何关系。

起始 Pd(II) 有 d⁸、两个 L 和两个 X，共 16e。产物 Pd(0) 有 d¹⁰ 和两个 L，共 14e。原先两条钯–碳键变成一条碳–碳键。

> **易错点**  反式配合物仍可在异构化或配体解离后反应。观测到的前体未必直接参与成键。

**当 Ar 和 NR₂ 一起还原消除时，新生成哪种键？**

- **A**   N–H
- **B**   C–N
- **C**   C–C

<details>
<summary>展开答案与推理</summary>

**B**  原先与 Pd 成键的芳基碳与氮相连，这是胺化模型中的产物生成步骤。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/re) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/re) · [还原消除](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/reductive-elimination) · [布赫瓦尔德–哈特维希胺化](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/amination)

延伸阅读  [有机金属反应](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/12%3A_Organometallic_Reactions_and_Catalysis/12.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands) · [布赫瓦尔德–哈特维希胺化](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Catalysis/Catalyst_Examples/Buchwald-Hartwig_Amination)

### 28 · 跟踪 CO 插入中的碳

`Mn–CH₃ + bound CO → Mn–C(O)CH₃`

1,1-插入的结果是迁移基团和金属都连在同一碳上。已配位 CO 与顺位甲基合并，形成一个碳端配位的酰基。

在 CH₃Mn(CO)₅ 中，Me 迁到邻近 CO 碳，原来的位点空出。外来 ¹³CO 可捕获该位点，最初的标记物是位于酰基顺位的端基配体。

> **易错点**  这个标记分布以先迁移、再捕获且交换可忽略为前提。后续交换会抹去位置证据。

**新生 κ¹-酰基尚未捕获配体时，金属氧化态和 VEC 如何变化？**

- **A**   OS 0, VEC −2
- **B**   OS −2, VEC 0
- **C**   OS +2, VEC +2

<details>
<summary>展开答案与推理</summary>

**A**  L + X 变成一个 X。阴离子配体数保持不变，总数减少一个 2e 组分。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/migration) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/migration) · [五羰基甲基锰](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/memnco5) · [迁移插入](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/migratory-insertion) · [孟山都乙酸碳基化工艺](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/monsanto)

延伸阅读  [插入与消除](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Introduction_to_Organometallic_Chemistry_%28Ghosh_and_Balakrishna%29/10%253A_Reaction_Mechanisms/10.02%253A_Insertion_and_Elimination_Reactions) · [有机金属催化](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/12%3A_Organometallic_Reactions_and_Catalysis/12.02%3A_Organometallic_Catalysts)

### 29 · 这个烷基能发生 β-氢消除吗？

`M–Cα–Cβ–H   ·   φ ≈ 0°   ·   cis □`

从直接连接金属的 α 碳开始，在下一颗 β 碳上找氢，再沿 Cα–Cβ 转动。经典同面消除要求合适的排列和可接近的相邻位点。

乙基有三个 β-H 候选。新戊基 M–CH₂–CMe₃ 的 β 碳是季碳，三个甲基上的氢全在 γ 位。

> **易错点**  有 β 氢是这条路径的必要条件，无法保证反应足够快。构象约束也可能使 β 氢无法靠近。

**以下哪个烷基虽有 β 碳却没有 β 氢？**

- **A**   M–CH₂–CHMe₂
- **B**   M–CH₂–CH₃
- **C**   M–CH₂–CMe₃

<details>
<summary>展开答案与推理</summary>

**C**  新戊基的 β 碳连接四个碳。另两个结构的 β 碳分别有三个和一个氢。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/beta) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/beta) · [β-氢几何](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/beta) · [β-氢消除](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/beta-hydride) · [沟呂木–赫克反应](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/heck)

延伸阅读  [金属烷基与 β-H](https://chem.libretexts.org/Courses/East_Tennessee_State_University/CHEM_4110%3A_Advanced_Inorganic_Chemistry/10%3A_Organometallic_Chemistry/10.02%3A_Nomenclature_Ligands_and_Classification/10.2.03%3A_Metal-Carbon_Bonds/10.2.3.01%3A_Metal_Alkyls) · [插入与消除](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Introduction_to_Organometallic_Chemistry_%28Ghosh_and_Balakrishna%29/10%253A_Reaction_Mechanisms/10.02%253A_Insertion_and_Elimination_Reactions)

### 30 · d⁰ 金属如何活化 H₂？

`[Cp₂Zr–R]⁺ + H₂ → [Cp₂Zr–H]⁺ + RH`

高价早过渡金属可以在不升高氧化态的情况下交换两条 σ 键。四中心图景中，Zr–C 与 H–H 断裂，同时形成 Zr–H 与 C–H。

反应两侧都是 Zr(IV) d⁰。烷基与氢负配体均为 X。增长链以 RH 离去，锆氢物种还能结合新烯烃。

> **易错点**  σ 键复分解交换单键。烯烃复分解则涉及亚烷基和金属杂环丁烷。

**用 D₂ 且忽略交换，两个氘分别去哪里？**

- **A**   Zr–D + R–D
- **B**   都在锆上
- **C**   都在 R 上

<details>
<summary>展开答案与推理</summary>

**A**  一个氘在锆上替代 R，另一个氘封住离去的碳片段。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/exchange) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/exchange) · [σ 键复分解](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/sigma-metathesis) · [茂锆催化链增长](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/polymerization) · [肖万烯烃复分解循环](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/chauvin)

延伸阅读  [σ 键复分解](https://chem.libretexts.org/Courses/Centre_College/CHE_332%3A_Inorganic_Chemistry/11%3A_Organometallic_Reactions_and_Catalysis/11.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands/11.1.04%3A_Sigma_Bond_Metathasis) · [烯烃配位聚合](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/14%3A_Organometallic_Reactions_and_Catalysis/14.04%3A_Heterogeneous_Catalysts/14.4.01%3A_Ziegler-Natta_Polymerizations)

<a id="topic-cycles"></a>

## 06 · 催化循环

### 31 · 为何补加膦可能减慢加氢？

`RhClL₃ ⇄ RhClL₂ + L   ·   L = PPh₃`

分离得到的预催化剂与活化 H₂ 的物种可能不同。在这里的模型中，膦解离使 14e Rh(I) 片段出现可用位点。

按 H₂ 加成、烯烃配位、插入、还原消除依次追踪，电子数为 14 → 16 → 18 → 16 → 14。溶液中的游离 L 可使初始平衡左移。

> **易错点**  实测速率取决于物种分布与条件。同一个步骤不一定始终控制周转。

**图中哪一步使 Rh(III) 回到 Rh(I)？**

- **A**   氢迁移插入
- **B**   烯烃配位
- **C**   C–H 还原消除

<details>
<summary>展开答案与推理</summary>

**C**  剩余的氢负配体与烷基偶联，两个 X 作为中性烷烃离去，氧化态降低二。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/hydrogenation) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/hydrogenation) · [威尔金森催化加氢](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/wilkinson) · [威尔金森催化剂](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/wilkinson) · [烯烃 1,2-插入](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/alkene-insertion)

延伸阅读  [有机金属催化](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/12%3A_Organometallic_Reactions_and_Catalysis/12.02%3A_Organometallic_Catalysts) · [配体解离与取代](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/14%3A_Organometallic_Reactions_and_Catalysis/14.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands/14.1.01%3A_Ligand_Dissociation_and_Substitution)

### 32 · 两个芳基怎样在钯上汇合？

`Ar¹Br + Ar²B(OH)₂ → Ar¹–Ar²`

氧化加成将 Ar¹ 引到钯上。一条常见路径中，卤离子交换得到可与硼相连的 Pd–OH 物种。随后转金属化将 Ar² 转到钯上。

比较羟基钯和二芳基钯中间体。羟基 X 被芳基 X 替换，钯仍为 d⁸。后续还原消除才将 Ar¹ 与 Ar² 连起来。

> **易错点**  活化硼酸形成硼酸盐也可提供另一条路径。碱、溶剂、偶联组分和配体都会影响哪条路径占主导。

**哪一步让原来与硼相连的碳转而与钯成键？**

- **A**   还原消除
- **B**   氧化加成
- **C**   转金属化

<details>
<summary>展开答案与推理</summary>

**C**  转金属化让基团在中心之间转移。两个芳基都到达 Pd 以后，才继续形成产物的 C–C 键。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/suzuki) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/suzuki) · [铃木–宫浦交叉偶联](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/suzuki) · [转金属化](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/transmetalation) · [还原消除](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/reductive-elimination)

延伸阅读  [钯催化交叉偶联](https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Synthesis_%28Shea%29/02%253A_Transition_Metal_Catalyzed_Carbon-Carbon_Bond_Forming_Reactions/2.02%253A_Pd-Catalyzed_Cross_Coupling_Reactions) · [铃木–宫浦转金属化路径](https://pmc.ncbi.nlm.nih.gov/articles/PMC8518397/) · [钯催化交叉偶联](https://www.nobelprize.org/prizes/chemistry/2010/advanced-information/)

### 33 · 赫克反应中的双键如何恢复？

`Ar–Pd + CH₂=CHR → ArCH₂–CH(Pd)R → ArCH=CHR`

烯烃插入 Pd–Ar 时形成新碳–碳键，同时消耗 π 键。随后单键旋转可把 β-H 与 Pd 对准，为消除创造条件。

在图示路径中，标出新生成的苄位碳 Ar–CH₂，它相对 Pd 处在 β 位。这个碳失去一个 H，相邻碳脱离 Pd，双键恢复。

> **易错点**  同面插入接同面消除并不保证只得到 E 产物。单键旋转、区域选择性与其他 β 位都要考虑。

**常规赫克路径中，新的 Ar–C 键首次在哪一步形成？**

- **A**   中和 HBr
- **B**   β-氢消除
- **C**   烯烃插入

<details>
<summary>展开答案与推理</summary>

**C**  迁移插入将芳基连到烯烃碳上，消除再恢复不饱和度。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/heck) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/heck) · [沟呂木–赫克反应](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/heck) · [β-氢消除](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/beta-hydride) · [β-氢几何](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/beta)

延伸阅读  [赫克反应](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Catalysis/Catalyst_Examples/Heck_Reaction) · [钯催化交叉偶联](https://www.nobelprize.org/prizes/chemistry/2010/advanced-information/)

### 34 · 乙酸的羰基碳来自哪里？

`CH₃OH + CO → CH₃CO₂H`

把甲醇碳标红、CO 碳标蓝。甲醇先变成碘甲烷，氧化加成把红色甲基接到铑上，随后甲基迁移到已配位的蓝色 CO 上。

所得酰基为 CH₃–C(O)–Rh。补入 CO 后还原消除释放乙酰碘，水解生成乙酸并再生 HI。

> **易错点**  补到空位上的 CO 并非本轮已经插入的那个碳。

**使用 ¹³CH₃OH 与无标记 CO，忽略交换，¹³C 在哪里？**

- **A**   CH₃¹³CO₂H
- **B**   ¹³CH₃¹³CO₂H
- **C**   ¹³CH₃CO₂H

<details>
<summary>展开答案与推理</summary>

**C**  甲基碳保留三个氢。羧基碳来自 CO。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/monsanto) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/monsanto) · [孟山都乙酸碳基化工艺](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/monsanto) · [孟山都催化剂阴离子](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/rh-co2-i2) · [迁移插入](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/migratory-insertion)

延伸阅读  [有机金属催化](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/12%3A_Organometallic_Reactions_and_Catalysis/12.02%3A_Organometallic_Catalysts) · [插入与消除](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Introduction_to_Organometallic_Chemistry_%28Ghosh_and_Balakrishna%29/10%253A_Reaction_Mechanisms/10.02%253A_Insertion_and_Elimination_Reactions)

### 35 · 金属杂四元环从哪一侧打开？

`M=CHR + CH₂=CHR′ ⇄ metallacycle ⇄ M=CH₂ + RCH=CHR′`

让亚烷基与烯烃构成金属杂环丁烷。沿原来的成键方向逆转会返回起始物，改为断开另一对键则能交换烯烃片段。

活性钌亚甲基可与端烯烃反应，放出乙烯并再生取代钌亚烷基。移除乙烯可以改变可逆反应网络的平衡。

> **易错点**  若将钌卡宾按中性 L 计，杂环按二烷基 X₂ 计，图中各步的形式氧化态会变化，而整圈无净氧化还原。

**哪一个中间体解释了烯烃片段互换？**

- **A**   η³-烯丙基
- **B**   金属杂环丁烷
- **C**   金属酰基

<details>
<summary>展开答案与推理</summary>

**B**  四元环可沿两种方向逆环裂解，分别返回或交换片段。这里无需 CO 配体。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/chauvin) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/chauvin) · [肖万烯烃复分解循环](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/chauvin) · [第二代格拉布斯催化剂](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/grubbs2) · [施罗克钼亚烷基催化剂](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/schrock-mo)

延伸阅读  [烯烃复分解](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Catalysis/Catalyst_Examples/Olefin_Metathesis) · [烯烃复分解](https://www.nobelprize.org/uploads/2018/06/advanced-chemistryprize2005-2.pdf#page=3) · [卡宾与亚烷基](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/13%3A_Organometallic_Chemistry/13.06%3A_Metal-Carbon_Bonds/13.6.02%3A_Carbenes)

### 36 · 链在增长，活性位点如何再生？

`[Cp₂Zr–R]⁺ + C₂H₄ → [Cp₂Zr–CH₂CH₂R]⁺`

d⁰ 阳离子在烷基旁结合乙烯。插入把烷基和烯烃合成更长的烷基，重新腾出一个配位位置。

追踪两次插入，金属在 14e 和 16e 之间交替，始终是 Zr(IV)。每次增加 C₂H₄，链转移到乙烯原先占据的位置。

> **易错点**  循环再生的是活性位点排列，链的组成一直在变。增长还要与链转移、终止竞争。

**连续插入三次乙烯且不终止，链上新增几个碳？**

- **A**   3
- **B**   6
- **C**   12

<details>
<summary>展开答案与推理</summary>

**B**  每个单体的两个碳都进入链。原有起始基团保留在链的另一端。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/growth) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/growth) · [茂锆催化链增长](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/polymerization) · [二氯二茂锆](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/cp2zrcl2) · [σ 键复分解](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/sigma-metathesis)

延伸阅读  [烯烃配位聚合](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/14%3A_Organometallic_Reactions_and_Catalysis/14.04%3A_Heterogeneous_Catalysts/14.4.01%3A_Ziegler-Natta_Polymerizations) · [插入与消除](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Introduction_to_Organometallic_Chemistry_%28Ghosh_and_Balakrishna%29/10%253A_Reaction_Mechanisms/10.02%253A_Insertion_and_Elimination_Reactions) · [σ 键复分解](https://chem.libretexts.org/Courses/Centre_College/CHE_332%3A_Inorganic_Chemistry/11%3A_Organometallic_Reactions_and_Catalysis/11.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands/11.1.04%3A_Sigma_Bond_Metathasis)

<a id="topic-rates"></a>

## 07 · 动力学

### 37 · 能垒从哪个谷底量起？

`ΔG‡ = G(TS) − G(reactant)     ·     ΔᵣG = G(product) − G(reactant)`

对一个可逆基元步骤，从反应物势阱量到过渡结构得到正向能垒。从产物势阱量到同一个过渡结构，得到逆向能垒。

设模型中三处 G 分别为 0、+70、−20 kJ mol⁻¹。正向活化需要 70，逆向需要 90，反应自由能是 −20。

> **易错点**  自由能下降的反应也可能很慢。机理动画的纵轴是示意尺度，不应从峰高反推出数值能垒。

**若 ΔᵣG = +10，正向能垒为 60 kJ mol⁻¹，逆向能垒是多少？**

- **A**   10 kJ mol⁻¹
- **B**   70 kJ mol⁻¹
- **C**   50 kJ mol⁻¹

<details>
<summary>展开答案与推理</summary>

**C**  产物比反应物高 10。从产物爬到同一过渡态所需的能量是 60 − 10 = 50。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/barriers) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/barriers) · [速率与选择性](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/kinetics) · [配体取代](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/substitution)

延伸阅读  [过渡态理论](https://goldbook.iupac.org/terms/view/T06470) · [艾林方程](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_%28Physical_and_Theoretical_Chemistry%29/Kinetics/06%3A_Modeling_Reaction_Kinetics/6.04%3A_Transition_State_Theory/6.4.01%3A_Eyring_equation)

### 38 · 怎样把活化自由能换成速率常数？

`k = κ(kBT/h) exp(−ΔG‡/RT)`

对单分子事件，过渡态理论中的温度同时出现在指前因子和指数项。κ 表示穿过分界面的传输系数，此练习取 1。

在 298.15 K，假设能垒为 70 kJ mol⁻¹，得 k 约 3.39 s⁻¹。只增加 5.7 kJ mol⁻¹，k 就降至约 0.34 s⁻¹，尽管能垒变化不到一成。

> **易错点**  单位必须一致，使用以焦耳表示的 R 时要将千焦换算为焦耳。ΔG‡ 本身可随温度变化，双分子速率常数还涉及标准态约定。

**温度不变时，将能垒降低 RT ln 10，k 变为原来的多少倍？**

- **A**   10×
- **B**   0.1×
- **C**   2×

<details>
<summary>展开答案与推理</summary>

**A**  比值中指前因子抵消，指数增加 ln 10，因此速率常数增大十倍。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/eyring) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/eyring) · [速率与选择性](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/kinetics) · [氧化加成](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/oxidative-addition)

延伸阅读  [艾林方程](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_%28Physical_and_Theoretical_Chemistry%29/Kinetics/06%3A_Modeling_Reaction_Kinetics/6.04%3A_Transition_State_Theory/6.4.01%3A_Eyring_equation) · [过渡态理论](https://goldbook.iupac.org/terms/view/T06470)

### 39 · 小能垒差如何放大成产物比例？

`A/B = exp[(ΔG‡B − ΔG‡A)/RT]`

若同一反应物有两条不可逆平行路径，且产物随后不互变，产物比等于两条有效一级速率常数之比。

在 298 K 且指前因子相同的情况下，若 A 的能垒低 5.7 kJ mol⁻¹，约每生成十份 A 就生成一份 B。因此 A 的分数是 10/11，约 91%。

> **易错点**  达到平衡时要考虑产物自由能。动力学产物比不能直接当作平衡常数。

**保持 A 的能垒较低且能垒差固定，升温会使 A/B 怎样变化？**

- **A**   不变
- **B**   增大
- **C**   趋近 1

<details>
<summary>展开答案与推理</summary>

**C**  温度升高时正指数变小。两条路径都可以变快，而选择性反而下降。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/selectivity) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/selectivity) · [速率与选择性](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/kinetics) · [钴催化氢甲酰化](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/hydroformylation)

延伸阅读  [过渡态理论](https://goldbook.iupac.org/terms/view/T06470) · [艾林方程](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_%28Physical_and_Theoretical_Chemistry%29/Kinetics/06%3A_Modeling_Reaction_Kinetics/6.04%3A_Transition_State_Theory/6.4.01%3A_Eyring_equation) · [氢甲酰化](https://chem.libretexts.org/Courses/Ripon_College/CHM_321%3A_Inorganic_Chemistry/07%3A_Organometallic_Reactions_and_Catalysis/7.03%3A_Organometallic_Catalysts/7.3.02%3A_Hydroformylation)

### 40 · 为什么更多配体会抑制催化？

`ML ⇄ M + L    ·    f(M) = Kd / (Kd + [L])`

将省略旁观配体后的活性片段记为 M。若解离快速达到平衡，且只有 M 与 ML 两种催化剂形态，活性分数可由催化剂质量守恒求出。

由 Kd = [M][L]/[ML] 和 [M]总 = [M] + [ML] 联立。[L] = Kd 时，有一半催化剂为 M。[L] = 9Kd 时，只有十分之一为 M。

> **易错点**  这里要用游离配体浓度。其他循环外物种或催化剂寿命改变也可能造成速率下降。

**若 [L] ≫ Kd 且速率正比于 [M]，对游离 L 的近似级数是多少？**

- **A**   +1
- **B**   0
- **C**   −1

<details>
<summary>展开答案与推理</summary>

**C**  此时活性分数约为 Kd/[L]。总催化剂与底物固定时，游离 L 加倍使速率近似减半。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/ligand-rate) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/ligand-rate) · [威尔金森催化加氢](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/wilkinson) · [钴催化氢甲酰化](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/hydroformylation) · [配体取代](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/substitution)

延伸阅读  [配体解离与取代](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/14%3A_Organometallic_Reactions_and_Catalysis/14.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands/14.1.01%3A_Ligand_Dissociation_and_Substitution) · [有机金属催化](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/12%3A_Organometallic_Reactions_and_Catalysis/12.02%3A_Organometallic_Catalysts)

### 41 · 氘代实验能证明什么？

`KIE = kH / kD`

以 D 替代 H 会改变振动能量。当标记键在影响速率的过程中生成或断裂时，可以出现一级动力学同位素效应。

其他条件相同，两组一级速率常数为 0.12 s⁻¹ 和 0.03 s⁻¹ 时，观测效应为 4。只标记 β 位与全面氘代检验的是不同假设。

> **易错点**  预平衡、竞争路径与同位素交换都可能掩盖或放大效应。较大的比值也不能唯一锁定某一个控制周转的过渡态。

**要检验 β-C–H 断裂是否影响速率，哪种比较最直接？**

- **A**   比较产物颜色
- **B**   同时改变金属与同位素
- **C**   同条件比较 β-H 与 β-D 速率

<details>
<summary>展开答案与推理</summary>

**C**  定点标记有助于控制变量。测量期间还应确认 D 留在所选位置。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/kie) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/kie) · [β-氢几何](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/beta) · [β-氢消除](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/beta-hydride) · [同位素位移](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/isotope)

延伸阅读  [一级同位素效应](https://goldbook.iupac.org/terms/view/P04831) · [动力学同位素效应](https://chem.libretexts.org/Courses/Knox_College/Chem_322%3A_Physical_Chemisty_II/01%3A_Chemical_Kinetics/1.08%3A_Isotope_Effects_in_Chemical_Reactions)

### 42 · 周转数与周转频率如何区分？

`TON = n(product)/n(catalyst)    ·    TOFₐᵥ = TON/Δt`

先说明分母和时间范围。此处产物按一比一形成，以投入的催化剂总量归一化。平均 TOF 表示所选时间内每份催化剂的平均周转速率。

30 min 内，0.020 mmol 催化剂对应生成 2.40 mmol 产物。TON = 120，平均频率为 4 min⁻¹，即 240 h⁻¹。

> **易错点**  寿命周转数需要跟踪失活。区间平均值与初始速率、每个活性位点的本征速率可能都不同。

**两小时发生 60 次周转，平均 TOF 是多少？**

- **A**   60 h⁻¹
- **B**   30 h⁻¹
- **C**   120 h⁻¹

<details>
<summary>展开答案与推理</summary>

**B**  将无量纲的周转数除以经过的时间，60/2 = 30 h⁻¹。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/turnover) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/turnover) · [铃木–宫浦交叉偶联](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/suzuki) · [速率与选择性](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/kinetics)

延伸阅读  [催化周转与频率](https://chem.libretexts.org/Ancillary_Materials/Worksheets/Worksheets%3A_Inorganic_Chemistry/Worksheets%3A_Structure_and_Reactivity_in_Organic_Biological_and_Inorganic_Chemistry/251_Workbook/19%3A_Kineticscatalyst) · [有机金属催化](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/12%3A_Organometallic_Reactions_and_Catalysis/12.02%3A_Organometallic_Catalysts)

<a id="topic-cases"></a>

## 08 · 综合推断

### 43 · 两种夹心分子，氧化后磁性为何相反？

`FeCp₂ → [FeCp₂]⁺     ·     CoCp₂ → [CoCp₂]⁺`

两个分子都失去一个电子。先数中性分子的总数并找到将要失去的电子，再判断氧化产生了一条单占轨道，还是清空了一条单占轨道。

二茂铁从 18e 变成 17e，出现一个未成对电子。二茂钴从 19e 出发，失去单占反键轨道中的电子，形成抗磁性的 18e 二茂钴鎓。

> **易错点**  相同的电子总数不能推出相同电位。取代基、介质和参比电极也会影响比较。

**哪个阳离子与中性二茂铁等电子？**

- **A**   [FeCp₂]⁺
- **B**   [CoCp₂]⁺
- **C**   [NiCp₂]⁺

<details>
<summary>展开答案与推理</summary>

**B**  Co(III) 为 d⁶。两个 η⁵-Cp⁻ 共给 12e，和二茂铁中的 Fe(II) 一样达到 18e。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/redox-pairs) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/redox-pairs) · [二茂铁](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ferrocene) · [二茂铁鎓](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ferrocenium) · [二茂钴](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/cobaltocene) · [二茂钴阳离子](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/cobaltocenium)

延伸阅读  [茂金属与分子轨道](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Map%3A_Inorganic_Chemistry_%28Housecroft%29/24%3A_Organometallic_chemistry-_d-block_elements/24.13%3A_Complexes_Containing_%28eta5%29-cyclopentadienyl_Ligands/24.13A%3A_Ferrocene_and_other_Metallocenes) · [电子计数与 18e 规则](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/10%3A_Organometallic_Chemistry/10.01%3A_Organometallic_Complexes/10.1.04%3A_Electron_Counting_and_the_18_Electron_Rule)

### 44 · 为什么峰会高于游离 CO？

`[Fe(CO)₆]²⁺   ·   ν̃(CO) ≈ 2204 cm⁻¹`

高于游离 CO 的峰位挑战了所有羰基配合物都应红移的假设。净力常数除了受 π 返馈影响，还受静电极化与 σ 给电子影响。

CO 为中性，Fe(II) 提供六个 d 电子。六个给体使总数达到 18e。缺电子中心的返馈很弱时，其他作用可使净效应转为蓝移。

> **易错点**  蓝移不能证明返馈完全消失。一个观测频率可以包含多种贡献。

**[Fe(CO)₆]²⁺ 与 [V(CO)₆]⁻ 的哪项性质相同？**

- **A**   金属氧化态
- **B**   CO 力常数
- **C**   d 电子数和 VEC

<details>
<summary>展开答案与推理</summary>

**C**  8 − 2 与 5 − (−1) 都得到 d⁶。金属核电荷和离子电荷不同，返馈强度也可以不同。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/nonclassical) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/nonclassical) · [六羰基铁(II)双阳离子](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/feco6) · [六羰基锰(I)阳离子](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/mnco6-plus) · [同位素位移](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/isotope)

延伸阅读  [羰基与膦配体](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Advanced_Inorganic_Chemistry_%28Wikibook%29/01%3A_Chapters/1.20%3A_Dative_ligands_-_CO_and_phosphines) · [配体场理论与 ν(CO)](https://chem.libretexts.org/Workbench/Elena%27s_Book/Inorganic_Chemistry/2%3A_Ligand_Field_Theory/2.01%3A_Ligand_Field_Theory_Fundamentals)

### 45 · 键更长，还是取代更快？

`trans influence → ground state    ·    trans effect → kinetics`

反位影响讨论配体对面那条键在基态的性质。动力学反位效应讨论在可比体系中，该配体怎样改变对面基团被取代的速率。

在蔡斯盐阴离子中，比较乙烯反位的 Pt–Cl 与另外两条 Pt–Cl 的长度。衍射给出结构信息。若要检验动力学活化，还要在受控条件下比较取代速率。

> **易错点**  键伸长可以启发动力学假设，但单靠它得不到速率常数，也无法确定机理。

**哪项观测直接检验动力学反位效应？**

- **A**   金属族序数
- **B**   一条 Pt–Cl 键长
- **C**   可比体系的取代速率常数

<details>
<summary>展开答案与推理</summary>

**C**  保持离去基团与进入给体可比，改变反位配体并测量速率。键长报告的是基态信息。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/trans-effect) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/trans-effect) · [蔡斯盐](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/zeise) · [配体取代](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/substitution) · [速率与选择性](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/kinetics)

延伸阅读  [反位效应与反位影响](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Organometallic_Chemistry_%28Evans%29/04%3A_Fundamentals_of_Organometallic_Chemistry/4.12%3A_The_trans_cis_Effects_and_Influences) · [烯烃配位与返馈](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Introduction_to_Organometallic_Chemistry_%28Ghosh_and_Balakrishna%29/09%3A_Complexes_of_bound_Ligands/9.01%3A_Metal_Alkene_Complexes)

### 46 · 画出醛产物的碳来源

`CH₃CH=CH₂ + CO + H₂ → C₄H₈O`

烯烃原有的三个碳保留，第四个碳由羰基配体提供。第一次氢迁移的方向决定钴最初连到末端碳还是内侧碳。

若钴连到末端碳，正丙基中间体迁到 CO 上得到丁酰基，氢解后生成丁醛。异丙基路径则通向 2-甲基丙醛。

> **易错点**  在 CO 捕获之前，插入可能逆转。因此实测产物比也可能受到初次取向选择之后各步的影响。

**若所有可用 CO 均为 ¹³CO 且无碳交换，两种醛都会在哪个位置带标记？**

- **A**   全部四个碳
- **B**   醛基碳
- **C**   烷基的甲基

<details>
<summary>展开答案与推理</summary>

**B**  配位 CO 变成酰基 C=O。与氢负配体偶联时，同一碳成为 CHO 中的碳。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/aldehyde) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/aldehyde) · [钴催化氢甲酰化](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/hydroformylation) · [四羰基氢化钴](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/hcoco4) · [烯烃 1,2-插入](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/alkene-insertion)

延伸阅读  [氢甲酰化](https://chem.libretexts.org/Courses/Ripon_College/CHM_321%3A_Inorganic_Chemistry/07%3A_Organometallic_Reactions_and_Catalysis/7.03%3A_Organometallic_Catalysts/7.3.02%3A_Hydroformylation) · [插入与消除](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Introduction_to_Organometallic_Chemistry_%28Ghosh_and_Balakrishna%29/10%253A_Reaction_Mechanisms/10.02%253A_Insertion_and_Elimination_Reactions)

### 47 · 释放产物前，最后形成哪条键？

`Ar–Pd–NR₂  →  Ar–NR₂    |    R–Pt–SiR′₃  →  R–SiR′₃`

找出还原消除前连接在同一金属上的两个 X 型基团。这里的线式只列出连接关系，偶联还需要合适的几何排列。

钯催化胺化时，去质子得到可与芳基偶联的氨基配体。经典 Chalk–Harrod 硅氢加成中，烯烃插入 Pt–H 后留下烷基与硅基用于偶联。

> **易错点**  修正的硅氢加成路径让烯烃插入 Pt–Si。即便总产物相同，最后形成的键也可能不同。

**修正路径中烯烃插入 Pt–Si 后，还原消除形成哪条键？**

- **A**   Si–Si
- **B**   C–H
- **C**   C–Si

<details>
<summary>展开答案与推理</summary>

**B**  C–Si 已在插入时形成。剩下的氢负配体和新烷基在铂上偶联，形成 C–H。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/last-bond) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/last-bond) · [布赫瓦尔德–哈特维希胺化](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/amination) · [Chalk–Harrod 硅氢加成](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/hydrosilylation) · [还原消除](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/reductive-elimination)

延伸阅读  [C–N 偶联中的配体与机理](https://pmc.ncbi.nlm.nih.gov/articles/PMC6939672/) · [布赫瓦尔德–哈特维希胺化](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Catalysis/Catalyst_Examples/Buchwald-Hartwig_Amination) · [硅氢加成](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Catalysis/Catalyst_Examples/Hydrosilylation)

### 48 · 用两张谱推断未知构型

`Mo(CO)₄L₂   ·   4 ν̃(CO)   ·   2 δ(¹³CO)`

假设样品为单一静态八面体物种，两个单齿 L 相同。第一张谱有四个分辨开的 CO 基频，第二张谱显示两类数目相等的羰基环境。

四个允许伸缩符合顺式 C₂ᵥ。两类位点分别为与 L 相对的一对 CO，以及彼此相对的一对 CO。两项独立证据一致，总数仍为 18e。

> **易错点**  混合物或快速交换会使简单计数失效。需要检查样品纯度、分辨率与每种技术的时间尺度。

**若改成理想反式异构体，按相同顺序预计得到什么结果？**

- **A**   一个红外峰，一类 CO 位点
- **B**   四个峰，四类位点
- **C**   两个峰，一类位点

<details>
<summary>展开答案与推理</summary>

**A**  赤道面上的四个 CO 由对称性关联，只有一类位点。仅二重简并的 Eᵤ 伸缩具有红外活性。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/isomer-evidence) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/isomer-evidence) · [羰基对称性](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/symmetry) · [顺式四羰基双膦钼](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/mo-cis) · [反式四羰基双膦钼](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/mo-trans)

延伸阅读  [伸缩频率与结构鉴定](https://chem.libretexts.org/Courses/University_of_California_Davis/Chem_124A%3A_Fundamentals_of_Inorganic_Chemistry/04%3A_Symmetry_and_Group_Theory/4.05%3A_Examples_and_Applications_of_Symmetry/4.5.05%3A_Stretching_Frequencies_and_Structure_Determination) · [羰基振动模式](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/04%3A_Group_Theory/4.03%3A_Application_to_Vibrational_Spectroscopy/4.3.03%3A_Carbonyl_Vibrational_Modes) · [羰基与膦配体](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Advanced_Inorganic_Chemistry_%28Wikibook%29/01%3A_Chapters/1.20%3A_Dative_ligands_-_CO_and_phosphines)

<a id="topic-symmetry"></a>

## 09 · 轨道与对称性

### 49 · 轨道的两种颜色表示什么？

`ψ → −ψ     ·     |−ψ|² = |ψ|²`

两种颜色区分实波函数的正负号。将孤立轨道各处的符号同时反转，密度预测不变。参与叠加的轨道之间的相对符号决定何处增强、何处相消。

选 dxy 并反转整体相位。四个波瓣同时换色，节面与角向权重平方不变。再考虑两条轨道在同一重叠区域相加和相减时的差异。

> **易错点**  正负相位与电荷正负无关。角向图还省略了随距离变化的径向因子。

**只改变一个孤立实轨道的整体符号，节点会怎样变化？**

- **A**   转动 90°
- **B**   全部消失
- **C**   位置不变

<details>
<summary>展开答案与推理</summary>

**C**  所有满足 ψ = 0 的方向也满足 −ψ = 0。改变整体符号约定不会移动零点。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/phase) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/phase) · [三维 d 轨道](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/angular) · [轨道与红外](https://felixjiashengfu.github.io/orbital-lab-organometallic/#orbitals)

延伸阅读  [轨道相位与成键](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/03%3A_Molecular_Orbitals/3.01%3A_Formation_of_Molecular_Orbitals_From_Atomic_Orbitals) · [实 d 轨道与节点](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Quantum_Chemistry_%28Blinder%29/01%3A_Chapters/1.07%3A_Hydrogen_Atom)

### 50 · 两个平面，还是两个圆锥面？

`dxy ∝ xy    ·    dz² ∝ 3z² − r²`

d 轨道有两个角节点。将角向函数设为零，就得到振幅为零的方向。常见的四叶形轨道具有节面，轴向 dz² 的节点形状则不同。

dxy 令 x = 0 或 y = 0，得到 yz 与 xz 两个平面。单位球上 dz² 令 3z² − 1 = 0，得到 z = ±1/√3。上方圆锥母线与 +z 轴的夹角约为 54.7°。

> **易错点**  dz² 的赤道环是一个与轴向波瓣相位相反的波瓣。环本身有非零振幅。

**在 (1, 1, 1)/√3 方向，以下哪条 d 函数为零？**

- **A**   dz²
- **B**   dxy
- **C**   dxz

<details>
<summary>展开答案与推理</summary>

**A**  此时 z² = 1/3，轴向函数为零。xy 和 xz 的值都为 1/3。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/nodes) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/nodes) · [三维 d 轨道](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/angular)

延伸阅读  [实 d 轨道与节点](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Quantum_Chemistry_%28Blinder%29/01%3A_Chapters/1.07%3A_Hydrogen_Atom)

### 51 · 六个配体轨道如何与金属匹配？

`Γσ(Oₕ) = A₁g + Eɡ + T₁ᵤ     ·     1 + 2 + 3 = 6`

把六个朝向金属的配体 σ 轨道组合成对称性匹配的线性组合，简称 SALC。在无畸变的八面体中，只有对称性匹配的金属轨道能够与它们混合。

六个配体朝内的波瓣取同相等权相加得到 A₁g，对应金属 s。相对配体取差形成 T₁ᵤ，对应 p。剩下的一对为 Eɡ，匹配 dz² 与 dx²−y²。

> **易错点**  对称性匹配只说明允许混合。混合程度还取决于能量接近程度与空间重叠。

**金属哪组 d 轨道在这六个配体 σ 组合中没有匹配对象？**

- **A**   eɡ
- **B**   t₂g
- **C**   两组都没有

<details>
<summary>展开答案与推理</summary>

**B**  配体 σ 表示中没有 T₂g。只考虑 σ 相互作用时，dxy、dxz、dyz 保持非键性。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/salc) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/salc) · [三维 d 轨道](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/angular) · [六羰基铬](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/crco6)

延伸阅读  [八面体 σ 对称性匹配](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Principles_of_Inorganic_Chemistry_II_%28Nocera%29/01%3A_Chapters/1.12%3A_Octahedral_ML_Sigma_Complexes) · [配位化合物的分子轨道](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/07%3A_Coordination_Chemistry_II_-_Bonding/7.01%3A_Theories_of_Electronic_Structure)

### 52 · 推导八面体分裂能

`Eᵢ = wσ eσ + wπ eπ    ·    Δₒ = 3eσ − 4eπ`

角重叠模型将各个等价配体方向的贡献相加。沿 z 轴的一个配体给 dz² 一个单位 σ 贡献，并给 dxz 和 dyz 各一个单位 π 贡献。

对 dz²，两个轴向 σ 权重各为 1，四个赤道方向各为 (−½)²，总和是 3。对 dxy，沿 x、y 的四个配体各给一个 π 权重，总和为 4。两组能量相减即得 Δₒ。

> **易错点**  实验表以未扰动的 d 轨道为零。若要得到重心图，须从各能级减去五条轨道的平均能量。

**当 eπ = −0.25 eσ 时，Δₒ 是 eσ 的几倍？**

- **A**   4
- **B**   2
- **C**   3

<details>
<summary>展开答案与推理</summary>

**A**  3 − 4(−0.25) = 4。负的 π 贡献降低 t₂g，使能隙增大。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/aom) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/aom) · [三维 d 轨道](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/angular) · [配体场](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field)

延伸阅读  [角重叠模型参数](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/10%3A_Coordination_Chemistry_II_-_Bonding/10.04%3A_Angular_Overlap/10.4.05%3A_The_Magnitude_of_Parameters_e_e_and) · [角重叠模型中的 σ 作用](https://chem.libretexts.org/Courses/Barry_University/CHE360%3A_Inorganic_Chemistry/09%3A_Coordination_Chemistry_II-_Bonding/9.12%3A_Sigma_Bonding_in_the_Angular_Overlap_Model)

### 53 · 从方向余弦推回九分之四

`Δₜ / Δₒ ≈ (4eσ/3) / (3eσ) = 4/9`

沿立方体交替的四条体对角线方向放置四面体给体。在单位球上，每个方向都满足 x² = y² = z² = 1/3。两条 e 函数在这些方向都为零。

对 dxy，每个配体方向的 σ 振幅平方为 (√3 xy)² = 1/3。四个配体合计 4/3，dxz 与 dyz 同理。对照八面体上组轨道的权重 3，就得出比值。

> **易错点**  这一比值要求 σ 参数相同，π 作用可忽略。任取两个不同配合物时并不适用。

**四面体纯 σ 模型中，dx²−y² 的 wσ 是多少？**

- **A**   0
- **B**   1
- **C**   4/3

<details>
<summary>展开答案与推理</summary>

**A**  每个给体方向的 x² − y² 都是零，平方求和仍为零。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/tetra-ratio) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/tetra-ratio) · [三维 d 轨道](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/angular) · [四氯合镍(II)酸根](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ni-cl4)

延伸阅读  [角重叠模型中的 σ 作用](https://chem.libretexts.org/Courses/Barry_University/CHE360%3A_Inorganic_Chemistry/09%3A_Coordination_Chemistry_II-_Bonding/9.12%3A_Sigma_Bonding_in_the_Angular_Overlap_Model) · [配位化合物的光谱与磁性](https://openstax.org/books/chemistry-atoms-first-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds)

### 54 · π 受体为何增大八面体分裂？

`π donor → eπ > 0     ·     π acceptor → eπ < 0`

配体上较低的已占 π 轨道与金属轨道混合时，可使较高的金属型 t₂g 反键组合上移。配体较高的空 π\* 轨道则可稳定较低的金属型组合。

固定 eσ，把 eπ/eσ 从 +0.25 调到 −0.25。八面体模型的 Δₒ 从 2eσ 变成 4eσ。观察 t₂g 三行即可判断哪些轨道发生移动。

> **易错点**  真实换配体时，σ 成键、键长与 π 作用都可能改变。滑块只隔离其中一个参数。

**保持 eσ 不变，增大正值 eπ 对八面体能隙有何影响？**

- **A**   不变
- **B**   增大
- **C**   减小

<details>
<summary>展开答案与推理</summary>

**C**  由 Δₒ = 3eσ − 4eπ 可知，正的给体贡献使 t₂g 相对 eɡ 上升，能隙缩小。

</details>

[在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/pi-sign) · [配套 AI 案例](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/pi-sign) · [三维 d 轨道](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/angular) · [轨道与红外](https://felixjiashengfu.github.io/orbital-lab-organometallic/#orbitals) · [六氰合铁(II)酸根](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ferrocyanide)

延伸阅读  [角重叠模型参数](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/10%3A_Coordination_Chemistry_II_-_Bonding/10.04%3A_Angular_Overlap/10.4.05%3A_The_Magnitude_of_Parameters_e_e_and) · [配位化合物的分子轨道](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/07%3A_Coordination_Chemistry_II_-_Bonding/7.01%3A_Theories_of_Electronic_Structure) · [配体场理论与 ν(CO)](https://chem.libretexts.org/Workbench/Elena%27s_Book/Inorganic_Chemistry/2%3A_Ligand_Field_Theory/2.01%3A_Ligand_Field_Theory_Fundamentals)

<a id="practice"></a>

## 10 · 电子计数专项练习

求出指定金属中心的价电子数，用离子法和中性法各验算一次。

[电子计数沙盒](https://felixjiashengfu.github.io/orbital-lab-organometallic/#counting)

### 01 · 二氯二茂钛

`Ti(η⁵-C₅H₅)₂Cl₂`　12e · 14e · 16e · 18e

<details>
<summary>提示</summary>

Ti 位于第 4 族；每个 η⁵-Cp⁻ 按离子法给 6e，每个 Cl⁻ 给 2e。

</details>

<details>
<summary>答案与解析</summary>

**16e**  离子法：Ti(+IV) d⁰ (0e) + 2×Cp⁻ (12e) + 2×Cl⁻ (4e) = 16e⁻；中性法：4 + 10 + 2 = 16e⁻。

</details>

### 02 · 蔡斯盐阴离子

`[PtCl₃(η²-C₂H₄)]⁻`　14e · 16e · 18e · 20e

<details>
<summary>提示</summary>

Pt 位于第 10 族，注意整个配离子带 −1 电荷！

</details>

<details>
<summary>答案与解析</summary>

**16e**  离子法：Pt(+II) d⁸ (8e) + 3×Cl⁻ (6e) + C₂H₄ (2e) = 16e⁻；中性法：10 + 1 + 3 + 2 = 16e⁻。

</details>

### 03 · 十羰基二锰（单锰计）

`Mn₂(CO)₁₀ (per Mn)`　16e · 17e · 18e · 19e

<details>
<summary>提示</summary>

Mn 为第 7 族，配位 5 个端基 CO，另含 1 条 Mn–Mn 单键。

</details>

<details>
<summary>答案与解析</summary>

**18e**  Mn(0) d⁷ (7e) + 5×CO (10e) + 1 条 Mn–Mn 单键 (每锰 1e) = 18e⁻。

</details>

### 04 · 施罗克钼亚烷基

`Mo(=CHtBu)(=NAr)(OR)₂`　12e · 14e · 16e · 18e

<details>
<summary>提示</summary>

Mo 为第 6 族；线性亚胺基 (≡NAr) 为 X₂L (中性法 4e)，亚烷基为 X₂ (中性法 2e)。

</details>

<details>
<summary>答案与解析</summary>

**14e**  离子法：Mo(+VI) d⁰ (0e) + 4 + 6 + 4 = 14e⁻；中性法：6 + 2 + 4 + 2 = 14e⁻。

</details>

### 05 · 中性二茂钴

`Co(η⁵-C₅H₅)₂ (neutral!)`　16e · 17e · 18e · 19e

<details>
<summary>提示</summary>

Co 在第 9 族（Fe 右侧一格）。把二茂铁中的 Fe 换成中性 Co 会多几个电子？

</details>

<details>
<summary>答案与解析</summary>

**19e**  Co(+II) d⁷ (7e) + 2×Cp⁻ (12e) = 19e⁻！多出的反键电子正是二茂钴具强单电子还原性的根源。

</details>

### 06 · 瓦斯卡配合物

`trans-IrCl(CO)(PPh₃)₂`　14e · 16e · 18e · 20e

<details>
<summary>提示</summary>

Ir 为第 9 族；Cl 为 X 型配体，CO 与两个 PPh₃ 均为 L 型。

</details>

<details>
<summary>答案与解析</summary>

**16e**  离子法：Ir(+I) d⁸ (8e) + 2 + 2 + 4 = 16e⁻，随时准备氧化加成至 18e！

</details>

### 07 · 六羰基钒

`V(CO)₆ (neutral)`　16e · 17e · 18e · 19e

<details>
<summary>提示</summary>

V 为第 5 族，六个 CO 各给 2e。结果是偶数吗？

</details>

<details>
<summary>答案与解析</summary>

**17e**  V(0) d⁵ (5e) + 6×CO (12e) = 17e⁻。罕见的稳定 17e 金属自由基：空间拥挤无法二聚，易被还原为 18e 的 [V(CO)₆]⁻。

</details>

### 08 · 二茂铁鎓阳离子

`[Fe(η⁵-C₅H₅)₂]⁺`　16e · 17e · 18e · 19e

<details>
<summary>提示</summary>

从 18e 的二茂铁出发，再去掉 1 个电子（+1 电荷）。

</details>

<details>
<summary>答案与解析</summary>

**17e**  离子法：Fe(+III) d⁵ (5e) + 2×Cp⁻ (12e) = 17e⁻。可逆的 Fc⁺/Fc 电对是非水电化学的标准内参比。

</details>

### 09 · 苯三羰基铬

`Cr(η⁶-C₆H₆)(CO)₃`　16e · 17e · 18e · 20e

<details>
<summary>提示</summary>

η⁶-苯为中性 L₃ 配体（6e），每个 CO 为 L（2e）。

</details>

<details>
<summary>答案与解析</summary>

**18e**  Cr(0) d⁶ (6e) + η⁶-C₆H₆ (6e) + 3×CO (6e) = 18e⁻。Cr(CO)₃ 单元吸电子，使苯环可发生亲核芳香取代。

</details>

### 10 · 孟山都催化剂阴离子

`cis-[Rh(CO)₂I₂]⁻`　14e · 16e · 17e · 18e

<details>
<summary>提示</summary>

Rh 为第 9 族；两个 I⁻ 为 X 型配体，配离子带 −1 电荷。

</details>

<details>
<summary>答案与解析</summary>

**16e**  离子法：Rh(+I) d⁸ (8e) + 2×CO (4e) + 2×I⁻ (4e) = 16e⁻；中性法：9 + 1 + 4 + 2 = 16e⁻。平面四方，对 CH₃I 具亲核性。

</details>

### 11 · 八羰基二钴（单钴计）

`Co₂(CO)₆(μ-CO)₂ (per Co)`　16e · 17e · 18e · 19e

<details>
<summary>提示</summary>

每个 Co 有 3 个端基 CO，共享 2 个桥联 CO（各向每个 Co 提供 1e），另有一条 Co–Co 键。

</details>

<details>
<summary>答案与解析</summary>

**18e**  Co(0) d⁹ (9e) + 3×CO (6e) + 2×μ-CO (2e) + Co–Co (1e) = 每钴 18e⁻。

</details>

### 12 · 六羰基钛酸根(2−)

`[Ti(CO)₆]²⁻`　14e · 16e · 18e · 20e

<details>
<summary>提示</summary>

Ti 为第 4 族，但 2− 电荷额外带来 2 个电子。

</details>

<details>
<summary>答案与解析</summary>

**18e**  Ti(−II) d⁶ (6e) + 6×CO (12e) = 18e⁻。与 Cr(CO)₆ 等电子，但极富电子的 Ti 使 ν(CO) 降至约 1748 cm⁻¹。

</details>

### 13 · 环戊二烯基三羰基锰

`(η⁵-C₅H₅)Mn(CO)₃`　16e · 17e · 18e · 19e

<details>
<summary>提示</summary>

Mn 为第 7 族；Cp 为 L₂X（中性法 5e，离子法 Cp⁻ 6e）。

</details>

<details>
<summary>答案与解析</summary>

**18e**  离子法：Mn(+I) d⁶ (6e) + Cp⁻ (6e) + 3×CO (6e) = 18e⁻；中性法：7 + 5 + 6 = 18e⁻。经典三腿钢琴凳结构。

</details>

### 14 · Kaminsky 聚合活性阳离子

`[Cp₂ZrMe]⁺`　12e · 14e · 16e · 18e

<details>
<summary>提示</summary>

Zr 为第 4 族；离子法中 Cp 与 Me 均为阴离子配体，配合物带 +1 电荷。

</details>

<details>
<summary>答案与解析</summary>

**14e**  离子法：Zr(+IV) d⁰ (0e) + 2×Cp⁻ (12e) + CH₃⁻ (2e) = 14e⁻。由 MAO 活化 Cp₂ZrCl₂ 得到的强亲电、不饱和阳离子，可催化烯烃聚合。

</details>

### 15 · 二茂镍

`Ni(η⁵-C₅H₅)₂`　16e · 18e · 19e · 20e

<details>
<summary>提示</summary>

不要数到 18 就停。每个 Cp 的形式电荷是 −1。

</details>

<details>
<summary>答案与解析</summary>

**20e**  Ni(II) d⁸ + 12 = 20e。最上面的两个电子分占一组简并轨道。

</details>

### 16 · 高自旋水合离子

`[Fe(H₂O)₆]²⁺`　12e · 14e · 16e · 18e

<details>
<summary>提示</summary>

水是 L 型给体。自旋改变的是 d 电子的排布。

</details>

<details>
<summary>答案与解析</summary>

**18e**  Fe(II) d⁶ + 6 × 2 = 18e。在这个弱场实例中，仍有四个未成对电子。

</details>

### 17 · 拉长八面体

`[Cu(H₂O)₆]²⁺`　17e · 18e · 19e · 21e

<details>
<summary>提示</summary>

本模型将两个较远的轴向水配体也计入，共六个。

</details>

<details>
<summary>答案与解析</summary>

**21e**  Cu(II) d⁹ + 12 = 21e。弱场配离子不宜直接照搬羰基配合物的稳定性经验。

</details>

### 18 · 三个螯合配体

`[Cr(κ²-en)₃]³⁺`　9e · 12e · 15e · 18e

<details>
<summary>提示</summary>

en 表示乙二胺，两个氮原子都在配位。

</details>

<details>
<summary>答案与解析</summary>

**15e**  Cr(III) d³ + 3 × 4 = 15e。三个配体分子形成六个金属–氮接触。

</details>

### 19 · 三联吡啶合钌

`[Ru(bpy)₃]²⁺`　12e · 16e · 18e · 20e

<details>
<summary>提示</summary>

基态中将每个联吡啶视作中性 L₂ 螯合配体。

</details>

<details>
<summary>答案与解析</summary>

**18e**  Ru(II) d⁶ + 3 × 4 = 18e。中性法也得到 8 + 12 − 2。

</details>

### 20 · 三羰基丁二烯铁

`(η⁴-C₄H₆)Fe(CO)₃`　14e · 16e · 18e · 20e

<details>
<summary>提示</summary>

中性共轭二烯的两组 π 键都参与配位。

</details>

<details>
<summary>答案与解析</summary>

**18e**  Fe(0) d⁸ + η⁴-二烯 (4) + 3 CO (6) = 18e。若只有一个双键配位则为 16e。

</details>

### 21 · 烯丙基钯

`(η³-C₃H₅)PdCl(PPh₃)`　12e · 14e · 16e · 18e

<details>
<summary>提示</summary>

η³-烯丙基为 LX 型，只有一个负电荷。

</details>

<details>
<summary>答案与解析</summary>

**16e**  Pd(II) d⁸ + 烯丙基 (4) + Cl⁻ (2) + 膦 (2) = 16e。中性法为 10 + 3 + 1 + 2。

</details>

### 22 · 硝普根，线性 NO 极限

`[Fe(CN)₅(NO)]²⁻`　16e · 17e · 18e · 20e

<details>
<summary>提示</summary>

离子法取 NO⁺，中性法将线性 NO 计为 3e。

</details>

<details>
<summary>答案与解析</summary>

**18e**  配体总电荷 −5 + 1 = −4，得到 Fe(II)。离子法 6 + 10 + 2 = 18e，中性法 8 + 5 + 3 + 2。

</details>

### 23 · 线性亚硝酰钴

`Co(CO)₃(NO)`　15e · 16e · 17e · 18e

<details>
<summary>提示</summary>

线性 NO 按 +1 形式电荷处理，允许金属出现负氧化态。

</details>

<details>
<summary>答案与解析</summary>

**18e**  Co(−I) d¹⁰ + 6 + 2 = 18e。中性法为 9 + 6 + 3。这是形式记账约定。

</details>

### 24 · Kubas 分子氢配合物

`W(CO)₃(PCy₃)₂(η²-H₂)`　14e · 16e · 18e · 20e

<details>
<summary>提示</summary>

完整的 H₂ 分子是一个 L 型给体。

</details>

<details>
<summary>答案与解析</summary>

**18e**  W(0) d⁶ + 3 CO (6) + 两个膦 (4) + H₂ (2) = 18e。若断裂成两个氢负配体，氧化态改变而总数不变。

</details>

### 25 · 环滑移后、给体进入前

`(η³-C₅H₅)Rh(CO)₂`　14e · 15e · 16e · 18e

<details>
<summary>提示</summary>

只数 L 配位前的假想滑移片段。

</details>

<details>
<summary>答案与解析</summary>

**16e**  Rh(I) d⁸ + η³-Cp⁻ (4) + 2 CO (4) = 16e。环仍为 η³ 时再结合 L 就回到 18e。

</details>

### 26 · 甲基迁移后的酰基

`Mn(κ¹-C(O)Me)(CO)₄`　14e · 16e · 17e · 18e

<details>
<summary>提示</summary>

该极限结构中酰基仅以碳端配位。

</details>

<details>
<summary>答案与解析</summary>

**16e**  Mn(I) d⁶ + 酰基 (2) + 4 CO (8) = 16e。插入的 CO 已经成为酰基的一部分。

</details>

### 27 · 钯氨基中间体，L = PR₃

`LPd(Ar)(NR₂)`　12e · 14e · 16e · 18e

<details>
<summary>提示</summary>

NR₂⁻ 使用 σ 给电子的 X 型模型，只有一个膦配体。

</details>

<details>
<summary>答案与解析</summary>

**14e**  Pd(II) d⁸ + 2 + 2 + 2 = 14e。C–N 还原消除后形式上生成 12e LPd(0)。

</details>

### 28 · Si–H 活化后的铂

`PtH(SiR₃)(PR₃)₂`　12e · 14e · 16e · 18e

<details>
<summary>提示</summary>

氢负配体和硅基都属于 X 型。

</details>

<details>
<summary>答案与解析</summary>

**16e**  Pt(II) d⁸ + H⁻ (2) + SiR₃⁻ (2) + 两个膦 (4) = 16e。配位一分子烯烃后将达到 18e。

</details>

### 29 · 氢甲酰化活性片段

`HCo(CO)₃`　15e · 16e · 17e · 18e

<details>
<summary>提示</summary>

从 HCo(CO)₄ 移去一个中性给体。

</details>

<details>
<summary>答案与解析</summary>

**16e**  Co(I) d⁸ + H⁻ (2) + 三个 CO (6) = 16e。CO 离去腾出位点，钴没有被还原。

</details>

### 30 · 直线形金(I)

`AuCl(PPh₃)`　12e · 14e · 16e · 18e

<details>
<summary>提示</summary>

金在第 11 族，+I 价为 d¹⁰。

</details>

<details>
<summary>答案与解析</summary>

**14e**  Au(I) d¹⁰ + 两个 2e 给体 = 14e。d 轨道全满的 Au(I) 常见直线形二配位构型。

</details>
