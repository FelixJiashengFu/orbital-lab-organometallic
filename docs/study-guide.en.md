# Orbital Lab · Organometallic chemistry workbook

[中文版](./study-guide.zh.md) · [Interactive lab](https://felixjiashengfu.github.io/orbital-lab-organometallic/#learn) · [AI companion workbook](./ai-guide.en.md)

Each worked problem ends with a question. Decide on an answer before opening the explanation. Links under each lesson open the relevant structures, experiments and mechanisms.

Counts are formal and usually local to one metal. Diagrams describe idealised geometries. Spectral values depend on conditions. Model energies and peak shapes are illustrative.

## Contents

- [01 · Formal counting](#topic-count)
- [02 · Fields & spin](#topic-field)
- [03 · Metal–ligand bonds](#topic-bond)
- [04 · Spectral evidence](#topic-spectra)
- [05 · Elementary steps](#topic-steps)
- [06 · Catalytic cycles](#topic-cycles)
- [07 · Kinetics](#topic-rates)
- [08 · Case studies](#topic-cases)
- [09 · Orbital symmetry](#topic-symmetry)
- [10 · Electron counting practice](#practice)

## Open an experiment

[3D d orbitals](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/angular) · [Ligand field](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field) · [CO symmetry](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/symmetry) · [Isotope shift](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/isotope) · [β-H geometry](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/beta) · [Rate & selectivity](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/kinetics)

<a id="topic-count"></a>

## 01 · Formal counting

### 01 · Where does the charge go?

`OS(M) = Q − Σqᵢ     ·     dⁿ = group − OS`

Put a boundary around the coordination entity. Assign formal ligand charges inside that boundary, then solve for the metal. A counterion balances the whole salt.

In K[PtCl₃(C₂H₄)]·H₂O the anion has charge −1. With three Cl⁻ and neutral ethylene, Pt is +2. Group 10 gives d⁸, and four 2e donors give 16e.

> **Watch for**  Neither K⁺ nor the water of crystallisation donates to Pt here.

**What is the metal d count in [Rh(CO)₂I₂]⁻?**

- **A**   d¹⁰
- **B**   d⁸
- **C**   d⁶

<details>
<summary>Answer and reasoning</summary>

**B**  Rh + 2(−1) = −1 gives Rh(I). Group 9 minus 1 gives eight d electrons. CO contributes no formal charge.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/charge) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/charge) · [Zeise’s salt](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/zeise) · [Counting sandbox](https://felixjiashengfu.github.io/orbital-lab-organometallic/#counting)

Further reading  [IUPAC · Oxidation state](https://goldbook.iupac.org/terms/view/O04365) · [LibreTexts · Electron counting](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/10%3A_Organometallic_Chemistry/10.01%3A_Organometallic_Complexes/10.1.04%3A_Electron_Counting_and_the_18_Electron_Rule)

### 02 · Why do the two methods agree?

`VEC = g − Q + Σe(covalent) = dⁿ + Σe(ionic)`

For a mononuclear complex, an ordinary X ligand receives one electron from the metal in the ionic picture. Its assigned donation rises by one as the metal’s d count falls by one.

For Vaska’s complex the ionic sum is 8 + 2(Cl) + 2(CO) + 4(P) = 16. The neutral sum is 9 + 1 + 2 + 4 = 16.

> **Watch for**  Subtract Q directly only when starting from the neutral group number. It is already included in OS for the ionic sum.

**How many electrons does a negative charge add in the neutral count of [V(CO)₆]⁻?**

- **A**   0e
- **B**   −1e
- **C**   +1e

<details>
<summary>Answer and reasoning</summary>

**C**  5 + 12 − (−1) = 18. Equivalently, V(−I) is d⁶ and the ligands supply 12 electrons.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/methods) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/methods) · [Vaska’s complex](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/vaska) · [Vanadium hexacarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/vco6) · [Hexacarbonylvanadate(−I)](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/vco6-minus) · [Counting sandbox](https://felixjiashengfu.github.io/orbital-lab-organometallic/#counting)

Further reading  [LibreTexts · Electron counting](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/10%3A_Organometallic_Chemistry/10.01%3A_Organometallic_Complexes/10.1.04%3A_Electron_Counting_and_the_18_Electron_Rule) · [IUPAC · Oxidation state](https://goldbook.iupac.org/terms/view/O04365)

### 03 · Read η, κ and μ separately

`η⁵-Cp  ·  κ²-N,N′-en  ·  μ₂-CO`

η counts contiguous ligand atoms engaged in binding. κ identifies donor atoms, and μ describes a bridge across centres. Ask which feature each superscript or subscript describes.

One η⁵-Cp binds through five neighbouring carbons but donates 6e as Cp⁻. One κ²-en donates two lone pairs. A μ₂-CO spans two metals.

> **Watch for**  A symbol specifying connectivity is not by itself an electron count. Check charge and binding mode as well.

**How many N donors bind in [Cr(en)₃]³⁺ if all en ligands are bidentate?**

- **A**   3
- **B**   6
- **C**   9

<details>
<summary>Answer and reasoning</summary>

**B**  Three molecules each use two N atoms. The six donors supply 12e and Cr(III) adds 3e.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/notation) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/notation) · [Ferrocene](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ferrocene) · [Dicobalt octacarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/co2co8) · [Counting sandbox](https://felixjiashengfu.github.io/orbital-lab-organometallic/#counting)

Further reading  [IUPAC · Hapticity](https://goldbook.iupac.org/terms/view/08174) · [IUPAC · Denticity](https://goldbook.iupac.org/terms/view/D01594) · [LibreTexts · Ligand nomenclature](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/13%3A_Organometallic_Chemistry/13.02%3A_Nomenclature_Ligands_and_Classification) · [LibreTexts · Isolobality and clusters](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/10%3A_Organometallic_Chemistry/10.03%3A_The_Isolobal_Analogy)

### 04 · From a binding mode to L and X

`LₐXᵦ  →  2a + b (neutral)  ·  2a + 2b (ionic)`

For common neutral L and anionic X components, assign one formal negative charge per X in the ionic limit. A single ligand can contain several such components.

An η³-allyl is LX, giving 3e neutral or 4e ionic. η⁵-Cp is L₂X, giving 5e or 6e. Both carry one formal negative charge in the ionic picture.

> **Watch for**  A neutral η⁶-arene is L₃. The six carbons do not imply six X groups.

**How does η³-allyl → η¹-allyl affect metal VEC if nothing else binds?**

- **A**   +2e
- **B**   −2e
- **C**   0e

<details>
<summary>Answer and reasoning</summary>

**B**  LX becomes X. A 2e component is lost, with no change in the formal ligand charge.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/cbc) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/cbc) · [Bis(benzene)chromium](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/cr-benzene) · [(Benzene)chromium tricarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/cr-arene-co3) · [Cymantrene](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/cymantrene) · [Hapticity change](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/hapticity)

Further reading  [LibreTexts · Electron counting](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/10%3A_Organometallic_Chemistry/10.01%3A_Organometallic_Complexes/10.1.04%3A_Electron_Counting_and_the_18_Electron_Rule) · [LibreTexts · Metallocenes](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Map%3A_Inorganic_Chemistry_%28Housecroft%29/24%3A_Organometallic_chemistry-_d-block_elements/24.13%3A_Complexes_Containing_%28eta5%29-cyclopentadienyl_Ligands/24.13A%3A_Ferrocene_and_other_Metallocenes) · [IUPAC · Hapticity](https://goldbook.iupac.org/terms/view/08174)

### 05 · When is 16e a sensible endpoint?

`d⁸ + 4 × 2e = 16e`

A square-planar d⁸ centre can fill four lower d-derived orbitals while leaving the strongly in-plane antibonding orbital empty. This pattern occurs for many Pd(II) and Pt(II) complexes.

Compare [NiCl₄]²⁻ and [Ni(CN)₄]²⁻. Both are d⁸, 16e. One is tetrahedral and paramagnetic, the other square planar and diamagnetic.

> **Watch for**  A valence count cannot by itself specify shape, stability or catalytic activity.

**Which orbital points straight at the four donors in an xy square?**

- **A**   dx²−y²
- **B**   dxz
- **C**   dxy

<details>
<summary>Answer and reasoning</summary>

**A**  The dx²−y² lobes point along x and y. The dxy lobes lie between those axes.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/limits) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/limits) · [Tetrachloridonickelate(II)](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ni-cl4) · [Tetracyanidonickelate(II)](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ni-cn4) · [Ligand field](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field)

Further reading  [OpenStax · Spectroscopy and magnetism](https://openstax.org/books/chemistry-atoms-first-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds) · [LibreTexts · Electron counting](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/10%3A_Organometallic_Chemistry/10.01%3A_Organometallic_Complexes/10.1.04%3A_Electron_Counting_and_the_18_Electron_Rule)

### 06 · Count one metal at a time

`Co₂(CO)₈  →  9 + 3×2 + 2×1 + 1 = 18e / Co`

A two-centre M–M single bond contributes one electron to each local count. In the symmetric bridge approximation each μ₂-CO contributes one electron to each of its two metals.

Switch Co₂(CO)₈ to the all-terminal isomer. Each Co now has four terminal CO and one Co–Co bond. The sum becomes 9 + 8 + 1, still 18.

> **Watch for**  Summing the local counts counts the shared metal–metal pair twice. The cluster total is 2×9 + 8×2 = 34e.

**After homolytic Mn–Mn cleavage, what is the count of each neutral Mn(CO)₅ fragment?**

- **A**   18e
- **B**   16e
- **C**   17e

<details>
<summary>Answer and reasoning</summary>

**C**  Group 7 plus five terminal CO gives 17e. Each centre loses one contribution to its earlier local count.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/bridges) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/bridges) · [Dicobalt octacarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/co2co8) · [Dimanganese decacarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/mn2co10)

Further reading  [LibreTexts · Isolobality and clusters](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/10%3A_Organometallic_Chemistry/10.03%3A_The_Isolobal_Analogy) · [LibreTexts · Electron counting](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/10%3A_Organometallic_Chemistry/10.01%3A_Organometallic_Complexes/10.1.04%3A_Electron_Counting_and_the_18_Electron_Rule)

<a id="topic-field"></a>

## 02 · Fields & spin

### 07 · Why do three d orbitals sit lower?

`t₂g (dxy, dxz, dyz)  <  eɡ (dz², dx²−y²)`

Put six σ donors on the Cartesian axes. Two d orbitals point towards the approaching donors and interact strongly. The other three point between the axes.

In a σ-only octahedral MO picture the upper metal-rich eɡ set is antibonding. The t₂g set lacks a matching ligand σ combination and stays nonbonding in this limit.

> **Watch for**  Introducing π donors or acceptors changes t₂g. A crystal field diagram alone omits this covalent contribution.

**Which configuration is expected for octahedral Cr(III), d³?**

- **A**   t₂g³ eɡ⁰
- **B**   t₂g¹ eɡ²
- **C**   t₂g² eɡ¹

<details>
<summary>Answer and reasoning</summary>

**A**  All three lower orbitals can be singly occupied. No pairing or promotion is needed.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/octahedral) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/octahedral) · [3D d orbitals](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/angular) · [Ligand field](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field) · [Chromium hexacarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/crco6)

Further reading  [OpenStax · Spectroscopy and magnetism](https://openstax.org/books/chemistry-atoms-first-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds) · [LibreTexts · Ligand field theory](https://chem.libretexts.org/Workbench/Elena%27s_Book/Inorganic_Chemistry/2%3A_Ligand_Field_Theory/2.01%3A_Ligand_Field_Theory_Fundamentals) · [LibreTexts · Coordination bonding](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/07%3A_Coordination_Chemistry_II_-_Bonding/7.01%3A_Theories_of_Electronic_Structure)

### 08 · Same d⁶, different magnets

`t₂g⁴ eɡ² ⇄ t₂g⁶ eɡ⁰     ·     Δₒ vs P`

Compare the octahedral splitting Δₒ with the pairing cost P. When splitting is small, occupying upper orbitals can cost less than forcing extra pairs into the lower set.

In high-spin Fe(II), six electrons make one pair and four singles. In the strong-field cyanido ion the lower set holds three pairs. Both local counts are 18e.

> **Watch for**  The simple octahedral high/low choice affects d⁴ through d⁷. Near a crossover the actual free energy also depends on temperature and the environment.

**How many electrons remain unpaired in low-spin octahedral d⁷?**

- **A**   0
- **B**   1
- **C**   3

<details>
<summary>Answer and reasoning</summary>

**B**  Six electrons fill t₂g. The seventh enters eɡ alone, so S = ½.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/spin) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/spin) · [Hexaaquairon(II)](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/fe-aqua) · [Hexacyanidoferrate(II)](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ferrocyanide) · [Ligand field](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field)

Further reading  [OpenStax · Spectroscopy and magnetism](https://openstax.org/books/chemistry-atoms-first-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds) · [LibreTexts · Crystal field stabilisation](https://chem.libretexts.org/Courses/Calvin_University/Chem_230%3A_Essential_Inorganic_Chemistry/05%3A_Coordination_Chemistry_Introduction/5.05%3A_Crystal_Field_Stabilization_Energy)

### 09 · What does the CFSE actually measure?

`E_CF = (−0.4nₜ + 0.6nₑ) Δₒ`

Choose the weighted centre of the five d energies as zero. Three shifts of −0.4Δₒ and two of +0.6Δₒ sum to zero. Report the signed crystal field term before adding any pairing penalty.

For d⁶, high spin gives −0.4Δₒ and low spin gives −2.4Δₒ. Low spin gains 2Δₒ but pays for two additional pairs, so E(LS) − E(HS) = 2(P − Δₒ) in this model.

> **Watch for**  This is one term in the energy. Do not equate it to an experimental formation enthalpy.

**What is the signed field term of high-spin octahedral d⁵?**

- **A**   −2.0Δₒ
- **B**   +1.2Δₒ
- **C**   0

<details>
<summary>Answer and reasoning</summary>

**C**  Three lower and two upper electrons give 3(−0.4) + 2(0.6) = 0, measured from the barycentre.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/cfse) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/cfse) · [Ligand field](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field) · [Hexacyanidoferrate(III)](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ferricyanide)

Further reading  [LibreTexts · Crystal field stabilisation](https://chem.libretexts.org/Courses/Calvin_University/Chem_230%3A_Essential_Inorganic_Chemistry/05%3A_Coordination_Chemistry_Introduction/5.05%3A_Crystal_Field_Stabilization_Energy) · [OpenStax · Spectroscopy and magnetism](https://openstax.org/books/chemistry-atoms-first-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds)

### 10 · Invert the splitting in a tetrahedron

`e < t₂    ·    Δₜ ≈ 4Δₒ / 9`

Tetrahedral donors approach between the axes. The dxy, dxz and dyz set now lies higher. Without inversion symmetry, omit the g labels.

For tetrahedral d⁸ fill e⁴t₂⁴. The three upper orbitals have populations 2, 1, 1. The signed field term is 4(−0.6) + 4(0.4) = −0.8 in units of Δₜ.

> **Watch for**  The 4/9 comparison assumes a matched metal and ligand set with similar bond lengths. It is a point-charge estimate.

**Which occupancy describes tetrahedral high-spin d⁵?**

- **A**   e⁴t₂¹
- **B**   e²t₂³
- **C**   e³t₂²

<details>
<summary>Answer and reasoning</summary>

**B**  High spin places one electron in each of the two e and three t₂ orbitals before pairing.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/tetra) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/tetra) · [Tetrachloridonickelate(II)](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ni-cl4) · [Ligand field](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field)

Further reading  [OpenStax · Spectroscopy and magnetism](https://openstax.org/books/chemistry-atoms-first-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds) · [LibreTexts · Crystal field stabilisation](https://chem.libretexts.org/Courses/Calvin_University/Chem_230%3A_Essential_Inorganic_Chemistry/05%3A_Coordination_Chemistry_Introduction/5.05%3A_Crystal_Field_Stabilization_Energy)

### 11 · Convert spins to a magnetic moment

`μₛₒ / μB = √[u(u + 2)]    ·    S = u/2`

Count singly occupied orbitals in an uncoupled high-spin microstate with parallel unpaired spins. The spin-only estimate uses g ≈ 2 and ignores orbital angular momentum.

For u = 4 the estimate is √24 = 4.90 μB. For u = 2 it is √8 = 2.83 μB. The magnetic moment does not grow in steps of exactly one μB.

> **Watch for**  Spin–orbit coupling, magnetic exchange and thermal populations matter. A bulk moment does not uniquely determine geometry.

**Which simple spin-only case gives approximately 3.87 μB?**

- **A**   u = 3
- **B**   u = 1
- **C**   u = 4

<details>
<summary>Answer and reasoning</summary>

**A**  √(3 × 5) = 3.87. This is compatible with octahedral d³ or high-spin d⁷, among other possibilities.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/magnetism) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/magnetism) · [Ligand field](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field) · [Nickelocene](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/nickelocene)

Further reading  [LibreTexts · Magnetic susceptibility](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/10%3A_Coordination_Chemistry_II_-_Bonding/10.01%3A_Evidence_for_Electronic_Structures/10.1.02%3A_Magnetic_Susceptibility) · [OpenStax · Spectroscopy and magnetism](https://openstax.org/books/chemistry-atoms-first-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds)

### 12 · Why are two Cu–O contacts longer?

`d⁹ → t₂g⁶ eɡ³ → (dz²)²(dx²−y²)¹`

An orbitally degenerate nonlinear ground state can lower its energy by distorting. In octahedral d⁹, three electrons share the two σ-antibonding eɡ orbitals unequally.

Pulling the axial donors away stabilises dz² relative to dx²−y². Two electrons benefit from the lower level, while only one occupies the upper level.

> **Watch for**  The theorem predicts a distortion in the degenerate case. Its direction, magnitude and dynamics require structural or spectroscopic evidence.

**Which case also has a strong eɡ-driven Jahn–Teller tendency?**

- **A**   d³
- **B**   d⁶ low spin
- **C**   d⁴ high spin

<details>
<summary>Answer and reasoning</summary>

**C**  High-spin d⁴ is t₂g³ eɡ¹. Unequal occupation of the directly ligand-facing pair drives the distortion.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/jt) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/jt) · [Elongated aquacopper(II)](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/cu-aqua) · [Ligand field](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field)

