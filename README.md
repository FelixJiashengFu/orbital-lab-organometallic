<div align="center">

<img src="./public/og-v2.png" alt="Orbital Lab — Interactive Organometallic Chemistry" width="100%" />

# ⚛️ Orbital Lab — Interactive Organometallic Chemistry

**See the bonds. Understand the change.**  
**交互式有机金属化学教学实验室 — 看见化学键，读懂催化演变。**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-10231e?style=for-the-badge&logo=githubpages&logoColor=d8fa7c)](https://felixjiashengfu.github.io/orbital-lab-organometallic/)
[![Release](https://img.shields.io/badge/Version-2.0.0-d8fa7c?style=for-the-badge&labelColor=10231e)](https://github.com/FelixJiashengFu/orbital-lab-organometallic)
[![Next.js](https://img.shields.io/badge/Next.js-16-10231e?style=for-the-badge&logo=nextdotjs&logoColor=ffffff)](https://nextjs.org/)
[![Three.js](https://img.shields.io/badge/Three.js%20%2B%20R3F-True%203D-173129?style=for-the-badge&logo=threedotjs&logoColor=d8fa7c)](https://docs.pmnd.rs/react-three-fiber/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-173129?style=for-the-badge&logo=typescript&logoColor=9fe0d0)](https://www.typescriptlang.org/)

[🚀 Launch Live Lab](https://felixjiashengfu.github.io/orbital-lab-organometallic/) · [🧪 Interactive Modules](#-interactive-modules--核心实验模块) · [📚 16-Complex Atlas](#-16-landmark-complexes--16-个里程碑配合物图谱) · [🛠️ v2.0 Changelog](#-whats-new-in-v20--史诗级大更新日志) · [⚡ Quick Start](#-quick-start--本地运行与部署)

</div>

---

## ✨ Overview / 项目简介

**Orbital Lab** is an open-source, bilingual (**English / 中文 / Dual-Language**) interactive web laboratory for learning and teaching **organometallic and coordination chemistry**. Built with Next.js 16, React 19, and React Three Fiber, it turns abstract d-orbital bonding, stereoelectronic rules, spectroscopic trends, and 18-electron bookkeeping into tactile, real-time 3D and SVG experiments—with **zero external HDRI/font CDN dependencies** so it runs fast and reliably anywhere on GitHub Pages.

**Orbital Lab** 是一款开源、全站支持 **EN / 中文 / 中英双语** 一键切换的交互式有机金属化学实验室。它将教科书里抽象的 3D 空间构型、金属–配体反馈成键、红外光谱偏移、基元反应机理、工业催化循环与 18 电子计数规则，转化为可直接拖拽、滑块模拟与双轨验算的可视化交互实验。

---

## 📸 Visual Tour / 界面预览

### 01 · True 3D Molecular Atlas (`16 Landmark Complexes`)
Real pentagonal $\eta^5$-Cp rings, hexagonal $\eta^6$-arenes, perpendicular $\eta^2$-alkenes, linear $\text{M–C}\equiv\text{O}$ triple bonds, phosphine cones, carbenes, and true bimetallic metal–metal bonds—paired with point groups, IR/NMR fingerprints, and live d-orbital splitting diagrams.

<img src="./docs/screenshots/3d-atlas-ferrocene.png" alt="Orbital Lab v2 — 3D Molecular Atlas showing Ferrocene with true Cp rings and d-orbital splitting" width="100%" />

### 02 · Reaction & Catalysis Studio (`6 Mechanisms + 4 Catalytic Cycles`)
Continuous animated molecular transformations synced to a live Gibbs free-energy profile ($\Delta G^\ddagger$) and dynamic oxidation-state / d-count / CN / VEC telemetry—plus an interactive circular **Catalytic Cycle Lab** (Wilkinson, Suzuki–Miyaura, Monsanto, Chauvin).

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
| **01** | **3D Molecular Atlas**<br/>3D 分子构型图谱 | • 16 classic complexes with category filter (`Metallocenes`, `Carbonyls`, `Catalysts`, `π & Carbenes`) & live search<br/>• True chemical 3D rendering: $\eta^5$-Cp / $\eta^6$-benzene rings with $\pi$-torus, perpendicular $\eta^2$-$\text{C}_2\text{H}_4$, linear $\text{C}\equiv\text{O}$, bridging $\mu_2$-CO, $\text{PPh}_3$ / $\text{PCy}_3$ Tolman cones, NHC, Fischer/Schrock carbenes, and dimeric $\text{M–M}$ bonds<br/>• Special live physics: **Berry pseudorotation** in $\text{Fe(CO)}_5$, **Bridged $C_{2v}$ $\rightleftharpoons$ Unbridged $D_{3d}$** isomer toggle in $\text{Co}_2(\text{CO})_8$, **Staggered $D_{5d}$ $\rightleftharpoons$ Eclipsed $D_{5h}$** toggle in Ferrocene<br/>• Controls: Auto-rotate, Labels on/off, $\pi$-Cloud / Steric Cone overlay, Ball-and-Stick $\rightleftharpoons$ CPK Space-Filling, Zoom $+$/$-$, Reset view |
| **02** | **Reaction & Catalysis Studio**<br/>反应机理与催化循环 | • **6 Elementary Steps**: Ligand substitution, Oxidative addition, Reductive elimination, Migratory insertion, $\beta$-Hydride elimination, and Hapticity ring slippage ($\eta^5 \rightleftharpoons \eta^3$)<br/>• Smooth `requestAnimationFrame` playback + manual coordinate scrubber ($0\% \to 100\%$) + live $\Delta G^\ddagger$ curve + real-time $\text{OS}$ / $d$-count / $\text{CN}$ / $\text{VEC}$ telemetry<br/>• **4 Catalytic Cycles**: Wilkinson Hydrogenation, Suzuki–Miyaura Cross-Coupling, Monsanto Acetic Acid, and Chauvin Olefin Metathesis |
| **03** | **Orbitals & IR Spectroscopy**<br/>轨道相互作用与光谱 | • Corrected donor $\to$ acceptor orbital cards ($\pi(\text{C=C}) \to \text{M}(d_\sigma)$, $\text{M}(d_\pi) \to \pi^*(\text{C=C})$, $\text{M}(d_\pi) \to 2\pi^*(\text{CO})$, $\text{PR}_3(\sigma) \to \text{M}$)<br/>• **Live Backbonding & FTIR Simulator**: scrub metal electron richness across $\text{Free CO} \to [\text{Mn(CO)}_6]^+ \to \text{Cr(CO)}_6 \to [\text{V(CO)}_6]^- \to [\text{Ti(CO)}_6]^{2-}$ and watch orbital overlap, $\text{C–O}$ bond order, bond length, and FTIR transmittance peak respond live<br/>• **Tolman Map**: interactive TEP ($\text{cm}^{-1}$) vs. steric cone angle ($\theta^\circ$) scatter plot for $\text{PF}_3$, $\text{P(OPh)}_3$, $\text{PMe}_3$, $\text{PPh}_3$, $\text{PCy}_3$, $\text{P}(t\text{-Bu})_3$, and $\text{IMes (NHC)}$ |
| **04** | **18e⁻ Counting Lab & Quiz**<br/>18 电子计数沙盒与测验 | • Interactive 30-element **d-Block Periodic Table** (3d, 4d, 5d; Groups 3–12)<br/>• Live side-by-side **Ionic vs. Neutral** step-by-step arithmetic convergence proof<br/>• One-click **"Verify in 18e⁻ Electron Counter"** handoff directly from any complex in Section 01<br/>• Built-in **Practice Challenge Quiz** with scoring, hints, and dual-method explanations + CBC (`L`, `X`, `LX`, `L₂X`, `L₃`, `X₂`, `X₂L`) reference table |
| **🌐** | **Full Bilingual Engine**<br/>全站无缝双语切换 | • Instant 3-way cycling (`EN / 中文` Dual Mode $\to$ `中文` $\to$ `EN`) across navigation, hero, 3D dossiers, mechanisms, catalytic cycles, simulators, sandbox, quiz, and footer |

---

## 📚 16 Landmark Complexes / 16 个里程碑配合物图谱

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
│   ├── page.tsx                        # Main bilingual Orbital Lab experience & 16-complex Atlas
│   ├── lib/
│   │   ├── i18n.ts                     # EN / 中文 / Dual-language localization helpers
│   │   └── chemistry.ts                # Ionic & Neutral electron-counting engine + d-block table + CBC ligands
│   ├── data/
│   │   ├── complexes.ts                # 16 landmark complexes (3D specs, IR/NMR data, d-orbital splitting)
│   │   ├── reactions.ts                # 6 elementary organometallic reactions + ΔG‡ energy profiles
│   │   ├── cycles.ts                   # 4 Nobel/industrial catalytic cycles
│   │   └── orbitals.ts                 # Isoelectronic d⁶ carbonyl IR series + Tolman TEP/θ dataset
│   └── components/
│       ├── MoleculeViewer3D.tsx        # Three.js / R3F true organometallic 3D engine (zero external CDN deps)
│       ├── ReactionStudio.tsx          # Continuous animated mechanism SVGs + Catalytic Cycle Explorer
│       ├── OrbitalLabSection.tsx       # Synergic bonding cards + Live FTIR simulator + Tolman Map
│       └── ElectronCountingLab.tsx     # Interactive d-block 18e⁻ sandbox + Practice Challenge quiz
├── docs/screenshots/                   # Verified v2.0 screenshots used in documentation
├── public/
│   ├── favicon.svg                     # Bespoke Orbital Lab atomic mark
│   ├── og-v2.png                       # Social preview card (1200×630)
│   └── .nojekyll                       # Clean GitHub Pages static asset serving
├── tests/
│   ├── chemistry.test.mjs              # Organometallic electron-counting & geometry invariant tests
│   └── rendered-html.test.mjs          # Regression guards for metadata, 3D offline safety, and UI contrast
├── .github/workflows/pages.yml         # Automated GitHub Pages CI/CD build & deploy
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

# Run chemistry & regression unit tests only
npm run test:unit
```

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
