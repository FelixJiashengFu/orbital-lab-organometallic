<div align="center">

<img src="./public/og-v23.png" alt="Orbital Lab — Interactive Organometallic Chemistry" width="100%" />

# ⚛️ Orbital Lab — Interactive Organometallic Chemistry

**See the bonds. Understand the change.**  
**交互式有机金属化学教学实验室 — 看见化学键，读懂催化演变。**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-10231e?style=for-the-badge&logo=githubpages&logoColor=d8fa7c)](https://felixjiashengfu.github.io/orbital-lab-organometallic/)
[![Release](https://img.shields.io/github/v/release/FelixJiashengFu/orbital-lab-organometallic?style=for-the-badge&color=d8fa7c&labelColor=10231e&label=Release)](https://github.com/FelixJiashengFu/orbital-lab-organometallic/releases/latest)
[![Platforms](https://img.shields.io/badge/Web%20%C2%B7%20Windows%20%C2%B7%20macOS%20%C2%B7%20Linux%20%C2%B7%20Android-173129?style=for-the-badge&logo=tauri&logoColor=d8fa7c)](#-download--下载安装)
[![Next.js](https://img.shields.io/badge/Next.js-16-10231e?style=for-the-badge&logo=nextdotjs&logoColor=ffffff)](https://nextjs.org/)
[![Three.js](https://img.shields.io/badge/Three.js%20%2B%20R3F-True%203D-173129?style=for-the-badge&logo=threedotjs&logoColor=d8fa7c)](https://docs.pmnd.rs/react-three-fiber/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-173129?style=for-the-badge&logo=typescript&logoColor=9fe0d0)](https://www.typescriptlang.org/)

[🚀 Launch Live Lab](https://felixjiashengfu.github.io/orbital-lab-organometallic/) · [⬇️ Download Apps](#-download--下载安装) · [🧪 Interactive Modules](#-interactive-modules--核心实验模块) · [📚 中文讲义](./docs/study-guide.zh.md) · [English workbook](./docs/study-guide.en.md) · [Web v2.3](./docs/release-notes/v2.3.0.md) · [⚡ Quick Start](#-quick-start--本地运行与部署)

</div>

---

## Web v2.3 · 化学 AI 专题 / AI for organometallic chemistry

[**打开 AI 实验室 / AI Lab**](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai) · [中文 AI 讲义](./docs/ai-guide.zh.md) · [English AI workbook](./docs/ai-guide.en.md) · [数据与复现 / Methods](./docs/ai-methods.md)

**能隙模型多训练 90 轮就更准吗？** 打开[神经网络实验](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/bond)，选“训练神经网络”和 HOMO–LUMO 能隙。保持 Fe、包含距离、保留 Fe 训练记录。分别训练到 30 和 120 轮，比较训练 RMSE 与 24 条留出样本的 RMSE，再导出 CSV 核对。切到[区间覆盖实验](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/cases)，查看排除整种金属后预测区间能否覆盖参考值。

**Every chemistry lesson has a matching AI case.** The nine labs include 27 short concept explanations, reproducible comparisons and 54 new questions. The site now has 138 questions across chemistry, electron counting and AI. Bookmarks and mistakes are tracked separately for chemistry and AI. Training runs in the browser with no API key. After the offline cache installs, simulations and CSV export work offline.

| 主题 / Topic | 配套 AI 实验 / Matched lab | 动手问题 / Question |
| --- | --- | --- |
| 形式计数 / Counting | [线性回归 / Regression](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/count) | How does the model learn the sign of charge? |
| 配体场 / Spin | [决策树 / Decision tree](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/field) | 为什么弱场训练集会让模型全票误判？ |
| 成键 / Bonding | [近邻与神经网络 / kNN & MLP](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/bond) | Does adding distances improve a prediction? |
| 光谱 / Spectroscopy | [贝叶斯推断 / Bayesian inference](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/spectra) | 漏检一条 IR 峰，加入拉曼证据后会怎样？ |
| 基元反应 / Mechanisms | [反应指纹 / Fingerprints](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/steps) | Which bond changes resolve a tie? |
| 催化 / Catalysis | [贝叶斯优化 / GP-UCB](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/cycles) | 只剩八次评估，如何平衡探索与利用？ |
| 动力学 / Kinetics | [物理引导回归 / Eyring fit](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/rates) | How well does the fit extrapolate to 380 K? |
| 综合推断 / Transfer | [保形预测 / Conformal intervals](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/cases) | 目标覆盖率 90%，单独看 Fe 能命中多少？ |
| 轨道 / Symmetry | [对称性特征 / Angular features](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/symmetry) | Why can squared coordinates miss the sign of dxy? |

![浏览器内训练神经网络，比较 Fe 配合物的能隙预测 / Comparing a local neural network with kNN on the Fe gap task](./docs/screenshots/ai-network-v23.png)

**数据边界 / Data scope**　成键与区间实验使用 [tmQM 2024](https://github.com/uiocompcat/tmQM/tree/ece824419c9006fe66436daf233822b75533b82f) 的 1,440 条计算记录，涵盖 12 种金属。自然电荷与轨道能隙是计算标签。其他实验使用形式计数、理想光谱与机理或合成示例。The synthetic catalyst scores have no experimental yield units. See the [upstream MIT licence](./public/tmQM-LICENSE.txt) and [validation script](./scripts/verify-ai.py).

## 化学课程 · 从一个问题开始 / Start with a chemistry question

[**进入 54 节互动课**](https://felixjiashengfu.github.io/orbital-lab-organometallic/#learn) · [**中文自学讲义**](./docs/study-guide.zh.md) · [**English workbook**](./docs/study-guide.en.md)

两个铁离子都是 d⁶、18e，为什么只有一个表现出顺磁性？先在首页切换水和氰配体，数一数单占轨道。再读[高低自旋例题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/spin)，把 [d 电子数调到 7](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field)，检验自己的预测。

**Orbital Lab** connects 40 idealised organometallic and coordination structures to 54 bilingual lessons. Each lesson includes a worked example, a common misconception, a question with reasoning and links to the relevant model and references. The two chemistry workbooks include all 54 concept checks and 30 counting problems with fold-out answers.

| 学习目标 / Question | 先动手 / Try | 再推导 / Explain |
| --- | --- | --- |
| d 轨道的颜色代表什么？ / What does the sign mean? | [3D d orbitals](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/angular) | [节点与相位 / Phase](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/phase) |
| 四面体分裂为何较小？ / Why is the splitting smaller? | [Ligand field](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field) | [推导 4/9 / Angular weights](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/tetra-ratio) |
| 四个 CO 有几条红外峰？ / How many CO bands? | [CO symmetry](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/symmetry) | [双谱推断 / Two spectra](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/isomer-evidence) |
| 红移一定表示键变弱吗？ / Does a red shift imply a weaker bond? | [Isotope shift](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/isotope) | [约化质量 / Reduced mass](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/mass) |
| 新戊基能否消除 β-H？ / Can neopentyl eliminate? | [Newman projection](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/beta) | [几何条件 / Alignment](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/beta) |
| 5.7 kJ/mol 能带来多少选择性？ / How much selectivity? | [Rate competition](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/kinetics) | [竞争路径 / Product ratio](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/selectivity) |

![三维 d 轨道与角重叠模型 / Angular overlap model](./docs/screenshots/angular-v22.png)

**Study tools.** Use English, Chinese or dual mode. Search using a formula such as `Fe(CN)6`, a plain-keyboard term such as `beta-H`, or a Chinese topic. Save lessons, try a question before reading and revisit missed questions. Progress stays in the current browser. Once the service worker finishes installing, the web lab can reopen offline. External readings still need a connection.

**学习工具。** 支持中文、英文和双语。输入普通键盘化学式、英文缩写或中文关键词即可跨专题检索。开启“先答题再看讲解”后可独立作答，错题答对后自动移出复习列表。进度和收藏保存在当前浏览器，清除网站数据会删除记录。首次联网加载并完成离线缓存后可断网学习，外部文献仍需联网。

---

## ⬇️ Download / 下载安装

**v2.3 updates the web curriculum.** Native packages use a separate release process and can contain an earlier curriculum. Check the version on the download page. Native builds use [Tauri 2](https://tauri.app/).

**v2.3 是网页版课程更新。** 桌面与安卓安装包单独发布，可能包含较早的课程，请以下载页版本为准。

| Platform / 平台 | File / 安装包 | Notes / 说明 |
| :--- | :--- | :--- |
| 🌐 **Web / PWA** | [Open the live lab](https://felixjiashengfu.github.io/orbital-lab-organometallic/) | Offline access is available after the first successful cache installation. iPhone/iPad: Safari → Share → *Add to Home Screen*. |
| 🪟 **Windows 10/11** | `Orbital.Lab_x.y.z_x64-setup.exe` / `.msi` | Unsigned: on SmartScreen click *More info → Run anyway*. |
| 🍎 **macOS 11+** (Apple Silicon & Intel) | `Orbital.Lab_x.y.z_universal.dmg` | Unsigned: right-click the app → *Open* the first time (or `xattr -cr "/Applications/Orbital Lab.app"`). |
| 🐧 **Linux** | `.AppImage` · `.deb` · `.rpm` | `chmod +x Orbital.Lab_*.AppImage && ./Orbital.Lab_*.AppImage` |
| 🤖 **Android 7+** | `Orbital-Lab_x.y.z_android-universal.apk` | Allow “Install unknown apps” for your browser/file manager. |

👉 **[Latest release / 最新版本](https://github.com/FelixJiashengFu/orbital-lab-organometallic/releases/latest)**

---

## 📸 Visual Tour / 界面预览

### 01 · 3D Molecular Atlas · 40 complexes / 40 个配合物
Real pentagonal $\eta^5$-Cp rings, hexagonal $\eta^6$-arenes, perpendicular $\eta^2$-alkenes, linear $\text{M–C}\equiv\text{O}$ triple bonds, phosphine cones, carbenes, and true bimetallic metal–metal bonds—paired with point groups, IR/NMR fingerprints, and live d-orbital splitting diagrams.

<img src="./docs/screenshots/3d-atlas-ferrocene.png" alt="Orbital Lab v2 — 3D Molecular Atlas showing Ferrocene with true Cp rings and d-orbital splitting" width="100%" />

### 02 · Reaction & Catalysis Studio · 9 mechanisms and 9 cycles / 9 种机理与 9 条循环
Continuous animated molecular transformations synced to a live Gibbs free-energy profile ($\Delta G^\ddagger$) and dynamic oxidation-state / d-count / CN / VEC telemetry—plus an interactive circular **Catalytic Cycle Lab** with 38 intermediate snapshots across nine pathways.

| Elementary Mechanism Animation + $\Delta G^\ddagger$ Profile | Interactive Catalytic Cycle Explorer |
| :---: | :---: |
| <img src="./docs/screenshots/reaction-studio.png" alt="Animated Oxidative Addition with live Gibbs Free Energy profile" width="100%" /> | <img src="./docs/screenshots/catalytic-cycle.png" alt="Interactive Suzuki-Miyaura Catalytic Cycle Explorer" width="100%" /> |

### 03 · Orbital Interactions, Live FTIR $\nu(\text{CO})$ Simulator & Tolman Map
Explore synergic $\sigma$-donation and $\pi$-backbonding with a real-time **isoelectronic $d^6$ carbonyl IR spectrometer** ($\text{Free CO } 2143\text{ cm}^{-1} \to [\text{Ti(CO)}_6]^{2-}\ 1748\text{ cm}^{-1}$) alongside an interactive **Tolman Electronic Parameter (TEP) vs. Cone Angle ($\theta$)** ligand design plot.

<img src="./docs/screenshots/orbitals-ftir-tolman.png" alt="Live M(d-pi) to CO(2pi*) Backbonding FTIR Simulator and Tolman Ligand Map" width="100%" />

### 04 · Interactive 18-Electron Sandbox & Practice Challenge
Pick any transition metal from the **d-block Periodic Table (Groups 3–12)**, set charge and $\text{M–M}$ bonds, add CBC ligands (`L`, `X`, `LX`, `L₂X`, `L₃`, `X₂`, `X₂L`), and watch **Ionic Method (离子法)** and **Neutral Method (中性法)** converge identically—then test yourself in **Practice Challenge** mode.

<img src="./docs/screenshots/electron-counting-sandbox.png" alt="Interactive d-Block Periodic Table 18-Electron Counting Sandbox" width="100%" />

---

## 🧪 Interactive Modules / 核心实验模块

| # | Module / 模块 | Highlights / 核心功能 |
| :-: | :--- | :--- |
| 01 | [3D atlas / 三维图谱](https://felixjiashengfu.github.io/orbital-lab-organometallic/#explore) | 40 complexes, 20 guided pairs, custom comparison, searchable formulas, point groups, d occupations and counting presets. Switch Cp conformations or CO bridges. |
| 02 | [Reaction studio / 反应机理与循环](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reactions) | 9 transformations including σ-bond metathesis, transmetalation and 1,2-insertion. Follow 9 catalytic cycles with oxidation state, d count and local VEC for each intermediate. |
| 03 | [Orbitals & IR / 轨道与光谱](https://felixjiashengfu.github.io/orbital-lab-organometallic/#orbitals) | Donor and acceptor orbitals, carbonyl frequency trends and a Tolman parameter map. Presets are representative values. Interpolations and geometry changes are illustrations. |
| 04 | [Counting / 电子计数](https://felixjiashengfu.github.io/orbital-lab-organometallic/#counting) | 30 metals, 28 donor entries, charges −4 to +4, M–M bonds, two counting methods and 30 hint-based problems. |
| 05 | [Experiments / 模型实验](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiments) | Real d harmonics, angular overlap, field splitting and spin, CO mode symmetry, isotope shifts, β-H geometry and Eyring competition in six experiments. |
| 06 | [Study guide / 专题课程](https://felixjiashengfu.github.io/orbital-lab-organometallic/#learn) | 54 worked lessons in nine topics, source links, 54 concept checks, bookmarks, retry and review. |
| 07 | [AI Lab / 化学 AI 专题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai) | 9 interactive AI experiments, 27 concepts, 54 paired cases, local training, interval coverage and CSV export. |

![对照顺式和反式羰基配合物 / cis and trans comparisons](./docs/screenshots/compare-co-v22.png)

![钴催化氢甲酰化的六个中间体 / Cobalt hydroformylation](./docs/screenshots/hydroformylation-v22.png)

---

## 📚 3D atlas / 40 个配合物图谱

### 01–20 · Core structures / 基础结构

| # | Complex / 配合物 | Formula | Point Group | Geometry | OS & $d^n$ | VEC | Special Interactive Feature |
| :-: | :--- | :--- | :---: | :--- | :---: | :---: | :--- |
| 01 | **Ferrocene** · 二茂铁 | $\text{Fe}(\eta^5\text{-C}_5\text{H}_5)_2$ | $D_{5d} / D_{5h}$ | Sandwich | $\text{Fe(+II)}\ d^6$ | **18e⁻** | Staggered $D_{5d}$ $\rightleftharpoons$ Eclipsed $D_{5h}$ |
| 02 | **Zeise’s salt** · 蔡斯盐 | $\text{K}[\text{PtCl}_3(\eta^2\text{-C}_2\text{H}_4)]\cdot\text{H}_2\text{O}$ | $C_{2v}$ | Square planar ($\perp$ alkene) | $\text{Pt(+II)}\ d^8$ | **16e⁻** | 3D Dewar–Chatt–Duncanson $d_\pi \to \pi^*$ lobes |
| 03 | **Vaska’s complex** · 瓦斯卡配合物 | $\text{trans-IrCl(CO)(PPh}_3)_2$ | $C_{2v}$ | Square planar | $\text{Ir(+I)}\ d^8$ | **16e⁻** | Tolman cone overlay & IR $\nu(\text{CO})$ benchmark |
| 04 | **Wilkinson’s catalyst** · 威尔金森催化剂 | $\text{RhCl(PPh}_3)_3$ | $C_{2v}$ | Square planar (distorted) | $\text{Rh(+I)}\ d^8$ | **16e⁻** | True planar geometry & hydrogenation cycle |
| 05 | **Dimanganese decacarbonyl** · 十羰基二锰 | $\text{Mn}_2(\text{CO})_{10}$ | $D_{4d}$ | Staggered bioctahedral | $\text{Mn(0)}\ d^7$ | **18e⁻/Mn** | True dinuclear staggered $\text{Mn–Mn}$ bond |
| 06 | **Nickel tetracarbonyl** · 四羰基镍 | $\text{Ni(CO)}_4$ | $T_d$ | Tetrahedral | $\text{Ni(0)}\ d^{10}$ | **18e⁻** | Linear $\text{Ni–C}\equiv\text{O}$ triple bonds |
| 07 | **Bis(benzene)chromium** · 双苯铬 | $\text{Cr}(\eta^6\text{-C}_6\text{H}_6)_2$ | $D_{6h}$ | Arene sandwich | $\text{Cr(0)}\ d^6$ | **18e⁻** | Hexagonal $\eta^6$-benzene rings & $\pi$-clouds |
| 08 | **Cobaltocenium** · 二茂钴阳离子 | $[\text{Co}(\eta^5\text{-C}_5\text{H}_5)_2]^+$ | $D_{5d}$ | Cationic sandwich | $\text{Co(+III)}\ d^6$ | **18e⁻** | Contrasts with 19e⁻ cobaltocene reductant |
| 09 | **Iron pentacarbonyl** · 五羰基铁 | $\text{Fe(CO)}_5$ | $D_{3h}$ | Trigonal bipyramidal | $\text{Fe(0)}\ d^8$ | **18e⁻** | Live **Berry pseudorotation** ($D_{3h} \rightleftharpoons C_{4v}$) |
| 10 | **Titanocene dichloride** · 二氯二茂钛 | $\text{Ti}(\eta^5\text{-C}_5\text{H}_5)_2\text{Cl}_2$ | $C_{2v}$ | Bent metallocene | $\text{Ti(+IV)}\ d^0$ | **16e⁻** | True bent $\sim 131^\circ$ wedge & corrected 16e⁻ count |
| 11 | **Grubbs II catalyst** · 第二代格拉布斯催化剂 | $\text{RuCl}_2(\text{H}_2\text{IMes})(\text{PCy}_3)(=\text{CHPh})$ | $C_s$ | Distorted square pyramidal | $\text{Ru(+II)}\ d^6$ | **16e⁻** | $\text{Ru=CHPh}$ carbene + 5-ring NHC + $\text{PCy}_3$ |
| 12 | **Dicobalt octacarbonyl** · 八羰基二钴 | $\text{Co}_2(\text{CO})_8$ | $C_{2v} \rightleftharpoons D_{3d}$ | Bridged / Unbridged dimer | $\text{Co(0)}\ d^9$ | **18e⁻/Co** | Live **Bridged $C_{2v}$ $\rightleftharpoons$ Unbridged $D_{3d}$** switch |
| 13 | **Chromium hexacarbonyl** · 六羰基铬 | $\text{Cr(CO)}_6$ | $O_h$ | Octahedral | $\text{Cr(0)}\ d^6$ | **18e⁻** | Standard $2000\text{ cm}^{-1}$ IR reference ($t_{2g}^6 e_g^0$) |
| 14 | **Pd(PPh₃)₄** · 四(三苯基膦)钯 | $\text{Pd(PPh}_3)_4$ | $T_d$ | Tetrahedral | $\text{Pd(0)}\ d^{10}$ | **18e⁻** | Cross-coupling precatalyst ($\to 14\text{e}^-\ \text{PdL}_2$) |
| 15 | **Fischer tungsten carbene** · 费歇尔钨卡宾 | $(\text{CO})_5\text{W=C(OMe)Me}$ | $C_{4v}$ | Octahedral | $\text{W(0)}\ d^6$ | **18e⁻** | Electrophilic ($\delta^+$) heteroatom carbene |
| 16 | **Schrock Mo alkylidene** · 施罗克钼亚烷基 | $\text{Mo(=CH}t\text{Bu)(=NAr)(OR)}_2$ | $C_s$ | Pseudo-tetrahedral | $\text{Mo(+VI)}\ d^0$ | **14e⁻** | Nucleophilic ($\delta^-$) carbene + linear $\equiv\text{NAr}$ |
| 17 | **(Benzene)Cr(CO)₃** · 苯三羰基铬 | $\text{Cr}(\eta^6\text{-C}_6\text{H}_6)(\text{CO})_3$ | $C_{3v}$ | Three-legged piano stool | $\text{Cr(0)}\ d^6$ | **18e⁻** | Cr(CO)₃ activates the arene for S<sub>N</sub>Ar 🆕 |
| 18 | **Cymantrene** · 环戊二烯基三羰基锰 | $(\eta^5\text{-C}_5\text{H}_5)\text{Mn(CO)}_3$ | $C_s$ (local $C_{3v}$) | Three-legged piano stool | $\text{Mn(+I)}\ d^6$ | **18e⁻** | Isoelectronic with (C₆H₆)Cr(CO)₃ 🆕 |
| 19 | **Zirconocene dichloride** · 二氯二茂锆 | $\text{Zr}(\eta^5\text{-C}_5\text{H}_5)_2\text{Cl}_2$ | $C_{2v}$ | Bent metallocene | $\text{Zr(+IV)}\ d^0$ | **16e⁻** | MAO → 14e [Cp₂ZrMe]⁺ (Kaminsky) 🆕 |
| 20 | **Monsanto catalyst** · 孟山都催化剂 | $\textit{cis}\text{-}[\text{Rh(CO)}_2\text{I}_2]^-$ | $C_{2v}$ | Square planar | $\text{Rh(+I)}\ d^8$ | **16e⁻** | Links to the Monsanto cycle 🆕 |

---

### 21–40 · Comparison structures / 对照结构

| # | Selection / 选择 | What to compare / 对照问题 |
| --- | --- | --- |
| 21–25 | [Mn(CO)₆]⁺, V(CO)₆, [V(CO)₆]⁻, [Ti(CO)₆]²⁻, [Fe(CO)₆]²⁺ | [What changes at fixed d⁶? / 等电子不等于同峰位](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/nonclassical) |
| 26–28 | [FeCp₂]⁺, CoCp₂, NiCp₂ | [17e, 19e and 20e / 茂金属氧化与磁性](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/redox-pairs) |
| 29–30 | HCo(CO)₄, CH₃Mn(CO)₅ | [Hydride vs methyl migration / 从氢迁移到甲基迁移](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/migration) |
| 31–34 | cis/trans-Mo(CO)₄(PMe₃)₂, fac/mer-Mo(CO)₃(PMe₃)₃ | [Symmetry, IR and NMR / 位点等价与振动简并](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/symmetry) |
| 35–37 | [Fe(H₂O)₆]²⁺, [Fe(CN)₆]⁴⁻, [Fe(CN)₆]³⁻ | [Field strength and redox / 场强和氧化态](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/spin) |
| 38–40 | [NiCl₄]²⁻, [Ni(CN)₄]²⁻, [Cu(H₂O)₆]²⁺ | [d⁸ geometries and d⁹ distortion / 构型与畸变](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/jt) |

See [web v2.2 notes](./docs/release-notes/v2.2.0.md) for model assumptions, offline behaviour and the source index.

## 🆕 What's New in v2.1 / v2.1 更新

### 📦 Multi-platform apps / 多平台应用
- **Desktop apps** for **Windows** (`.exe` / `.msi`), **macOS** (universal `.dmg`, Apple Silicon + Intel) and **Linux** (`.AppImage` / `.deb` / `.rpm`), plus an **Android APK** — all built by [`.github/workflows/release.yml`](.github/workflows/release.yml) with Tauri 2 and attached to GitHub Releases on every `v*` tag.
- **Installable PWA** with an offline service worker for the GitHub Pages site (works on iOS via *Add to Home Screen*).
- External links open in the system browser from inside the native apps.

### 🧪 Science & content / 化学内容
- **4 new complexes** (now 20): (C₆H₆)Cr(CO)₃, cymantrene CpMn(CO)₃, Cp₂ZrCl₂ and the Monsanto anion *cis*-[Rh(CO)₂I₂]⁻.
- **New catalytic cycle**: Mizoroki–Heck (Pd(0)/Pd(II), syn-insertion → syn-β-H elimination → base).
- **Oxidative addition animation redrawn with correct stereochemistry**: the two PPh₃ stay *trans*, H₂ adds *cis*, and each H ends up *trans* to Cl or CO (the old sketch implied *cis* phosphines).
- Ruthenacyclobutane now labelled **Ru(+IV) d⁴ (formal)** instead of the ambiguous “Ru(+IV/II)”; Cp₂TiCl₂ frontier orbitals relabelled to match its 1a₁ LUMO description.
- Quiz grows from 6 → **14 questions** (17e V(CO)₆ and ferrocenium, [Ti(CO)₆]²⁻, Kaminsky [Cp₂ZrMe]⁺ …) with **shuffle & restart**.

### 🐞 Bug fixes / 缺陷修复
- **Sandbox hid 4 ligands** (`LIGAND_LIBRARY.slice(0, 12)`): Schrock alkylidene/imido, linear NO and μ-CO were counted but invisible, so the Schrock and Co₂(CO)₈ presets could not be edited. All 16 ligands are shown now.
- **17-electron complexes were labelled “electron-rich (>18e)”** — they now get their own *17e radical* state; impossible inputs (negative or >10 d-electrons) raise a clear warning.
- Charge selector extended to −3…+3 (e.g. [Ti(CO)₆]²⁻); every atlas complex can be loaded from a dropdown.
- Category filter could leave the 3D viewer showing a complex that was hidden from the list.
- 3D camera auto-frames each molecule so labels like `=CHPh` and `CO (ax)` are no longer clipped.
- Point groups render with proper subscripts (D<sub>5d</sub>, T<sub>d</sub>, C<sub>s</sub> …) instead of `T_d` / `C_s`.
- Sticky navigation no longer covers section headings when jumping via the menu; language choice is remembered and `<html lang>` follows it.
- Builds no longer need network access to Google Fonts (Geist is vendored under the SIL OFL) — fixes offline CI and native builds.
- Animation loop no longer calls `setState` inside a state updater.
- **66 new data-integrity tests** run the real TypeScript dataset through the counting engine (OS, dⁿ, VEC, d-diagram sums, cycle VEC deltas).

---

## 🛠️ What's New in v2.0 / 史诗级大更新日志

### Critical Bugs Fixed / 关键缺陷修复
1. **Scientific Accuracy Fixes**:
   - Fixed **`Cp₂TiCl₂`** valence electron count from the erroneous `12e⁻` to the textbook **`16e⁻`** ($\text{Ti(+IV)}\ d^0 + 2\times \text{Cp}^-\ (12\text{e}) + 2\times \text{Cl}^-\ (4\text{e}) = 16\text{e}^-$) and replaced its linear geometry with a true **bent metallocene** ($C_{2v}$).
   - Fixed **Wilkinson’s catalyst (`RhCl(PPh₃)₃`)** from accidental tetrahedral coordinates to true **square-planar** $d^8$ geometry.
   - Fixed **backwards electron-flow arrows** in Section 03 (`M(dπ) ← π*(C=C)` and `M(dπ) ← π*(CO)` were rotated 180° by `.orbital-sketch.reverse`) so all arrows point accurately **Donor $\to$ Acceptor**.
2. **3D Rendering & Asset Fixes**:
   - Eliminated missing Unicode glyph tofu boxes (`C☒H☒`, `PPh☒`, `η☒-C☒H☒`, `Co(CO)☒`) by replacing external troika `<Text>` fonts with crisp, offline-safe HTML-projected 3D pins (`η⁵-C₅H₅`, `η²-C₂H₄`, `PPh₃`, `μ₂-CO`).
   - Removed external HDRI CDN dependency (`<Environment preset="city" />`) in favor of a 100% local procedural `<Environment>` studio lighting rig using `<Lightformer>`s.
   - Fixed over-zoomed/clipped 3D framing, blank right-panel gap on scroll, and replaced simplified grey spheres with genuine multi-atom chemical structures across all 16 complexes.
3. **Interactive UX & Contrast Fixes**:
   - Fixed unreadable white text on bright lime (`#d8fa7c`) for the Reaction Studio **Play transformation** button (`color: #10231e`, $>13:1$ WCAG AAA contrast).
   - Fixed the stalled Reaction Studio Play button (added smooth continuous `requestAnimationFrame` animation + manual coordinate scrubber) and removed hardcoded `M (d⁸ · 16e)` equations across all 6 mechanisms.
   - Fixed Card 02 formula box height misalignment in Section 04 and wired the language switcher (`EN / 中文 / EN`) to translate the entire application instead of only 4 headings.
4. **Deployment, SEO & Metadata Fixes**:
   - Fixed `metadataBase` in `app/layout.tsx` from stale `uugyfgyb.github.io` to `https://felixjiashengfu.github.io/orbital-lab-organometallic/`.
   - Fixed `404` on `/favicon.svg` under GitHub Pages `basePath`, added a bespoke Orbital Lab SVG icon, added `public/.nojekyll`, and removed duplicate `<meta charset>` / `<meta viewport>` tags.
   - Replaced the leftover `vinext-starter` README and `package.json` metadata with dedicated Orbital Lab documentation and automated chemistry invariant tests.

---

## 🏗️ Project Structure / 项目架构

```text
orbital-lab-organometallic/
├── app/
│   ├── layout.tsx                      # BasePath-safe favicon, OpenGraph/Twitter metadata, Geist fonts
│   ├── globals.css                     # Editorial-scientific design system & responsive layouts
│   ├── page.tsx                        # Bilingual navigation and 40-complex atlas
│   ├── lib/
│   │   ├── ai/                         # Local numerical models, train/test splits and case search
│   │   ├── i18n.ts                     # EN / 中文 / Dual-language localization helpers
│   │   └── chemistry.ts                # Ionic & Neutral electron-counting engine + d-block table + CBC ligands
│   ├── data/
│   │   ├── complexes.ts                # Core atlas and typed molecular structures
│   │   ├── comparisonComplexes.ts      # 20 additional reference structures
│   │   ├── ai/                         # Topics, cases, concepts, readings and tmQM teaching sample
│   │   ├── lessons.ts                  # 54 bilingual lessons and concept checks
│   │   ├── sources.ts                  # Linked course references
│   │   ├── experiments.ts              # Symmetry and geometry examples
│   │   ├── pairs.ts                    # 20 guided comparisons
│   │   ├── countingQuiz.ts             # 30 electron-counting questions
│   │   ├── reactions.ts                # 9 mechanisms and illustrative free-energy profiles
│   │   ├── cycles.ts                   # 9 catalytic cycles including additionalCycles.ts
│   │   └── orbitals.ts                 # Isoelectronic d⁶ carbonyl IR series + Tolman TEP/θ dataset
│   └── components/
│       ├── MoleculeViewer3D.tsx        # Three.js / R3F true organometallic 3D engine (zero external CDN deps)
│       ├── ReactionStudio.tsx          # Continuous animated mechanism SVGs + Catalytic Cycle Explorer
│       ├── OrbitalLabSection.tsx       # Synergic bonding cards + Live FTIR simulator + Tolman Map
│       ├── ai/                         # Nine browser experiments and AI casebook
│       ├── StudyGuide.tsx             # Course index, practice and local storage
│       ├── ExperimentBench.tsx        # Six interactive models
│       └── ElectronCountingLab.tsx     # Interactive d-block 18e⁻ sandbox + Practice Challenge quiz
├── docs/screenshots/                   # Screenshots of the interactive modules
├── public/
│   ├── favicon.svg                     # Bespoke Orbital Lab atomic mark
│   ├── og-v23.png                      # Web preview (1440×746)
│   └── .nojekyll                       # Clean GitHub Pages static asset serving
├── src-tauri/                          # Tauri 2 native shell (Windows / macOS / Linux / Android)
├── scripts/build-static.mjs            # Cross-platform static export for the native shells
├── scripts/prepare-tmqm.py             # Reproducible extraction from tmQM 2024
├── scripts/verify-ai.py                # Optional NumPy cross-check
├── tests/
│   ├── ai-*.test.mjs                   # Case alignment, model behavior and numerical reference values
│   ├── chemistry.test.mjs              # Organometallic electron-counting & geometry invariant tests
│   ├── data-integrity.test.mjs         # Atlas and counting invariants
│   ├── curriculum.test.mjs             # Workbook links, counting answers and cycles
│   ├── models.test.mjs                 # Field, angular overlap, spectra and rate models
│   ├── conformations.test.mjs          # Ring alignment, Berry exchange and Co₂(CO)₈
│   └── rendered-html.test.mjs          # Regression guards for metadata, 3D offline safety, and UI contrast
├── .github/workflows/pages.yml         # Checks + GitHub Pages deploy
├── .github/workflows/release.yml       # Multi-platform app builds → GitHub Releases
├── next.config.ts                      # Dual static-export (GITHUB_PAGES=true) & Next.js configuration
└── vite.config.ts                      # Cloudflare / vinext local & worker build configuration
```

---

## ⚡ Quick Start / 本地运行与部署

### Prerequisites / 环境要求
- **Node.js** `>= 22.13.0`
- **npm** `>= 10`

### Local Development / 本地开发

```bash
# 1. Clone the repository
git clone https://github.com/FelixJiashengFu/orbital-lab-organometallic.git
cd orbital-lab-organometallic

# 2. Install dependencies
npm ci

# 3. Start local dev server (Next.js App Router)
npm run dev:next
# Or run via vinext / Cloudflare local dev
npm run dev
```

### Build, Lint & Verification / 构建与自动化测试

```bash
# TypeScript static typecheck
npm run typecheck

# ESLint check
npm run lint

# Static export build for GitHub Pages (outputs to ./out)
npm run pages:build

# Full vinext build + chemistry & regression test suite
npm test

# Rebuild the four chemistry and AI workbooks after changing course data
npm run docs:study

# Run chemistry, model and regression tests and check workbook freshness
npm run test:unit
```

### Desktop & Android apps / 桌面与安卓应用

```bash
# Static export used by the native shells (no basePath) → ./out
npm run build:static

# Desktop (needs Rust + platform prerequisites: https://tauri.app/start/prerequisites/)
npm run desktop:dev      # live-reload window
npm run desktop:build    # installers in src-tauri/target/release/bundle/

# Android (needs Android SDK + NDK, JDK 17)
npx tauri android init
npm run android:build
```

Release: bump `version` in `package.json`, then `git tag vX.Y.Z && git push origin vX.Y.Z` — CI builds Windows, macOS, Linux and Android and publishes the release. To sign Android builds with a permanent key, add the repository secrets `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD` and `ANDROID_KEY_ALIAS`.

### Deployment / 部署说明
- **GitHub Pages (Primary)**: Pushing to `main` automatically runs [`.github/workflows/pages.yml`](.github/workflows/pages.yml), executing `npm run pages:build` (`GITHUB_PAGES=true next build`) with `basePath: "/orbital-lab-organometallic"` and deploying `out/` directly to `https://felixjiashengfu.github.io/orbital-lab-organometallic/`.
- **Cloudflare Workers (`vinext`)**: Run `npm run build` to compile the Vite/RSC/SSR/Client worker bundle.

---

## 📖 Chemistry References / 化学参考资料

- Robert H. Crabtree, *The Organometallic Chemistry of the Transition Metals* (7th ed., Wiley).
- John F. Hartwig, *Organotransition Metal Chemistry: From Bonding to Catalysis* (University Science Books).
- Gary L. Miessler, Paul J. Fischer & Donald A. Tarr, *Inorganic Chemistry* (5th ed., Pearson).
- Chadwick A. Tolman, *Steric Effects of Phosphorus Ligands in Organometallic Chemistry and Homogeneous Catalysis*, **Chem. Rev.** 1977, *77* (3), 313–348.
- M. L. H. Green, *A New Approach to the Formal Classification of Covalent Compounds of the Elements* (CBC Method), **J. Organomet. Chem.** 1995, *500*, 127–148.

---

<div align="center">
<sub>Built for curious organometallic chemists · 为好奇的有机金属化学学习者而作</sub>
</div>