Further reading  [LibreTexts · Jahn–Teller effect](https://chem.libretexts.org/Courses/Duke_University/Textbook%3A_Modern_Applications_of_Chemistry_%28Cox%29/11%3A_Coordination_Chemistry/11.16%3A_Jahn-Teller_Effect) · [OpenStax · Spectroscopy and magnetism](https://openstax.org/books/chemistry-atoms-first-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds)

<a id="topic-bond"></a>

## 03 · Metal–ligand bonds

### 13 · Two arrows in the alkene bond

`π(C=C) → M    ·    M(dπ) → π*(C=C)`

In the Dewar–Chatt–Duncanson picture, a filled alkene π orbital donates into an available metal orbital. A filled metal orbital of suitable symmetry returns density into the empty alkene π\* orbital.

In Zeise’s anion rotate the C=C axis out of the PtCl₃ plane. Donation removes density from a bonding orbital, while backbonding adds it to an antibonding orbital. Both weaken C=C.

> **Watch for**  A longer C=C alone cannot separate the two contributions. Free ethylene’s symmetric C=C stretch near 1623 cm⁻¹ is Raman active and IR forbidden.

**Which orbital accepts metal backdonation?**

- **A**   π\*(C=C)
- **B**   σ(C–H)
- **C**   π(C=C)

<details>
<summary>Answer and reasoning</summary>

**A**  The acceptor needs suitable symmetry and available capacity. The occupied π orbital donates in the opposite direction.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/dcd) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/dcd) · [Zeise’s salt](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/zeise) · [Orbitals and IR](https://felixjiashengfu.github.io/orbital-lab-organometallic/#orbitals)

Further reading  [LibreTexts · Alkene bonding](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Introduction_to_Organometallic_Chemistry_%28Ghosh_and_Balakrishna%29/09%3A_Complexes_of_bound_Ligands/9.01%3A_Metal_Alkene_Complexes) · [NIST · Ethylene vibrational modes](https://webbook.nist.gov/cgi/cbook.cgi?ID=C74851&Mask=800) · [LibreTexts · Ligand field theory](https://chem.libretexts.org/Workbench/Elena%27s_Book/Inorganic_Chemistry/2%3A_Ligand_Field_Theory/2.01%3A_Ligand_Field_Theory_Fundamentals)

### 14 · Why does a stronger M–C interaction soften CO?

`CO 5σ → M    ·    M(dπ) → CO 2π*`

The carbon-end 5σ orbital donates along the M–C axis. Metal d orbitals overlap from the side with CO π\*. The latter interaction helps bind M to C while weakening C–O.

Compare isoelectronic [Mn(CO)₆]⁺, Cr(CO)₆ and [V(CO)₆]⁻. Representative stretches fall from about 2090 to 2000 to 1860 cm⁻¹. The group numbers change in step with charge, keeping d⁶.

> **Watch for**  Compare like environments. Counterions, solvent and vibrational coupling affect peak positions. A single ν(CO) is not a direct bond-order reading.

**At fixed isotopic masses, a lower local C–O stretching frequency implies what change?**

- **A**   Higher force constant
- **B**   Smaller force constant
- **C**   Fewer ligands

<details>
<summary>Answer and reasoning</summary>

**B**  The harmonic frequency scales with the square root of k/μ. At fixed μ, a softer spring has a lower frequency.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/carbonyl) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/carbonyl) · [Orbitals and IR](https://felixjiashengfu.github.io/orbital-lab-organometallic/#orbitals) · [Hexacarbonylvanadate(−I)](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/vco6-minus) · [Hexacarbonyltitanate(−II)](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/tico6)

Further reading  [LibreTexts · Ligand field theory](https://chem.libretexts.org/Workbench/Elena%27s_Book/Inorganic_Chemistry/2%3A_Ligand_Field_Theory/2.01%3A_Ligand_Field_Theory_Fundamentals) · [Mustansiriyah University · Carbonyl series](https://uomustansiriyah.edu.iq/media/lectures/6/6_2021_10_02%2104_48_29_PM.pdf#page=25) · [LibreTexts · CO and phosphines](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Advanced_Inorganic_Chemistry_%28Wikibook%29/01%3A_Chapters/1.20%3A_Dative_ligands_-_CO_and_phosphines)

### 15 · Separate steric and electronic effects

`Ni(CO)₃L   ·   ν̃(A₁) → TEP    |    θ → sterics`

The Tolman electronic parameter compares the symmetric CO stretch of a common probe. A lower value usually means stronger net donation from L. Cone angle describes occupied space near the metal.

PMe₃ and PPh₃ have representative TEPs of 2064.1 and 2068.9 cm⁻¹. PMe₃ is the stronger net donor here, yet its nominal cone angle is smaller at 118° versus 145°.

> **Watch for**  A TEP combines σ and π effects. Cone angles for flexible ligands and values converted from other probes need qualification.

**Which comparison best isolates a steric change?**

- **A**   Similar TEP, different θ
- **B**   Change charge and ligand
- **C**   Different metals

<details>
<summary>Answer and reasoning</summary>

**A**  Holding the probe and net electronic parameter nearly constant makes a steric explanation more testable. Other interactions can still differ.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/phosphine) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/phosphine) · [Orbitals and IR](https://felixjiashengfu.github.io/orbital-lab-organometallic/#orbitals) · [Pd(PPh₃)₄](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/pd-pph3-4)

Further reading  [LibreTexts · Ligand parameters](https://chem.libretexts.org/Courses/East_Tennessee_State_University/CHEM_3110%3A_Descriptive_Inorganic_Chemistry/11%3A_Organometallic_Chemistry/11.01%3A_Organometallic_Ligands) · [LibreTexts · CO and phosphines](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Advanced_Inorganic_Chemistry_%28Wikibook%29/01%3A_Chapters/1.20%3A_Dative_ligands_-_CO_and_phosphines)

### 16 · Two limiting pictures of M=C

`Fischer · L     |     Schrock · X₂`

A classical Fischer carbene donates a lone pair and accepts metal π density. A high-valent early-metal Schrock alkylidene is often represented by a dianionic X₂ fragment in ionic counting.

In (CO)₅W=C(OMe)Me the carbene contributes 2e and W is d⁶. In Mo(=CHR)(=NAr)(OR)₂ the alkylidene contributes 4e ionically. Linear imido and two alkoxides bring d⁰ Mo(VI) to 14e.

> **Watch for**  These are limiting descriptions. Do not infer a free carbene spin state or the polarity of every Ru alkylidene just from the double bond.

**Which carbon is classically more susceptible to nucleophilic attack?**

- **A**   Schrock alkylidene C
- **B**   They are necessarily identical
- **C**   Fischer carbene C

<details>
<summary>Answer and reasoning</summary>

**C**  The classical heteroatom-stabilised Fischer carbon is electrophilic. Early-metal alkylidene carbon often has the opposite polarisation.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/carbene) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/carbene) · [Fischer tungsten carbene](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/fischer-carbene) · [Schrock Mo alkylidene](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/schrock-mo) · [Grubbs II catalyst](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/grubbs2)

Further reading  [LibreTexts · Carbenes](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/13%3A_Organometallic_Chemistry/13.06%3A_Metal-Carbon_Bonds/13.6.02%3A_Carbenes) · [LibreTexts · Electron counting](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/10%3A_Organometallic_Chemistry/10.01%3A_Organometallic_Complexes/10.1.04%3A_Electron_Counting_and_the_18_Electron_Rule)

### 17 · Is H–H still intact?

`η²-H₂ (L) ⇄ H⁻ + H⁻ (X + X)`

H₂ can donate from σ(H–H) while the metal back-donates into σ\*. Increasing this second interaction can lead from a bound H₂ molecule towards two hydrides.

Count the Kubas complex W(CO)₃(PCy₃)₂(H₂) as W(0) d⁶ plus six L donors, 18e. The hypothetical dihydride description gives W(II) d⁴ plus five L and two X ligands, also 18e.

> **Watch for**  Distinguishing them needs H–H distance or spectroscopic evidence such as H–D coupling in the HD isotopologue. X-rays locate H poorly near heavy atoms.

**Starting with an already bound H₂, what changes on ideal oxidative cleavage?**

- **A**   OS +2, VEC 0
- **B**   OS 0, VEC +2
- **C**   OS +2, VEC +2

<details>
<summary>Answer and reasoning</summary>

**A**  Changing L into two X raises ionic donation by 2e, but the d count falls by 2e. The initial H₂ association already added two electrons.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/dihydrogen) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/dihydrogen) · [Oxidative addition](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/oxidative-addition) · [Counting sandbox](https://felixjiashengfu.github.io/orbital-lab-organometallic/#counting)

Further reading  [LibreTexts · Dihydrogen](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Map%3A_Inorganic_Chemistry_%28Housecroft%29/24%3A_Organometallic_chemistry-_d-block_elements/24.02%3A_Common_Types_of_Ligand_-_Bonding_and_Spectroscopy/24.2H%3A_Dihydrogen) · [LibreTexts · Isolobality and clusters](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/10%3A_Organometallic_Chemistry/10.03%3A_The_Isolobal_Analogy)

### 18 · An ambiguous oxidation state

`linear NO⁺ · 2e ionic / 3e neutral    |    bent NO⁻ · 2e / 1e`

Use linear NO⁺ and bent NO⁻ as limiting counting conventions. Strong mixing of metal and NO orbitals can make a unique physical partition of the electrons misleading.

In [Fe(CN)₅(NO)]²⁻, five cyanides and one formal NO⁺ sum to −4. Fe is then +2, d⁶. The 18e result also follows from 8 + 5 + 3 + 2 in neutral counting.

> **Watch for**  An M–N–O angle is a clue. Check ν(NO), spin and electronic structure before localising a redox change on one atom.

**How many electrons does linear NO contribute in the neutral convention here?**

- **A**   2e
- **B**   1e
- **C**   3e

<details>
<summary>Answer and reasoning</summary>

**C**  Use 3e. Counting it as an ordinary neutral CO donor would miss one electron in this convention.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/nitrosyl) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/nitrosyl) · [Counting sandbox](https://felixjiashengfu.github.io/orbital-lab-organometallic/#counting) · [Hexacyanidoferrate(II)](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ferrocyanide)

Further reading  [LibreTexts · Ligands related to CO](https://chem.libretexts.org/Courses/East_Tennessee_State_University/CHEM_4110%3A_Advanced_Inorganic_Chemistry/10%3A_Organometallic_Chemistry/10.02%3A_Nomenclature_Ligands_and_Classification/10.2.01%3A_Survey_of_Organometallic_Ligands/10.2.1.02%3A_Ligands_similar_to_CO) · [IUPAC · Oxidation state](https://goldbook.iupac.org/terms/view/O04365)

<a id="topic-spectra"></a>

## 04 · Spectral evidence

### 19 · Six CO bonds, one IR band

`Oₕ   ·   Γ(CO) = A₁g + Eg + T₁ᵤ`

A normal vibration absorbs infrared light when it changes the dipole moment. In an ideal octahedral hexacarbonyl, six C–O stretching coordinates combine into sets of dimensions 1, 2 and 3.

Only the triply degenerate T₁ᵤ set transforms like x, y and z. Three active coordinates therefore share one frequency. The totally symmetric stretch is Raman active.

> **Watch for**  This counts fundamental CO stretches in an ideal skeleton. Solvent, crystal packing or isotope substitution may split the bands.

**How many CO stretching coordinates are IR active for ideal Cr(CO)₆?**

- **A**   3
- **B**   1
- **C**   6

<details>
<summary>Answer and reasoning</summary>

**A**  The three T₁ᵤ components give one band. The question counts coordinates, so use the dimension of the active representation.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/ir-active) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/ir-active) · [CO symmetry](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/symmetry) · [Chromium hexacarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/crco6) · [Nickel tetracarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/nico4)

Further reading  [LibreTexts · Carbonyl vibrations](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/04%3A_Group_Theory/4.03%3A_Application_to_Vibrational_Spectroscopy/4.3.03%3A_Carbonyl_Vibrational_Modes) · [LibreTexts · CO and phosphines](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Advanced_Inorganic_Chemistry_%28Wikibook%29/01%3A_Chapters/1.20%3A_Dative_ligands_-_CO_and_phosphines)

### 20 · Can IR distinguish cis from trans?

`M(CO)₄L₂   ·   cis C₂ᵥ ↔ trans D₄ₕ`

For the trans isomer, opposing CO dipoles can cancel by inversion symmetry. The cis skeleton loses that inversion centre and the CO stretches are no longer paired by the same symmetry.

Trans gives A₁g + B₁g + Eᵤ. Only Eᵤ absorbs, at one frequency. Cis gives 2A₁ + B₁ + B₂, four allowed stretching frequencies. Compare both Mo models.

> **Watch for**  An unresolved pair of bands can masquerade as a single peak. Check resolution and supporting evidence before assigning a pure isomer.

**How many distinct CO sites occur in a static cis-M(CO)₄L₂ skeleton?**

- **A**   2
- **B**   1
- **C**   4

<details>
<summary>Answer and reasoning</summary>

**A**  Two CO groups are trans to L and two are trans to CO. The number of ¹³C environments is smaller than the number of allowed stretches.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/cis-trans) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/cis-trans) · [cis-Mo tetracarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/mo-cis) · [trans-Mo tetracarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/mo-trans) · [CO symmetry](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/symmetry)

Further reading  [UC Davis · Stretching modes](https://chem.libretexts.org/Courses/University_of_California_Davis/Chem_124A%3A_Fundamentals_of_Inorganic_Chemistry/04%3A_Symmetry_and_Group_Theory/4.05%3A_Examples_and_Applications_of_Symmetry/4.5.05%3A_Stretching_Frequencies_and_Structure_Determination) · [LibreTexts · Carbonyl vibrations](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/04%3A_Group_Theory/4.03%3A_Application_to_Vibrational_Spectroscopy/4.3.03%3A_Carbonyl_Vibrational_Modes)

### 21 · Find the trans pair in a tricarbonyl

`fac-M(CO)₃L₃   ·   mer-M(CO)₃L₃`

In the facial isomer every CO pair is cis. In the meridional isomer two CO ligands are trans, while the third faces L. This single comparison determines the ideal site classes.

In fac symmetry the A₁ stretch and doubly degenerate E pair give two allowed frequencies. In mer symmetry the degeneracy is lifted and all three stretches can absorb separately.

> **Watch for**  An equivalent site set can support more than one collective normal mode.

**A static Mo(CO)₃(PR₃)₃ model shows two P environments in a 2 to 1 ratio. Which fits?**

- **A**   fac
- **B**   mer
- **C**   Both equally

<details>
<summary>Answer and reasoning</summary>

**B**  In mer the two P atoms facing one another form a pair. The third P lies opposite CO. A fac skeleton would have one P environment.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/fac-mer) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/fac-mer) · [fac-Mo tricarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/mo-fac) · [mer-Mo tricarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/mo-mer) · [CO symmetry](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/symmetry)

Further reading  [UC Davis · Stretching modes](https://chem.libretexts.org/Courses/University_of_California_Davis/Chem_124A%3A_Fundamentals_of_Inorganic_Chemistry/04%3A_Symmetry_and_Group_Theory/4.05%3A_Examples_and_Applications_of_Symmetry/4.5.05%3A_Stretching_Frequencies_and_Structure_Determination) · [LibreTexts · Isomerism](https://chem.libretexts.org/Courses/Colorado_College/CH275%3A_Foundations_of_Inorganic_Chemistry/07%3A_Coordination_Compounds/7.05%3A_Isomerism)

### 22 · Can a red shift occur without weaker bonding?

`ν̃ = (1/2πc) √(k/μ)     ·     μ = m₁m₂/(m₁+m₂)`

Change the isotopic masses while holding the force constant fixed. A larger reduced mass lowers the local stretching wavenumber even when the electron distribution scarcely changes.

For ¹²C¹⁶O, μ ≈ 6.857 u using mass numbers. For ¹³C¹⁶O, μ ≈ 7.172 u. A local mode at 2000 cm⁻¹ shifts to about 1956 cm⁻¹ by mass alone.

> **Watch for**  A coupled metal carbonyl spectrum is not a collection of independent diatomic springs. Partial labelling can also break symmetry.

**At the same k, which isotopologue has the lowest local frequency?**

- **A**   ¹²C¹⁸O
- **B**   ¹³C¹⁸O
- **C**   ¹³C¹⁶O

<details>
<summary>Answer and reasoning</summary>

**B**  Both atoms are heavier in ¹³C¹⁸O. It has the largest reduced mass of these three candidates.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/mass) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/mass) · [Isotope shift](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/isotope) · [Methylmanganese pentacarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/memnco5)

Further reading  [LibreTexts · Isotope shifts](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_%28Physical_and_Theoretical_Chemistry%29/Spectroscopy/Vibrational_Spectroscopy/Vibrational_Modes/Isotope_effects_in_Vibrational_Spectroscopy) · [LibreTexts · Carbonyl vibrations](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/04%3A_Group_Theory/4.03%3A_Application_to_Vibrational_Spectroscopy/4.3.03%3A_Carbonyl_Vibrational_Modes)

### 23 · Two sites can give one NMR signal

`Fe(CO)₅   ·   D₃ₕ ⇄ C₄ᵥ ⇄ D₃ₕ`

A trigonal bipyramid has two axial and three equatorial sites. A Berry pseudorotation swaps two axial and two equatorial ligands while one equatorial ligand acts as a pivot.

Repeated fast exchanges average the five carbonyl environments on the ¹³C NMR timescale. IR can still show the A₂″ and E′ stretching frequencies of the trigonal bipyramid.

> **Watch for**  A single averaged resonance does not establish a rigid geometry with five symmetry-equivalent sites.

**In the rigid limit, what is the axial to equatorial CO site ratio?**

- **A**   1 ∶ 4
- **B**   1 ∶ 1
- **C**   2 ∶ 3

<details>
<summary>Answer and reasoning</summary>

**C**  A trigonal bipyramid has two axial sites and an equatorial triangle. Signal integrals would also require quantitative acquisition.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/berry) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/berry) · [Iron pentacarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/feco5) · [CO symmetry](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/symmetry)

Further reading  [LibreTexts · Coordination structures](https://chem.libretexts.org/Courses/Barry_University/CHE360%3A_Inorganic_Chemistry/04%3A_Coordination_Chemistry_I-_Structures_and_Isomers/4.05%3A_Coordination_Numbers_and_Structures) · [LibreTexts · CO and phosphines](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Advanced_Inorganic_Chemistry_%28Wikibook%29/01%3A_Chapters/1.20%3A_Dative_ligands_-_CO_and_phosphines) · [LibreTexts · Carbonyl vibrations](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/04%3A_Group_Theory/4.03%3A_Application_to_Vibrational_Spectroscopy/4.3.03%3A_Carbonyl_Vibrational_Modes)

### 24 · Where did the excited electron go?

`MLCT  M → L     ·     LMCT  L → M`

Identify where the occupied and accepting orbitals are concentrated. A metal-rich donor and ligand-rich acceptor indicate metal-to-ligand charge transfer. Reverse the direction for LMCT.

In [Ru(bpy)₃]²⁺ the bipyridine π\* manifold can accept density from a filled Ru d-derived orbital. A high-valent d⁰ oxo complex can instead accept electron density from oxygen.

> **Watch for**  Band intensity is supporting evidence. Weak d–d transitions can gain intensity by vibronic coupling or loss of inversion symmetry.

**A d⁰ complex is strongly coloured. Which assignment can be excluded for the unexcited d⁰ ion?**

- **A**   Ligand excitation
- **B**   d–d
- **C**   LMCT

<details>
<summary>Answer and reasoning</summary>

**B**  A d–d excitation requires an occupied metal d orbital. Charge transfer and ligand-centred transitions remain possible.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/transfer) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/transfer) · [Hexacyanidoferrate(III)](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ferricyanide) · [Titanocene dichloride](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/cp2ticl2) · [Ligand field](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field)

Further reading  [LibreTexts · Charge transfer](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_%28Physical_and_Theoretical_Chemistry%29/Spectroscopy/Electronic_Spectroscopy/Metal_to_Ligand_and_Ligand_to_Metal_Charge_Transfer_Bands) · [OpenStax · Spectroscopy and magnetism](https://openstax.org/books/chemistry-atoms-first-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds)

<a id="topic-steps"></a>

## 05 · Elementary steps

### 25 · Which ligand moves first?

`D · MLₙ → MLₙ₋₁ + L     |     A · MLₙ + Y → MLₙY`

A dissociative limit starts by losing a ligand. An associative limit starts by binding the incoming donor. Interchange pathways combine both changes without a separate intermediate.

In a dissociative sketch of Cr(CO)₆ substitution, CO loss gives a formal 16e fragment. Phosphine capture restores 18e. Two peaks in the energy sketch flank the fragment minimum.

> **Watch for**  The fragment may bind solvent. A rate independent of incoming ligand supports, but does not prove, rate-limiting dissociation.

**Where should a discrete intermediate appear on a reaction coordinate?**

- **A**   A local minimum
- **B**   The highest barrier
- **C**   A local maximum

<details>
<summary>Answer and reasoning</summary>

**A**  An intermediate occupies a well with a barrier to exit. The maxima along the minimum-energy path represent transition structures.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/substitution) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/substitution) · [Ligand substitution](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/substitution) · [Chromium hexacarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/crco6)

Further reading  [LibreTexts · Substitution](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/14%3A_Organometallic_Reactions_and_Catalysis/14.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands/14.1.01%3A_Ligand_Dissociation_and_Substitution) · [LibreTexts · Organometallic reactions](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/12%3A_Organometallic_Reactions_and_Catalysis/12.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands)

### 26 · Break one bond, form two

`Ir(I) d⁸ 16e + H₂ → Ir(III) d⁶ 18e`

During mononuclear two-electron oxidative addition, two new X ligands increase formal ligand donation by four electrons. The metal’s d count falls by two. The net change from the free substrate is +2e.

In the Vaska model both phosphines remain opposite. H₂ approaches as a pair, H–H weakens, and the two hydrides occupy adjacent sites on the octahedron.

> **Watch for**  Polar C–X bonds can react by stepwise or radical paths. The net bookkeeping alone does not establish a concerted trajectory.

**A 14e Pd(0)L₂ fragment adds Ar–Br with no ligand loss. What results?**

- **A**   Pd(II), 18e
- **B**   Pd(II), 16e
- **C**   Pd(0), 16e

<details>
<summary>Answer and reasoning</summary>

**B**  Pd(II) is d⁸. Two L and two X donors contribute 8e in the ionic method, giving 16e.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/oa) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/oa) · [Oxidative addition](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/oxidative-addition) · [Vaska’s complex](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/vaska) · [Wilkinson Hydrogenation](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/wilkinson)

Further reading  [LibreTexts · Organometallic reactions](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/12%3A_Organometallic_Reactions_and_Catalysis/12.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands) · [LibreTexts · Dihydrogen](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Map%3A_Inorganic_Chemistry_%28Housecroft%29/24%3A_Organometallic_chemistry-_d-block_elements/24.02%3A_Common_Types_of_Ligand_-_Bonding_and_Spectroscopy/24.2H%3A_Dihydrogen)

### 27 · Who can couple on square-planar Pd?

`cis-L₂Pd(Ar)Me → Ar–Me + L₂Pd`

In concerted reductive elimination the two groups must approach each other while their metal bonds break. Adjacent ligands in this square-planar model are positioned for direct coupling.

The starting Pd(II) has d⁸ plus two L and two X donors, 16e. The product Pd(0) has d¹⁰ plus two L donors, 14e. Two metal–carbon bonds are exchanged for one C–C bond.

> **Watch for**  A trans complex may still react after isomerisation or ligand loss. The observed precursor need not be the immediate coupling species.

**Which bond forms when Ar and NR₂ eliminate together?**

- **A**   N–H
- **B**   C–N
- **C**   C–C

<details>
<summary>Answer and reasoning</summary>

**B**  The former Pd-bound aryl carbon joins the former Pd-bound nitrogen. This is the product-forming step of the amination model.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/re) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/re) · [Reductive elimination](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/reductive-elimination) · [Buchwald–Hartwig amination](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/amination)

Further reading  [LibreTexts · Organometallic reactions](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/12%3A_Organometallic_Reactions_and_Catalysis/12.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands) · [LibreTexts · Buchwald–Hartwig amination](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Catalysis/Catalyst_Examples/Buchwald-Hartwig_Amination)

### 28 · Track the carbon in CO insertion

`Mn–CH₃ + bound CO → Mn–C(O)CH₃`

In 1,1-insertion the migrating group and metal both end up attached to the same carbon. A coordinated CO and a cis methyl combine to give one C-bound acyl ligand.

For CH₃Mn(CO)₅, Me moves to a neighbouring CO carbon, leaving its original site vacant. An incoming ¹³CO can trap that site. Initially the label is a terminal ligand cis to the acyl.

> **Watch for**  This label map assumes migration before trapping and negligible exchange. Later scrambling erases the positional evidence.

**Before trapping, what happens to formal OS and VEC for a κ¹-acyl?**

- **A**   OS 0, VEC −2
- **B**   OS −2, VEC 0
- **C**   OS +2, VEC +2

<details>
<summary>Answer and reasoning</summary>

**A**  L + X becomes one X. The anionic ligand count is conserved and one 2e component is lost.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/migration) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/migration) · [Methylmanganese pentacarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/memnco5) · [Migratory insertion](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/migratory-insertion) · [Monsanto Acetic Acid](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/monsanto)

Further reading  [LibreTexts · Insertion and elimination](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Introduction_to_Organometallic_Chemistry_%28Ghosh_and_Balakrishna%29/10%253A_Reaction_Mechanisms/10.02%253A_Insertion_and_Elimination_Reactions) · [LibreTexts · Organometallic catalysts](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/12%3A_Organometallic_Reactions_and_Catalysis/12.02%3A_Organometallic_Catalysts)

### 29 · Can this alkyl eliminate a β-H?

`M–Cα–Cβ–H   ·   φ ≈ 0°   ·   cis □`

Start at the carbon attached to the metal. Find a hydrogen on the next carbon and rotate about Cα–Cβ. A classical syn elimination requires the right alignment and an accessible neighbouring site.

Ethyl has three β-H candidates. In neopentyl, M–CH₂–CMe₃, the β carbon is quaternary. Its three methyl groups contain γ hydrogens only.

> **Watch for**  A β hydrogen is necessary for this path but does not guarantee a fast reaction. Conformational constraints can keep it out of reach.

**Which alkyl has no β hydrogen even though it has a β carbon?**

- **A**   M–CH₂–CHMe₂
- **B**   M–CH₂–CH₃
- **C**   M–CH₂–CMe₃

<details>
<summary>Answer and reasoning</summary>

**C**  The neopentyl β carbon has four carbon neighbours. The other β carbons bear three and one H, respectively.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/beta) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/beta) · [β-H geometry](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/beta) · [β-Hydride elimination](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/beta-hydride) · [Mizoroki–Heck Reaction](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/heck)

Further reading  [LibreTexts · Metal alkyls](https://chem.libretexts.org/Courses/East_Tennessee_State_University/CHEM_4110%3A_Advanced_Inorganic_Chemistry/10%3A_Organometallic_Chemistry/10.02%3A_Nomenclature_Ligands_and_Classification/10.2.03%3A_Metal-Carbon_Bonds/10.2.3.01%3A_Metal_Alkyls) · [LibreTexts · Insertion and elimination](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Introduction_to_Organometallic_Chemistry_%28Ghosh_and_Balakrishna%29/10%253A_Reaction_Mechanisms/10.02%253A_Insertion_and_Elimination_Reactions)

### 30 · Activate H₂ at a d⁰ centre

`[Cp₂Zr–R]⁺ + H₂ → [Cp₂Zr–H]⁺ + RH`

A high-valent early metal need not raise its oxidation state to exchange two σ bonds. In a four-centre picture the Zr–C and H–H bonds break as Zr–H and C–H form.

Zr(IV) is d⁰ on both sides. Alkyl and hydride are each X. A growing chain leaves as RH and a metal hydride remains available for a new alkene.

> **Watch for**  σ-Bond metathesis exchanges single bonds. Alkene metathesis uses an alkylidene and a metallacyclobutane.

**Using D₂ and neglecting exchange, where do the two deuteriums finish?**

- **A**   Zr–D + R–D
- **B**   Both on Zr
- **C**   Both on R

<details>
<summary>Answer and reasoning</summary>

**A**  One deuterium replaces R on Zr. The other caps the departing carbon fragment.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/exchange) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/exchange) · [σ-Bond metathesis](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/sigma-metathesis) · [Zirconocene chain growth](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/polymerization) · [Chauvin Olefin Metathesis](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/chauvin)

Further reading  [LibreTexts · σ-Bond metathesis](https://chem.libretexts.org/Courses/Centre_College/CHE_332%3A_Inorganic_Chemistry/11%3A_Organometallic_Reactions_and_Catalysis/11.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands/11.1.04%3A_Sigma_Bond_Metathasis) · [LibreTexts · Olefin polymerisation](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/14%3A_Organometallic_Reactions_and_Catalysis/14.04%3A_Heterogeneous_Catalysts/14.4.01%3A_Ziegler-Natta_Polymerizations)

<a id="topic-cycles"></a>

## 06 · Catalytic cycles

### 31 · Why can adding phosphine slow hydrogenation?

`RhClL₃ ⇄ RhClL₂ + L   ·   L = PPh₃`

The isolated precatalyst and the species that engages H₂ can differ. Dissociation of phosphine exposes an accessible site on a 14e Rh(I) fragment in the model used here.

Track the active fragment through H₂ addition, alkene binding, insertion and reductive elimination. The counts follow 14 → 16 → 18 → 16 → 14. Dissolved free L can shift the initial equilibrium left.

> **Watch for**  Observed rates depend on speciation and conditions. No single step must always control turnover.

**Which step turns Rh(III) back into Rh(I) in this scheme?**

- **A**   Hydride insertion
- **B**   Alkene binding
- **C**   C–H reductive elimination

<details>
<summary>Answer and reasoning</summary>

**C**  Coupling the remaining hydride with the alkyl removes two X donors as a neutral alkane and lowers OS by two.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/hydrogenation) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/hydrogenation) · [Wilkinson Hydrogenation](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/wilkinson) · [Wilkinson’s catalyst](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/wilkinson) · [1,2-Alkene insertion](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/alkene-insertion)

Further reading  [LibreTexts · Organometallic catalysts](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/12%3A_Organometallic_Reactions_and_Catalysis/12.02%3A_Organometallic_Catalysts) · [LibreTexts · Substitution](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/14%3A_Organometallic_Reactions_and_Catalysis/14.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands/14.1.01%3A_Ligand_Dissociation_and_Substitution)

### 32 · How do the two aryl groups meet?

`Ar¹Br + Ar²B(OH)₂ → Ar¹–Ar²`

Oxidative addition installs Ar¹ on Pd. In one common path, halide exchange produces a Pd–OH species that can link to boron. Transmetalation then installs Ar².

Compare the hydroxo and diaryl Pd(II) intermediates. A hydroxo X ligand is exchanged for an aryl X ligand. Pd remains d⁸. A later reductive elimination joins Ar¹ to Ar².

> **Watch for**  Boronate activation offers another route. Base, solvent, coupling partner and ligation can determine which pathway contributes.

**Which step transfers the carbon initially bonded to boron onto Pd?**

- **A**   Reductive elimination
- **B**   Oxidative addition
- **C**   Transmetalation

<details>
<summary>Answer and reasoning</summary>

**C**  Transmetalation exchanges the group between centres. The product C–C bond is formed only after both aryl groups reach Pd.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/suzuki) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/suzuki) · [Suzuki–Miyaura Coupling](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/suzuki) · [Transmetalation](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/transmetalation) · [Reductive elimination](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/reductive-elimination)

Further reading  [LibreTexts · Pd cross-coupling](https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Synthesis_%28Shea%29/02%253A_Transition_Metal_Catalyzed_Carbon-Carbon_Bond_Forming_Reactions/2.02%253A_Pd-Catalyzed_Cross_Coupling_Reactions) · [Review · Suzuki–Miyaura mechanisms](https://pmc.ncbi.nlm.nih.gov/articles/PMC8518397/) · [Nobel Prize · Pd cross-coupling](https://www.nobelprize.org/prizes/chemistry/2010/advanced-information/)

### 33 · Where does the alkene return?

`Ar–Pd + CH₂=CHR → ArCH₂–CH(Pd)R → ArCH=CHR`

The carbon–carbon bond forms during insertion of an alkene into Pd–Ar. This consumes the π bond. Rotation can then align a β-H with Pd for elimination.

For the drawn branch, label the new benzylic carbon Ar–CH₂. It lies β to Pd. Removing one H from this carbon and Pd from its neighbour reforms a double bond.

> **Watch for**  Syn insertion followed by syn elimination does not guarantee a single E product. Rotation, regioselectivity and alternative β positions matter.

**What first forms the new Ar–C bond in the ordinary Heck pathway?**

- **A**   Neutralising HBr
- **B**   β-H elimination
- **C**   Alkene insertion

<details>
<summary>Answer and reasoning</summary>

**C**  Migratory insertion places the aryl group on an alkene carbon. Elimination then restores unsaturation.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/heck) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/heck) · [Mizoroki–Heck Reaction](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/heck) · [β-Hydride elimination](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/beta-hydride) · [β-H geometry](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/beta)

Further reading  [LibreTexts · Heck reaction](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Catalysis/Catalyst_Examples/Heck_Reaction) · [Nobel Prize · Pd cross-coupling](https://www.nobelprize.org/prizes/chemistry/2010/advanced-information/)

### 34 · Which carbon becomes the acid carbonyl?

`CH₃OH + CO → CH₃CO₂H`

Mentally label methanol carbon red and CO carbon blue. Methanol is converted into methyl iodide. Oxidative addition places the red methyl on Rh. It then migrates to bound blue CO.

The acyl ligand is CH₃–C(O)–Rh. Coordination of CO and reductive elimination release acetyl iodide. Hydrolysis gives acetic acid and regenerates HI.

> **Watch for**  The CO trapping the vacant site need not be the carbon already inserted in that turnover.

**Feed ¹³CH₃OH and unlabelled CO. Ignoring scrambling, where is ¹³C?**

- **A**   CH₃¹³CO₂H
- **B**   ¹³CH₃¹³CO₂H
- **C**   ¹³CH₃CO₂H

<details>
<summary>Answer and reasoning</summary>

**C**  The methyl carbon stays with its three H atoms. The carboxyl carbon originates in CO.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/monsanto) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/monsanto) · [Monsanto Acetic Acid](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/monsanto) · [Monsanto catalyst anion](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/rh-co2-i2) · [Migratory insertion](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/migratory-insertion)

Further reading  [LibreTexts · Organometallic catalysts](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/12%3A_Organometallic_Reactions_and_Catalysis/12.02%3A_Organometallic_Catalysts) · [LibreTexts · Insertion and elimination](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Introduction_to_Organometallic_Chemistry_%28Ghosh_and_Balakrishna%29/10%253A_Reaction_Mechanisms/10.02%253A_Insertion_and_Elimination_Reactions)

### 35 · Which way does the four-membered ring open?

`M=CHR + CH₂=CHR′ ⇄ metallacycle ⇄ M=CH₂ + RCH=CHR′`

Connect an alkylidene and an alkene to make a metallacyclobutane. Reversing the same bond changes returns the starting pair. Cleaving the other pair exchanges alkene partners.

An active Ru methylidene can react with a terminal alkene to release ethylene and regenerate a substituted Ru alkylidene. Removing ethylene can bias the reversible network.

> **Watch for**  If the Ru carbene is counted as neutral L, the ring is formally a dialkyl X₂. OS changes during the drawn steps while the whole turnover remains redox-neutral.

**What intermediate accounts for exchange of alkene partners?**

- **A**   η³-Allyl
- **B**   Metallacyclobutane
- **C**   Metal acyl

<details>
<summary>Answer and reasoning</summary>

**B**  Two inequivalent cycloreversions of the ring allow either return or exchange. No CO ligand is required.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/chauvin) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/chauvin) · [Chauvin Olefin Metathesis](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/chauvin) · [Grubbs II catalyst](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/grubbs2) · [Schrock Mo alkylidene](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/schrock-mo)

Further reading  [LibreTexts · Olefin metathesis](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Catalysis/Catalyst_Examples/Olefin_Metathesis) · [Nobel Prize · Olefin metathesis](https://www.nobelprize.org/uploads/2018/06/advanced-chemistryprize2005-2.pdf#page=3) · [LibreTexts · Carbenes](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/13%3A_Organometallic_Chemistry/13.06%3A_Metal-Carbon_Bonds/13.6.02%3A_Carbenes)

### 36 · A repeating site on a growing chain

`[Cp₂Zr–R]⁺ + C₂H₄ → [Cp₂Zr–CH₂CH₂R]⁺`

A d⁰ cation binds ethylene beside an alkyl. Insertion replaces an alkyl and an alkene with a longer alkyl, regenerating an open position.

Follow two passes. The metal alternates between 14e and 16e, always Zr(IV). Each insertion adds C₂H₄ and shifts the chain to the site formerly occupied by ethylene.

> **Watch for**  The active-site pattern cycles, but the chain identity changes. Propagation competes with chain transfer and termination.

**After three ethylene insertions without termination, how many carbons were added?**

- **A**   3
- **B**   6
- **C**   12

<details>
<summary>Answer and reasoning</summary>

**B**  Each monomer adds both carbons. The original initiator group remains at the far end of the chain.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/growth) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/growth) · [Zirconocene chain growth](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/polymerization) · [Zirconocene dichloride](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/cp2zrcl2) · [σ-Bond metathesis](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/sigma-metathesis)

Further reading  [LibreTexts · Olefin polymerisation](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/14%3A_Organometallic_Reactions_and_Catalysis/14.04%3A_Heterogeneous_Catalysts/14.4.01%3A_Ziegler-Natta_Polymerizations) · [LibreTexts · Insertion and elimination](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Introduction_to_Organometallic_Chemistry_%28Ghosh_and_Balakrishna%29/10%253A_Reaction_Mechanisms/10.02%253A_Insertion_and_Elimination_Reactions) · [LibreTexts · σ-Bond metathesis](https://chem.libretexts.org/Courses/Centre_College/CHE_332%3A_Inorganic_Chemistry/11%3A_Organometallic_Reactions_and_Catalysis/11.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands/11.1.04%3A_Sigma_Bond_Metathasis)

<a id="topic-rates"></a>

## 07 · Kinetics

### 37 · Read the barrier from the correct valley

`ΔG‡ = G(TS) − G(reactant)     ·     ΔᵣG = G(product) − G(reactant)`

For one reversible elementary step, measure the forward barrier from the reactant well to the transition structure. Measure the reverse barrier from the product well to that same structure.

Take a model with G values 0, +70 and −20 kJ mol⁻¹. Forward activation costs 70, reverse activation costs 90, and the reaction free energy is −20.

> **Watch for**  A downhill reaction can still be slow. The reaction animations use illustrative vertical scales, so do not read numerical barriers from their relative heights.

**If ΔᵣG = +10 and the forward barrier is 60 kJ mol⁻¹, what is the reverse barrier?**

- **A**   10 kJ mol⁻¹
- **B**   70 kJ mol⁻¹
- **C**   50 kJ mol⁻¹

<details>
<summary>Answer and reasoning</summary>

**C**  The product lies 10 units higher than the reactant. The climb from product to the same transition state is 60 − 10 = 50.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/barriers) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/barriers) · [Rate & selectivity](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/kinetics) · [Ligand substitution](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/substitution)

Further reading  [IUPAC · Transition state theory](https://goldbook.iupac.org/terms/view/T06470) · [LibreTexts · Eyring equation](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_%28Physical_and_Theoretical_Chemistry%29/Kinetics/06%3A_Modeling_Reaction_Kinetics/6.04%3A_Transition_State_Theory/6.4.01%3A_Eyring_equation)

### 38 · From a free energy barrier to a rate

`k = κ(kBT/h) exp(−ΔG‡/RT)`

For a unimolecular event in transition state theory, temperature enters the prefactor and the exponential. The factor κ represents transmission through the dividing surface. Set it to 1 for this exercise.

At 298.15 K, a hypothetical 70 kJ mol⁻¹ barrier gives k ≈ 3.39 s⁻¹. Adding 5.7 kJ mol⁻¹ reduces k to about 0.34 s⁻¹ even though the barrier changed by less than ten percent.

> **Watch for**  Match joules with joules. ΔG‡ itself can vary with temperature. A bimolecular rate constant also requires a standard-state convention.

**At fixed T, lowering a barrier by RT ln 10 changes k by what factor?**

- **A**   10×
- **B**   0.1×
- **C**   2×

<details>
<summary>Answer and reasoning</summary>

**A**  The prefactors cancel in the ratio. The exponent changes by +ln 10, hence the tenfold increase.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/eyring) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/eyring) · [Rate & selectivity](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/kinetics) · [Oxidative addition](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/oxidative-addition)

Further reading  [LibreTexts · Eyring equation](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_%28Physical_and_Theoretical_Chemistry%29/Kinetics/06%3A_Modeling_Reaction_Kinetics/6.04%3A_Transition_State_Theory/6.4.01%3A_Eyring_equation) · [IUPAC · Transition state theory](https://goldbook.iupac.org/terms/view/T06470)

### 39 · A small barrier gap, a large product ratio

`A/B = exp[(ΔG‡B − ΔG‡A)/RT]`

For two irreversible parallel pathways from one reactant, the product ratio equals the ratio of effective first-order rate constants if there is no subsequent product exchange.

With equal prefactors at 298 K, a 5.7 kJ mol⁻¹ advantage for A gives about ten A for each B. The fraction A is therefore 10/11, about 91%.

> **Watch for**  At equilibrium the free energies of products matter. A kinetic ratio cannot simply be used as an equilibrium constant.

**If ΔG‡A stays lower and the barrier gap is held fixed, what does warming do to A/B?**

- **A**   Stay fixed
- **B**   Increase
- **C**   Approach 1

<details>
<summary>Answer and reasoning</summary>

**C**  The positive exponent shrinks as T grows. Both paths can become faster while the selectivity decreases.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/selectivity) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/selectivity) · [Rate & selectivity](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/kinetics) · [Cobalt hydroformylation](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/hydroformylation)

Further reading  [IUPAC · Transition state theory](https://goldbook.iupac.org/terms/view/T06470) · [LibreTexts · Eyring equation](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_%28Physical_and_Theoretical_Chemistry%29/Kinetics/06%3A_Modeling_Reaction_Kinetics/6.04%3A_Transition_State_Theory/6.4.01%3A_Eyring_equation) · [LibreTexts · Hydroformylation](https://chem.libretexts.org/Courses/Ripon_College/CHM_321%3A_Inorganic_Chemistry/07%3A_Organometallic_Reactions_and_Catalysis/7.03%3A_Organometallic_Catalysts/7.3.02%3A_Hydroformylation)

### 40 · How can a ligand inhibit its own catalyst?

`ML ⇄ M + L    ·    f(M) = Kd / (Kd + [L])`

Treat M as the reactive fragment with spectator ligands suppressed. If ligand loss is at rapid equilibrium and these are the only two catalyst forms, the active fraction follows from catalyst mass balance.

Kd = [M][L]/[ML]. Substitute [M]total = [M] + [ML]. At [L] = Kd, half the catalyst is M. At [L] = 9Kd only one tenth is M.

> **Watch for**  Use free ligand concentration. Rate inhibition can also come from off-cycle species or changes in catalyst lifetime.

**For [L] ≫ Kd and rate proportional to [M], what is the approximate order in free L?**

- **A**   +1
- **B**   0
- **C**   −1

<details>
<summary>Answer and reasoning</summary>

**C**  In this limit the active fraction is approximately Kd/[L]. Doubling free L nearly halves the rate at fixed total catalyst and substrate.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/ligand-rate) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/ligand-rate) · [Wilkinson Hydrogenation](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/wilkinson) · [Cobalt hydroformylation](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/hydroformylation) · [Ligand substitution](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/substitution)

Further reading  [LibreTexts · Substitution](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/14%3A_Organometallic_Reactions_and_Catalysis/14.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands/14.1.01%3A_Ligand_Dissociation_and_Substitution) · [LibreTexts · Organometallic catalysts](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/12%3A_Organometallic_Reactions_and_Catalysis/12.02%3A_Organometallic_Catalysts)

### 41 · What can a deuterium experiment establish?

`KIE = kH / kD`

Replacing H by D changes vibrational energies. A primary kinetic isotope effect can arise when the labelled bond is formed or broken in a kinetically relevant event.

With otherwise matched first-order rates of 0.12 s⁻¹ and 0.03 s⁻¹, the observed isotope effect is 4. Labelling only the β position tests a different hypothesis from labelling every H.

> **Watch for**  Pre-equilibria, competing pathways and exchange can mask or magnify the effect. A large observed ratio does not uniquely identify one turnover-limiting transition state.

**What most directly tests whether β-C–H cleavage affects the rate?**

- **A**   Compare product colours
- **B**   Change both metal and isotope
- **C**   Matched β-H and β-D rates

<details>
<summary>Answer and reasoning</summary>

**C**  Position-specific substitution controls the variable of interest. Verify that D stays at the chosen position during the measurement.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/kie) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/kie) · [β-H geometry](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/beta) · [β-Hydride elimination](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/beta-hydride) · [Isotope shift](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/isotope)

Further reading  [IUPAC · Primary isotope effect](https://goldbook.iupac.org/terms/view/P04831) · [LibreTexts · Kinetic isotope effects](https://chem.libretexts.org/Courses/Knox_College/Chem_322%3A_Physical_Chemisty_II/01%3A_Chemical_Kinetics/1.08%3A_Isotope_Effects_in_Chemical_Reactions)

### 42 · Distinguish turnover from speed

`TON = n(product)/n(catalyst)    ·    TOFₐᵥ = TON/Δt`

State the denominator and time window. Here the product forms in a one-to-one transformation, and the count is normalised to total catalyst charged. An average TOF is a rate per catalyst over the chosen interval.

A reaction produces 2.40 mmol of product from 0.020 mmol of catalyst in 30 min. TON = 120. The average frequency is 4 min⁻¹ or 240 h⁻¹.

> **Watch for**  A lifetime TON requires following deactivation. An interval average need not equal the initial rate or the intrinsic rate per active site.

**A catalyst gives 60 turnovers in 2 h. What is the average TOF?**

- **A**   60 h⁻¹
- **B**   30 h⁻¹
- **C**   120 h⁻¹

<details>
<summary>Answer and reasoning</summary>

**B**  Divide the dimensionless turnover number by elapsed time. 60/2 = 30 h⁻¹.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/turnover) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/turnover) · [Suzuki–Miyaura Coupling](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/suzuki) · [Rate & selectivity](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/kinetics)

Further reading  [LibreTexts · Catalytic turnover](https://chem.libretexts.org/Ancillary_Materials/Worksheets/Worksheets%3A_Inorganic_Chemistry/Worksheets%3A_Structure_and_Reactivity_in_Organic_Biological_and_Inorganic_Chemistry/251_Workbook/19%3A_Kineticscatalyst) · [LibreTexts · Organometallic catalysts](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/12%3A_Organometallic_Reactions_and_Catalysis/12.02%3A_Organometallic_Catalysts)

<a id="topic-cases"></a>

## 08 · Case studies

### 43 · Two metal sandwiches, opposite responses

`FeCp₂ → [FeCp₂]⁺     ·     CoCp₂ → [CoCp₂]⁺`

Each molecule loses one electron. First count the neutral molecules and locate the electron that is removed. Then ask whether oxidation creates a single occupation or empties one.

Ferrocene changes from 18e to 17e, creating an unpaired electron. Cobaltocene starts at 19e and loses its singly occupied antibonding electron to form diamagnetic 18e cobaltocenium.

> **Watch for**  Matched counts alone do not imply identical redox potentials. Ligand substitution, medium and reference electrode also matter.

**Which cation is isoelectronic with neutral ferrocene?**

- **A**   [FeCp₂]⁺
- **B**   [CoCp₂]⁺
- **C**   [NiCp₂]⁺

<details>
<summary>Answer and reasoning</summary>

**B**  Co(III) is d⁶. Two η⁵-Cp⁻ donors add 12e, reaching the same 18e count as Fe(II) in ferrocene.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/redox-pairs) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/redox-pairs) · [Ferrocene](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ferrocene) · [Ferrocenium](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ferrocenium) · [Cobaltocene](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/cobaltocene) · [Cobaltocenium](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/cobaltocenium)

Further reading  [LibreTexts · Metallocenes](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Map%3A_Inorganic_Chemistry_%28Housecroft%29/24%3A_Organometallic_chemistry-_d-block_elements/24.13%3A_Complexes_Containing_%28eta5%29-cyclopentadienyl_Ligands/24.13A%3A_Ferrocene_and_other_Metallocenes) · [LibreTexts · Electron counting](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/10%3A_Organometallic_Chemistry/10.01%3A_Organometallic_Complexes/10.1.04%3A_Electron_Counting_and_the_18_Electron_Rule)

### 44 · A CO band above free CO

`[Fe(CO)₆]²⁺   ·   ν̃(CO) ≈ 2204 cm⁻¹`

A peak above the free CO reference challenges the assumption that every metal carbonyl must show a red shift. The net force constant includes electrostatic polarisation and σ donation as well as π backbonding.

With neutral CO, Fe(II) supplies six d electrons. The six donors bring the count to 18. An electron-poor metal centre can back-donate weakly enough that other effects give a net blue shift.

> **Watch for**  Do not infer zero backbonding from a blue shift. Several contributions enter one measured frequency.

**What remains identical between [Fe(CO)₆]²⁺ and [V(CO)₆]⁻?**

- **A**   Metal oxidation state
- **B**   CO force constant
- **C**   d count and VEC

<details>
<summary>Answer and reasoning</summary>

**C**  8 − 2 and 5 − (−1) both give d⁶. The metal nuclear charge and ion charge differ, so backbonding need not match.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/nonclassical) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/nonclassical) · [Hexacarbonyliron(II)](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/feco6) · [Hexacarbonylmanganese(I)](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/mnco6-plus) · [Isotope shift](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/isotope)

Further reading  [LibreTexts · CO and phosphines](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Advanced_Inorganic_Chemistry_%28Wikibook%29/01%3A_Chapters/1.20%3A_Dative_ligands_-_CO_and_phosphines) · [LibreTexts · Ligand field theory](https://chem.libretexts.org/Workbench/Elena%27s_Book/Inorganic_Chemistry/2%3A_Ligand_Field_Theory/2.01%3A_Ligand_Field_Theory_Fundamentals)

### 45 · A longer bond or a faster substitution?

`trans influence → ground state    ·    trans effect → kinetics`

A trans influence concerns the ground-state bond opposite a ligand. The kinetic trans effect describes how a ligand changes the rate of replacing the group opposite it in a comparable series.

In Zeise’s anion compare the Pt–Cl distance opposite ethylene with the other two Pt–Cl distances. A diffraction result probes structure. To test kinetic labilisation, compare substitution rates with controlled conditions.

> **Watch for**  An elongated bond can motivate a kinetic hypothesis. It supplies neither a rate constant nor a mechanism on its own.

**Which observation directly probes the kinetic trans effect?**

- **A**   The metal group number
- **B**   One Pt–Cl distance
- **C**   Matched substitution rate constants

<details>
<summary>Answer and reasoning</summary>

**C**  Measure rates for comparable leaving groups and incoming donors while varying the trans ligand. Bond lengths instead report the ground state.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/trans-effect) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/trans-effect) · [Zeise’s salt](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/zeise) · [Ligand substitution](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/substitution) · [Rate & selectivity](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/kinetics)

Further reading  [LibreTexts · Trans effect and influence](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Organometallic_Chemistry_%28Evans%29/04%3A_Fundamentals_of_Organometallic_Chemistry/4.12%3A_The_trans_cis_Effects_and_Influences) · [LibreTexts · Alkene bonding](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Introduction_to_Organometallic_Chemistry_%28Ghosh_and_Balakrishna%29/09%3A_Complexes_of_bound_Ligands/9.01%3A_Metal_Alkene_Complexes)

### 46 · Design the carbon map of an aldehyde

`CH₃CH=CH₂ + CO + H₂ → C₄H₈O`

Three alkene carbons persist. A carbonyl ligand supplies the fourth carbon. The way the first hydride adds decides whether cobalt initially binds the terminal or internal carbon.

If Co binds the terminal carbon, the linear propyl intermediate migrates onto CO to give a butanoyl ligand. Hydrogenolysis gives butanal. The isopropyl branch leads to 2-methylpropanal.

> **Watch for**  Insertion can reverse before CO capture. The measured product ratio can therefore depend on steps beyond the first orientation choice.

**All available CO is ¹³CO. With no carbon scrambling, which position is labelled in both aldehydes?**

- **A**   All four carbons
- **B**   The formyl carbon
- **C**   An alkyl methyl group

<details>
<summary>Answer and reasoning</summary>

**B**  A coordinated CO becomes the acyl C=O. Coupling with hydride converts that same carbon into CHO.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/aldehyde) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/aldehyde) · [Cobalt hydroformylation](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/hydroformylation) · [Cobalt tetracarbonyl hydride](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/hcoco4) · [1,2-Alkene insertion](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/alkene-insertion)

Further reading  [LibreTexts · Hydroformylation](https://chem.libretexts.org/Courses/Ripon_College/CHM_321%3A_Inorganic_Chemistry/07%3A_Organometallic_Reactions_and_Catalysis/7.03%3A_Organometallic_Catalysts/7.3.02%3A_Hydroformylation) · [LibreTexts · Insertion and elimination](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Introduction_to_Organometallic_Chemistry_%28Ghosh_and_Balakrishna%29/10%253A_Reaction_Mechanisms/10.02%253A_Insertion_and_Elimination_Reactions)

### 47 · Predict the last bond before release

`Ar–Pd–NR₂  →  Ar–NR₂    |    R–Pt–SiR′₃  →  R–SiR′₃`

Identify the two X-type groups sharing the metal immediately before reductive elimination. A line formula here lists connectivity only. Coupling requires an accessible arrangement.

In Pd amination, deprotonation gives an amido ligand that couples with aryl. In classical Chalk–Harrod hydrosilylation, insertion into Pt–H leaves an alkyl and a silyl to couple.

> **Watch for**  In the modified hydrosilylation route the alkene inserts into Pt–Si. The same overall product can then arise through a different last bond.

**After insertion into Pt–Si in the modified path, which bond forms on reductive elimination?**

- **A**   Si–Si
- **B**   C–H
- **C**   C–Si

<details>
<summary>Answer and reasoning</summary>

**B**  C–Si has formed during insertion. Hydride and the new Pt-bound alkyl remain to form C–H.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/last-bond) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/last-bond) · [Buchwald–Hartwig amination](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/amination) · [Chalk–Harrod hydrosilylation](https://felixjiashengfu.github.io/orbital-lab-organometallic/#cycle/hydrosilylation) · [Reductive elimination](https://felixjiashengfu.github.io/orbital-lab-organometallic/#reaction/reductive-elimination)

Further reading  [Buchwald group · C–N coupling](https://pmc.ncbi.nlm.nih.gov/articles/PMC6939672/) · [LibreTexts · Buchwald–Hartwig amination](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Catalysis/Catalyst_Examples/Buchwald-Hartwig_Amination) · [LibreTexts · Hydrosilylation](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Catalysis/Catalyst_Examples/Hydrosilylation)

### 48 · Solve an unknown with two spectra

`Mo(CO)₄L₂   ·   4 ν̃(CO)   ·   2 δ(¹³CO)`

Assume a single static octahedral species with identical monodentate L donors. The first spectrum has four resolved CO fundamentals. The second distinguishes two equally populated CO environments.

Four allowed stretches match cis C₂ᵥ. The two site classes are the CO pair trans to L and the CO pair trans to each other. These independent observations agree without changing the 18e count.

> **Watch for**  A mixture or rapid exchange can invalidate a simple count. Inspect sample purity, resolution and the timescale of each technique.

**What would be expected for the ideal trans isomer in the same order?**

- **A**   1 IR band, 1 CO site class
- **B**   4 bands, 4 classes
- **C**   2 bands, 1 class

<details>
<summary>Answer and reasoning</summary>

**A**  Four symmetry-related equatorial CO ligands give one site class. Only the doubly degenerate Eᵤ stretch is IR active.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/isomer-evidence) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/isomer-evidence) · [CO symmetry](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/symmetry) · [cis-Mo tetracarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/mo-cis) · [trans-Mo tetracarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/mo-trans)

Further reading  [UC Davis · Stretching modes](https://chem.libretexts.org/Courses/University_of_California_Davis/Chem_124A%3A_Fundamentals_of_Inorganic_Chemistry/04%3A_Symmetry_and_Group_Theory/4.05%3A_Examples_and_Applications_of_Symmetry/4.5.05%3A_Stretching_Frequencies_and_Structure_Determination) · [LibreTexts · Carbonyl vibrations](https://chem.libretexts.org/Courses/Ursinus_College/CHEM322%3A_Inorganic_Chemistry/04%3A_Group_Theory/4.03%3A_Application_to_Vibrational_Spectroscopy/4.3.03%3A_Carbonyl_Vibrational_Modes) · [LibreTexts · CO and phosphines](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Advanced_Inorganic_Chemistry_%28Wikibook%29/01%3A_Chapters/1.20%3A_Dative_ligands_-_CO_and_phosphines)

<a id="topic-symmetry"></a>

## 09 · Orbital symmetry

### 49 · What do the two colours mean?

`ψ → −ψ     ·     |−ψ|² = |ψ|²`

Two colours distinguish signs of a real wavefunction. Changing every sign of an isolated orbital leaves all density predictions unchanged. Relative signs between interacting orbitals determine where their sum reinforces or cancels.

Select dxy and flip the overall phase. All four lobes change colour together. Their nodes and the squared angular weights remain unchanged. Now compare a sum of two orbitals with a difference in a chosen overlap region.

> **Watch for**  Positive and negative phases are not positive and negative electric charge. An angular plot omits the distance-dependent radial factor.

**If only the overall sign of one isolated real orbital is changed, what happens to its nodes?**

- **A**   They rotate 90°
- **B**   They disappear
- **C**   They stay fixed

<details>
<summary>Answer and reasoning</summary>

**C**  Every direction with ψ = 0 also has −ψ = 0. A change of sign convention cannot move a zero.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/phase) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/phase) · [3D d orbitals](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/angular) · [Orbitals and IR](https://felixjiashengfu.github.io/orbital-lab-organometallic/#orbitals)

Further reading  [LibreTexts · Orbital interference](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/03%3A_Molecular_Orbitals/3.01%3A_Formation_of_Molecular_Orbitals_From_Atomic_Orbitals) · [LibreTexts · Real d orbitals](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Quantum_Chemistry_%28Blinder%29/01%3A_Chapters/1.07%3A_Hydrogen_Atom)

### 50 · Two planes or two cones?

`dxy ∝ xy    ·    dz² ∝ 3z² − r²`

A d orbital has two angular nodes. Setting its angular function to zero gives the directions with zero amplitude. The familiar cloverleaf orbitals have nodal planes. The axial dz² orbital is different.

For dxy, x = 0 or y = 0 gives the yz and xz planes. For dz² on a unit sphere, 3z² − 1 = 0 gives z = ±1/√3. The upper cone makes an angle of about 54.7° with +z.

> **Watch for**  The equatorial ring in dz² is a lobe with opposite phase to the axial lobes. It is not a node.

**At (1, 1, 1)/√3, which d function vanishes?**

- **A**   dz²
- **B**   dxy
- **C**   dxz

<details>
<summary>Answer and reasoning</summary>

**A**  Here z² = 1/3. The axial expression vanishes, while xy and xz both equal 1/3.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/nodes) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/nodes) · [3D d orbitals](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/angular)

Further reading  [LibreTexts · Real d orbitals](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Quantum_Chemistry_%28Blinder%29/01%3A_Chapters/1.07%3A_Hydrogen_Atom)

### 51 · Fit six ligand orbitals to the metal

`Γσ(Oₕ) = A₁g + Eɡ + T₁ᵤ     ·     1 + 2 + 3 = 6`

Group the six inward-pointing ligand σ orbitals into symmetry-adapted linear combinations, or SALCs. Only metal orbitals with matching symmetry can mix with them in an undistorted octahedron.

Adding all six ligand functions with equal inward phase gives A₁g and matches metal s. Differences across opposite ligands give T₁ᵤ and match p. The remaining pair has Eɡ symmetry and matches dz² and dx²−y².

> **Watch for**  Matching symmetry permits mixing. Orbital energies and spatial overlap determine how large the mixing becomes.

**Which metal d set lacks a partner among the six ligand σ SALCs?**

- **A**   eɡ
- **B**   t₂g
- **C**   Both sets

<details>
<summary>Answer and reasoning</summary>

**B**  The ligand σ representation contains no T₂g. In this σ-only model dxy, dxz and dyz remain nonbonding.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/salc) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/salc) · [3D d orbitals](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/angular) · [Chromium hexacarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/crco6)

Further reading  [LibreTexts · Octahedral σ combinations](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Principles_of_Inorganic_Chemistry_II_%28Nocera%29/01%3A_Chapters/1.12%3A_Octahedral_ML_Sigma_Complexes) · [LibreTexts · Coordination bonding](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/07%3A_Coordination_Chemistry_II_-_Bonding/7.01%3A_Theories_of_Electronic_Structure)

### 52 · Derive the octahedral splitting

`Eᵢ = wσ eσ + wπ eπ    ·    Δₒ = 3eσ − 4eπ`

The angular overlap model adds contributions from equivalent ligand directions. A donor along z makes a unit σ contribution to dz² and one π contribution to each of dxz and dyz.

For dz² the two axial σ weights are each 1. Each equatorial ligand adds (−½)². The total is 3. For dxy the four x and y donors each add one π weight, giving 4. Subtract to find Δₒ.

> **Watch for**  The table uses the unperturbed d orbitals as zero. A barycentre diagram subtracts the mean energy of all five levels.

**For eπ = −0.25 eσ, what is Δₒ in units of eσ?**

- **A**   4
- **B**   2
- **C**   3

<details>
<summary>Answer and reasoning</summary>

**A**  3 − 4(−0.25) = 4. The negative π contribution lowers t₂g and increases the gap.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/aom) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/aom) · [3D d orbitals](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/angular) · [Ligand field](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/field)

Further reading  [LibreTexts · Angular overlap parameters](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/10%3A_Coordination_Chemistry_II_-_Bonding/10.04%3A_Angular_Overlap/10.4.05%3A_The_Magnitude_of_Parameters_e_e_and) · [LibreTexts · σ interactions in AOM](https://chem.libretexts.org/Courses/Barry_University/CHE360%3A_Inorganic_Chemistry/09%3A_Coordination_Chemistry_II-_Bonding/9.12%3A_Sigma_Bonding_in_the_Angular_Overlap_Model)

### 53 · Recover the four-ninths rule

`Δₜ / Δₒ ≈ (4eσ/3) / (3eσ) = 4/9`

Put tetrahedral donors along four alternating cube diagonals. Each has x² = y² = z² = 1/3 on the unit sphere. Both e functions vanish along these directions.

For dxy the squared σ amplitude is (√3 xy)² = 1/3 per ligand. Four ligands give 4/3. The same result holds for dxz and dyz. Compare 3 for the upper octahedral pair.

> **Watch for**  The ratio requires equal σ parameters and negligible π effects. It is not a universal ratio between two unrelated complexes.

**What is the σ-only wσ for dx²−y² in the tetrahedral model?**

- **A**   0
- **B**   1
- **C**   4/3

<details>
<summary>Answer and reasoning</summary>

**A**  On every donor direction x² − y² is zero. Squaring and summing cannot change that.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/tetra-ratio) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/tetra-ratio) · [3D d orbitals](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/angular) · [Tetrachloridonickelate(II)](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ni-cl4)

Further reading  [LibreTexts · σ interactions in AOM](https://chem.libretexts.org/Courses/Barry_University/CHE360%3A_Inorganic_Chemistry/09%3A_Coordination_Chemistry_II-_Bonding/9.12%3A_Sigma_Bonding_in_the_Angular_Overlap_Model) · [OpenStax · Spectroscopy and magnetism](https://openstax.org/books/chemistry-atoms-first-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds)

### 54 · Why do π acceptors enlarge Δₒ?

`π donor → eπ > 0     ·     π acceptor → eπ < 0`

A filled ligand π orbital can push a higher, metal-rich t₂g combination up through antibonding mixing. A higher empty ligand π\* orbital can instead stabilise the metal-rich combination below it.

Hold eσ fixed and move eπ/eσ from +0.25 to −0.25. In the octahedral model Δₒ rises from 2eσ to 4eσ. Inspect the t₂g rows to see which orbitals move.

> **Watch for**  Changing the ligand in a real complex can change σ bonding, bond length and π interactions together. The slider isolates only one parameter.

**At fixed eσ, what does a stronger positive eπ do to the octahedral gap?**

- **A**   No change
- **B**   Enlarges it
- **C**   Narrows it

<details>
<summary>Answer and reasoning</summary>

**C**  In Δₒ = 3eσ − 4eπ the positive donor contribution raises t₂g relative to eɡ.

</details>

[Try it online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/pi-sign) · [Paired AI case](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/pi-sign) · [3D d orbitals](https://felixjiashengfu.github.io/orbital-lab-organometallic/#experiment/angular) · [Orbitals and IR](https://felixjiashengfu.github.io/orbital-lab-organometallic/#orbitals) · [Hexacyanidoferrate(II)](https://felixjiashengfu.github.io/orbital-lab-organometallic/#complex/ferrocyanide)

Further reading  [LibreTexts · Angular overlap parameters](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_%28LibreTexts%29/10%3A_Coordination_Chemistry_II_-_Bonding/10.04%3A_Angular_Overlap/10.4.05%3A_The_Magnitude_of_Parameters_e_e_and) · [LibreTexts · Coordination bonding](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_%28Landskron%29/07%3A_Coordination_Chemistry_II_-_Bonding/7.01%3A_Theories_of_Electronic_Structure) · [LibreTexts · Ligand field theory](https://chem.libretexts.org/Workbench/Elena%27s_Book/Inorganic_Chemistry/2%3A_Ligand_Field_Theory/2.01%3A_Ligand_Field_Theory_Fundamentals)

<a id="practice"></a>

## 10 · Electron counting practice

Find the valence electron count at each indicated metal. Check your arithmetic with both the ionic and neutral methods.

[Counting sandbox](https://felixjiashengfu.github.io/orbital-lab-organometallic/#counting)

### 01 · Titanocene dichloride

`Ti(η⁵-C₅H₅)₂Cl₂`　12e · 14e · 16e · 18e

<details>
<summary>Hint</summary>

Ti is Group 4. Each η⁵-Cp⁻ gives 6e (ionic) and each Cl⁻ gives 2e.

</details>

<details>
<summary>Solution</summary>

**16e**  Ionic: Ti(+IV) d⁰ (0e) + 2×Cp⁻ (12e) + 2×Cl⁻ (4e) = 16e⁻. Neutral: Ti(4) + 2×Cp(10) + 2×Cl(2) = 16e⁻.

</details>

### 02 · Zeise’s salt anion

`[PtCl₃(η²-C₂H₄)]⁻`　14e · 16e · 18e · 20e

<details>
<summary>Hint</summary>

Pt is Group 10. Remember the −1 overall charge!

</details>

<details>
<summary>Solution</summary>

**16e**  Ionic: Pt(+II) d⁸ (8e) + 3×Cl⁻ (6e) + C₂H₄ (2e) = 16e⁻. Neutral: Pt(10) + 1(charge) + 3×Cl(3) + C₂H₄(2) = 16e⁻.

</details>

### 03 · Dimanganese decacarbonyl

`Mn₂(CO)₁₀ (per Mn)`　16e · 17e · 18e · 19e

<details>
<summary>Hint</summary>

Mn is Group 7, with 5 terminal COs plus one Mn–Mn single bond.

</details>

<details>
<summary>Solution</summary>

**18e**  Mn(0) d⁷ (7e) + 5×CO (10e) + 1 Mn–Mn bond (1e per Mn) = 18e⁻.

</details>

### 04 · Schrock Mo alkylidene

`Mo(=CHtBu)(=NAr)(OR)₂`　12e · 14e · 16e · 18e

<details>
<summary>Hint</summary>

Mo is Group 6. Linear imido (≡NAr) donates 4e neutral / 6e ionic (X₂L); =CHR is 2e neutral / 4e ionic (X₂).

</details>

<details>
<summary>Solution</summary>

**14e**  Ionic: Mo(+VI) d⁰ (0e) + =CHR²⁻ (4e) + ≡NAr²⁻ (6e) + 2×OR⁻ (4e) = 14e⁻. Neutral: 6 + 2 + 4 + 2 = 14e⁻.

</details>

### 05 · Neutral Cobaltocene

`Co(η⁵-C₅H₅)₂ (neutral!)`　16e · 17e · 18e · 19e

<details>
<summary>Hint</summary>

Co is Group 9 (one right of Fe). What happens when you replace Fe in ferrocene with neutral Co?

</details>

<details>
<summary>Solution</summary>

**19e**  Co(+II) d⁷ (7e) + 2×Cp⁻ (12e) = 19e⁻! That extra electron in e₁g\* explains why cobaltocene is a strong 1e reductant.

</details>

### 06 · Vaska’s complex

`trans-IrCl(CO)(PPh₃)₂`　14e · 16e · 18e · 20e

<details>
<summary>Hint</summary>

Ir is Group 9. Cl is X-type; CO and both PPh₃ are neutral L-type.

</details>

<details>
<summary>Solution</summary>

**16e**  Ionic: Ir(+I) d⁸ (8e) + Cl⁻ (2e) + CO (2e) + 2×PPh₃ (4e) = 16e⁻. Ready for oxidative addition to 18e!

</details>

### 07 · Vanadium hexacarbonyl

`V(CO)₆ (neutral)`　16e · 17e · 18e · 19e

<details>
<summary>Hint</summary>

V is Group 5, and six CO ligands each give 2e. Is this an even number?

</details>

<details>
<summary>Solution</summary>

**17e**  V(0) d⁵ (5e) + 6×CO (12e) = 17e⁻. A rare stable 17e metalloradical: it is too crowded to dimerize, so it is readily reduced to 18e [V(CO)₆]⁻.

</details>

### 08 · Ferrocenium cation

`[Fe(η⁵-C₅H₅)₂]⁺`　16e · 17e · 18e · 19e

<details>
<summary>Hint</summary>

Start from 18e ferrocene and remove one electron (the +1 charge).

</details>

<details>
<summary>Solution</summary>

**17e**  Ionic: Fe(+III) d⁵ (5e) + 2×Cp⁻ (12e) = 17e⁻. The reversible Fc⁺/Fc couple is the standard internal reference in non-aqueous electrochemistry.

</details>

### 09 · (Benzene)chromium tricarbonyl

`Cr(η⁶-C₆H₆)(CO)₃`　16e · 17e · 18e · 20e

<details>
<summary>Hint</summary>

η⁶-Benzene is a neutral L₃ donor (6e); each CO is L (2e).

</details>

<details>
<summary>Solution</summary>

**18e**  Cr(0) d⁶ (6e) + η⁶-C₆H₆ (6e) + 3×CO (6e) = 18e⁻. The Cr(CO)₃ unit withdraws electron density so the ring can undergo nucleophilic aromatic substitution.

</details>

### 10 · Monsanto catalyst anion

`cis-[Rh(CO)₂I₂]⁻`　14e · 16e · 17e · 18e

<details>
<summary>Hint</summary>

Rh is Group 9; two I⁻ are X-type and the complex carries a −1 charge.

</details>

<details>
<summary>Solution</summary>

**16e**  Ionic: Rh(+I) d⁸ (8e) + 2×CO (4e) + 2×I⁻ (4e) = 16e⁻. Neutral: 9 + 1 (charge) + 4 + 2 = 16e⁻. Square-planar and nucleophilic toward CH₃I.

</details>

### 11 · Dicobalt octacarbonyl

`Co₂(CO)₆(μ-CO)₂ (per Co)`　16e · 17e · 18e · 19e

<details>
<summary>Hint</summary>

Each Co has 3 terminal COs, shares 2 bridging COs (1e to each Co), and one Co–Co bond.

</details>

<details>
<summary>Solution</summary>

**18e**  Co(0) d⁹ (9e) + 3×CO (6e) + 2×μ-CO (2e) + Co–Co (1e) = 18e⁻ per Co.

</details>

### 12 · Hexacarbonyltitanate(2−)

`[Ti(CO)₆]²⁻`　14e · 16e · 18e · 20e

<details>
<summary>Hint</summary>

Ti is Group 4, but the 2− charge adds two electrons.

</details>

<details>
<summary>Solution</summary>

**18e**  Ti(−II) d⁶ (6e) + 6×CO (12e) = 18e⁻. Isoelectronic with Cr(CO)₆, but the very electron-rich Ti pushes ν(CO) down to ≈1748 cm⁻¹.

</details>

### 13 · Cymantrene

`(η⁵-C₅H₅)Mn(CO)₃`　16e · 17e · 18e · 19e

<details>
<summary>Hint</summary>

Mn is Group 7; Cp is L₂X (5e neutral, or Cp⁻ 6e ionic).

</details>

<details>
<summary>Solution</summary>

**18e**  Ionic: Mn(+I) d⁶ (6e) + Cp⁻ (6e) + 3×CO (6e) = 18e⁻. Neutral: 7 + 5 + 6 = 18e⁻. A classic three-legged piano stool.

</details>

### 14 · Kaminsky polymerization cation

`[Cp₂ZrMe]⁺`　12e · 14e · 16e · 18e

<details>
<summary>Hint</summary>

Zr is Group 4; Cp and Me are both anionic in the ionic method, and the complex is +1.

</details>

<details>
<summary>Solution</summary>

**14e**  Ionic: Zr(+IV) d⁰ (0e) + 2×Cp⁻ (12e) + CH₃⁻ (2e) = 14e⁻. This highly electrophilic, unsaturated cation (made by MAO activation of Cp₂ZrCl₂) polymerizes alkenes.

</details>

### 15 · Nickelocene

`Ni(η⁵-C₅H₅)₂`　16e · 18e · 19e · 20e

<details>
<summary>Hint</summary>

Do not stop counting at 18. Assign each Cp a −1 charge.

</details>

<details>
<summary>Solution</summary>

**20e**  Ni(II) d⁸ + 12 = 20e. The two highest electrons occupy different orbitals in a degenerate pair.

</details>

### 16 · A high-spin ion

`[Fe(H₂O)₆]²⁺`　12e · 14e · 16e · 18e

<details>
<summary>Hint</summary>

Water is an L donor. Spin changes the distribution of d electrons.

</details>

<details>
<summary>Solution</summary>

**18e**  Fe(II) d⁶ + 6 × 2 = 18e. Four electrons are unpaired in this weak-field example.

</details>

### 17 · Elongated octahedron

`[Cu(H₂O)₆]²⁺`　17e · 18e · 19e · 21e

<details>
<summary>Hint</summary>

Count all six waters in this model, including the two distant axial donors.

</details>

<details>
<summary>Solution</summary>

**21e**  Cu(II) d⁹ + 12 = 21e. The large count warns against applying a carbonyl stability rule to a weak-field ion.

</details>

### 18 · Three chelating ligands

`[Cr(κ²-en)₃]³⁺`　9e · 12e · 15e · 18e

<details>
<summary>Hint</summary>

en is ethylenediamine. Count both N donors.

</details>

<details>
<summary>Solution</summary>

**15e**  Cr(III) d³ + 3 × 4 = 15e. Three ligand molecules give six metal–N contacts.

</details>

### 19 · Tris(bipyridine)ruthenium

`[Ru(bpy)₃]²⁺`　12e · 16e · 18e · 20e

<details>
<summary>Hint</summary>

Treat each bipyridine as a neutral L₂ chelate in the ground state.

</details>

<details>
<summary>Solution</summary>

**18e**  Ru(II) d⁶ + 3 × 4 = 18e. The neutral method gives 8 + 12 − 2.

</details>

### 20 · Butadiene iron tricarbonyl

`(η⁴-C₄H₆)Fe(CO)₃`　14e · 16e · 18e · 20e

<details>
<summary>Hint</summary>

The neutral conjugated diene uses both π bonds.

</details>

<details>
<summary>Solution</summary>

**18e**  Fe(0) d⁸ + η⁴-diene (4) + 3 CO (6) = 18e. Binding only one double bond would give 16e.

</details>

### 21 · Allylpalladium

`(η³-C₃H₅)PdCl(PPh₃)`　12e · 14e · 16e · 18e

<details>
<summary>Hint</summary>

η³-Allyl is LX. It carries only one negative charge.

</details>

<details>
<summary>Solution</summary>

**16e**  Pd(II) d⁸ + allyl (4) + Cl⁻ (2) + phosphine (2) = 16e. The neutral sum is 10 + 3 + 1 + 2.

</details>

### 22 · Nitroprusside, linear NO limit

`[Fe(CN)₅(NO)]²⁻`　16e · 17e · 18e · 20e

<details>
<summary>Hint</summary>

Use NO⁺ in the ionic method and 3e for neutral NO.

</details>

<details>
<summary>Solution</summary>

**18e**  Ligand charge −5 + 1 = −4 gives Fe(II). The sum is 6 + 10 + 2 = 18e, also 8 + 5 + 3 + 2.

</details>

### 23 · Linear cobalt nitrosyl

`Co(CO)₃(NO)`　15e · 16e · 17e · 18e

<details>
<summary>Hint</summary>

Assign linear NO the formal +1 charge. Allow a negative metal oxidation state.

</details>

<details>
<summary>Solution</summary>

**18e**  Co(−I) d¹⁰ + 6 + 2 = 18e. Neutral counting gives 9 + 6 + 3. These are formal assignments.

</details>

### 24 · Kubas dihydrogen complex

`W(CO)₃(PCy₃)₂(η²-H₂)`　14e · 16e · 18e · 20e

<details>
<summary>Hint</summary>

An intact H₂ molecule is one L donor.

</details>

<details>
<summary>Solution</summary>

**18e**  W(0) d⁶ + 3 CO (6) + two phosphines (4) + H₂ (2) = 18e. Cleaving H₂ to two hydrides would change OS but preserve the total.

</details>

### 25 · Ring slip before donor capture

`(η³-C₅H₅)Rh(CO)₂`　14e · 15e · 16e · 18e

<details>
<summary>Hint</summary>

Count the hypothetical slipped fragment before L binds.

</details>

<details>
<summary>Solution</summary>

**16e**  Rh(I) d⁸ + η³-Cp⁻ (4) + 2 CO (4) = 16e. Binding L restores 18e with the ring still slipped.

</details>

### 26 · Acyl after methyl migration

`Mn(κ¹-C(O)Me)(CO)₄`　14e · 16e · 17e · 18e

<details>
<summary>Hint</summary>

Only carbon of the acyl binds in this limiting structure.

</details>

<details>
<summary>Solution</summary>

**16e**  Mn(I) d⁶ + acyl (2) + 4 CO (8) = 16e. The inserted CO is already part of the acyl group.

</details>

### 27 · Pd amido intermediate, L = PR₃

`LPd(Ar)(NR₂)`　12e · 14e · 16e · 18e

<details>
<summary>Hint</summary>

Use the σ-only X limit for NR₂⁻. Count just one phosphine.

</details>

<details>
<summary>Solution</summary>

**14e**  Pd(II) d⁸ + 2 + 2 + 2 = 14e. C–N reductive elimination formally returns 12e LPd(0).

</details>

### 28 · Pt after Si–H activation

`PtH(SiR₃)(PR₃)₂`　12e · 14e · 16e · 18e

<details>
<summary>Hint</summary>

Both H and silyl are X ligands.

</details>

<details>
<summary>Solution</summary>

**16e**  Pt(II) d⁸ + H⁻ (2) + SiR₃⁻ (2) + two phosphines (4) = 16e. Binding an alkene would raise this to 18e.

</details>

### 29 · Hydroformylation fragment

`HCo(CO)₃`　15e · 16e · 17e · 18e

<details>
<summary>Hint</summary>

Start with HCo(CO)₄ and remove a neutral donor.

</details>

<details>
<summary>Solution</summary>

**16e**  Co(I) d⁸ + H⁻ (2) + three CO (6) = 16e. CO loss opens a site without reducing cobalt.

</details>

### 30 · Linear gold(I)

`AuCl(PPh₃)`　12e · 14e · 16e · 18e

<details>
<summary>Hint</summary>

Gold is in group 11. The +I state is d¹⁰.

</details>

<details>
<summary>Solution</summary>

**14e**  Au(I) d¹⁰ + two 2e donors = 14e. Linear two-coordinate Au(I) is a common limit for a filled d shell.

</details>
