# Orbital Lab · AI for organometallic chemistry

[中文版](./ai-guide.zh.md) · [Chemistry workbook](./study-guide.en.md) · [Interactive AI labs](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai)

Nine experiments pair with the nine chemistry topics. Predict what should change before trying a control. Compare against the worked checkpoint, then use the six cases in each chapter to test the limits of the method.

The bonding and coverage labs use computed properties from [tmQM 2024](https://github.com/uiocompcat/tmQM/tree/ece824419c9006fe66436daf233822b75533b82f). Other exercises use the lab’s formal counts, idealised patterns, analytic functions or synthetic data. All models run locally. See [sampling, evaluation and reproducibility](./ai-methods.md).

## Contents

- [01 · Formal counting × Linear regression](#lab-count)
- [02 · Fields & spin × Decision tree](#lab-field)
- [03 · Metal–ligand bonds × Neighbours & neural nets](#lab-bond)
- [04 · Spectral evidence × Bayesian inference](#lab-spectra)
- [05 · Elementary steps × Reaction fingerprints](#lab-steps)
- [06 · Catalytic cycles × Bayesian optimisation](#lab-cycles)
- [07 · Kinetics × Physics-guided learning](#lab-rates)
- [08 · Case studies × Conformal prediction](#lab-cases)
- [09 · Orbital symmetry × Symmetry-aware features](#lab-symmetry)

<a id="lab-count"></a>

## 01 · Formal counting × Linear regression

**Can a model rediscover electron counting?**

[Try this experiment](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/count) · 40 atlas entries · formal labels

Start with ligand count. Add neutral donations D, then include net charge Q and metal–metal bonds B. Watch the error and the fitted signs.

`ŷ = b + w₁g + w₂D + w₃Q + w₄B`

Fit a straight-line model with one weight per input. For each prediction, remove all entries sharing the target’s full (g,D,Q,B) tuple. The chart combines these out-of-group predictions. The chosen example has its own training set and coefficients.

A learned coefficient near −1 for Q has a bookkeeping explanation. A positive ion has fewer electrons. If a graph model must infer D too, it first needs a way to recognise hapticity, bridging and the metal centre.

> **Scope**  The labels come from the same formal convention as the inputs. Near-zero error checks representability. It says nothing about stability, spin or synthetic feasibility.

**Reproduce the result**  Which missing input matters most? Record MAE for the three input sets in order.

<details>
<summary>Expected result and reasoning</summary>

Across the 40 held-out predictions, MAE falls from 1.073e to 0.617e to nearly zero. A ligand count treats CO and a Cp ring alike. Donation fixes that difference. Adding charge and metal–metal bonds completes the formal arithmetic. A perfect fit here tells you nothing about a complex’s lifetime.

</details>

**Key concepts**

- **Features and labels**  Features are the inputs. The label is the answer used for learning. Here g and D are features and the formal electron count is the label.
- **Regression weights**  Holding the other inputs fixed, a unit increase in charge changes the prediction by the coefficient of Q. A fitted value of −1 means one fewer electron.
- **Group holdout**  Train on one set of examples and score on unseen examples. If two isomers have identical formal inputs, removing both makes copying their shared label harder.

Further reading  [Linear models · least squares](https://scikit-learn.org/stable/modules/linear_model.html) · [Model evaluation pitfalls](https://scikit-learn.org/stable/common_pitfalls) · [Group-wise cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html) · [Gilmer et al. · neural message passing](https://arxiv.org/abs/1704.01212)

<a id="case-charge"></a>

### 01 · Define the model’s boundary

[Chemistry · Where does the charge go?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/charge) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/charge)

Your input file stores K[PtCl₃(C₂H₄)]·H₂O as a neutral crystal. The target is the local electron count at Pt. The network currently pools all atoms and uses Q = 0.

**Which representation fixes the mismatch?**

- **A**   Add K as a donor
- **B**   Keep the crystal and double its weight
- **C**   Use the coordination anion, Q = −1

<details>
<summary>Answer and reasoning</summary>

**C**  The target belongs to the Pt fragment. Removing counterions and lattice water preserves its ligand set. In neutral counting the anion supplies the missing +1e correction.

</details>

<a id="case-methods"></a>

### 02 · Spot a circular benchmark

[Chemistry · Why do the two methods agree?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/methods) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/methods)

A student predicts the ionic VEC using the converged neutral VEC as a feature. Cross-validation gives zero error for all 40 complexes.

**What should be removed before testing feature learning?**

- **A**   All charged complexes
- **B**   The equivalent neutral total
- **C**   The metal group

<details>
<summary>Answer and reasoning</summary>

**B**  Both totals encode the same target. A held-out split cannot repair a feature that already contains the answer. Retain independently available inputs and keep both totals as unit-test references.

</details>

<a id="case-notation"></a>

### 03 · Encode a bridge in a graph

[Chemistry · Read η, κ and μ separately](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/notation) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/notation)

A graph generator copies each μ₂-CO in Co₂(CO)₈ into two separate terminal CO nodes. The model then sees ten carbonyls.

**Which change preserves composition and connectivity?**

- **A**   One CO linked to two Co centres
- **B**   Delete both bridges
- **C**   Double every Co weight

<details>
<summary>Answer and reasoning</summary>

**A**  One shared node or a multi-centre edge preserves eight ligands. A neighbourhood aggregation can then distinguish terminal from bridging coordination.

</details>

<a id="case-cbc"></a>

### 04 · Same formula, different binding mode

[Chemistry · From a binding mode to L and X](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/cbc) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/cbc)

A ligand embedding uses elemental composition alone. It maps η⁵-Cp and η³-Cp to the same vector, even when a ring-slip step changes donation by two electrons.

**Which input separates the two states without supplying the answer?**

- **A**   The coordinated atom set
- **B**   Molecular mass
- **C**   Atom order in the file

<details>
<summary>Answer and reasoning</summary>

**A**  The two structures have the same atoms and formal ligand charge. Explicit contacts or a hapticity annotation encode the missing geometry.

</details>

<a id="case-limits"></a>

### 05 · Choose a target before fitting

[Chemistry · When is 16e a sensible endpoint?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/limits) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/limits)

A model reproduces 16e for both [NiCl₄]²⁻ and [Ni(CN)₄]²⁻. Its author proposes predicting magnetic behaviour from that output alone.

**What supervision would address the new task?**

- **A**   Spin or magnetic labels plus geometry
- **B**   Only 18e training examples
- **C**   More decimal places in VEC

<details>
<summary>Answer and reasoning</summary>

**A**  A 16e descriptor aliases two different spin arrangements. Geometry and ligand field carry information the count discarded. A magnetic prediction requires its own reference labels.

</details>

<a id="case-bridges"></a>

### 06 · Split by parent cluster

[Chemistry · Count one metal at a time](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/bridges) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/bridges)

A table contains one row per Mn centre of Mn₂(CO)₁₀. One centre appears in training and the other is held out as an independent test.

**How should the split change?**

- **A**   Keep the entire dimer in one fold
- **B**   Remove the Mn–Mn bond
- **C**   Shuffle the two labels

<details>
<summary>Answer and reasoning</summary>

**A**  Two sites in one dimer share geometry and can be symmetry equivalent. Grouping by parent avoids testing on a disguised copy of a training site.

</details>

<a id="lab-field"></a>

## 02 · Fields & spin × Decision tree

**Which feature separates high and low spin?**

[Try this experiment](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/field) · Synthetic octahedral d⁴–d⁷ grid

Choose d count alone, then allow Δₒ/P. Remove the strong-field training examples and see what happens to a strong-field query.

`Gini = 1 − p² − (1−p)²`

A one-split tree tries thresholds between neighbouring training values. It chooses the largest drop in weighted Gini impurity. A leaf votes from its training examples, abstaining on a tie. The grid reserves separate ratios for testing.

In real spin-state prediction, Δₒ/P is rarely known in advance. Molecular descriptors or graph networks can target a signed energy difference between spin states. Record the geometry, functional, charge and multiplicity used for both calculations.

> **Scope**  Here Δₒ/P itself generates the labels. A pure leaf need not be reliable outside the training range. At equality the simplified model has no preference. Temperature-driven crossover is outside this exercise.

**Reproduce the result**  For d⁶ at Δₒ/P = 1.30, compare d alone, the ratio, then the ratio with weak-field training only.

<details>
<summary>Expected result and reasoning</summary>

With both classes present, each d count is tied. The tree abstains on all 32 test rows. The ratio separates them at 1 and gives 32 correct. Weak-field training has only one class. Its high-spin answer is wrong for this query and correct for just 16 of 32. A unanimous vote can fail outside the training range.

</details>

**Key concepts**

- **Classification**  A class is a discrete answer such as high or low spin. A decision stump uses a single yes-or-no question to split training records into two leaves.
- **Gini impurity**  Let p be the low-spin fraction in a leaf. At p = 0.5 the impurity is 0.5. With only one class it is zero. A useful split reduces the size-weighted impurity.
- **Abstention**  A tied leaf gives no prediction here. Count those rows too. One correct prediction and 31 abstentions would cover only 1/32 of the test grid.

Further reading  [Classification trees · Gini impurity](https://scikit-learn.org/stable/modules/generated/sklearn.tree.DecisionTreeClassifier.html) · [Spin splitting with neural networks](https://arxiv.org/abs/1702.05771) · [Regression and classification metrics](https://scikit-learn.org/stable/modules/model_evaluation.html)

<a id="case-octahedral"></a>

### 07 · When a descriptor is enough

[Chemistry · Why do three d orbitals sit lower?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/octahedral) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/octahedral)

A spin classifier was trained only on octahedral d⁴–d⁷. It outputs high spin for a normal octahedral Cr(III) d³ ion.

**What response best respects the training domain?**

- **A**   Declare a spin transition
- **B**   Call it low spin instead
- **C**   Flag it and give t₂g³ by filling

<details>
<summary>Answer and reasoning</summary>

**C**  The three lower orbitals can each hold one electron. No high/low competition is needed in the simple d³ case. A domain check should precede classification.

</details>

<a id="case-spin"></a>

### 08 · A confident wrong answer

[Chemistry · Same d⁶, different magnets](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/spin) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/spin)

Train only below Δₒ/P = 1. A test ion has d⁶ and ratio 1.30. Every training label in the responding leaf is high spin.

**What does a 100% high-spin vote establish?**

- **A**   The leaf had only high-spin examples
- **B**   The true probability is 100%
- **C**   The reference rule has failed

<details>
<summary>Answer and reasoning</summary>

**A**  At 1.30 the reference has low spin. The vote reports training composition. With no strong-field observations the tree cannot learn the crossover.

</details>

<a id="case-cfse"></a>

### 09 · Recover the sign of an energy difference

[Chemistry · What does the CFSE actually measure?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/cfse) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/cfse)

A regression target is ΔE = E(LS) − E(HS). Half the source tables report the reverse convention and have been concatenated without conversion.

**What is the first correction?**

- **A**   Increase tree depth
- **B**   Use absolute errors as new energies
- **C**   Align sign, units and state identities

<details>
<summary>Answer and reasoning</summary>

**C**  With this convention a negative ΔE favours low spin. Reversing the convention reverses the label. Taking absolute values erases the preferred state.

</details>

<a id="case-tetra"></a>

### 10 · A geometry shift at fixed d count

[Chemistry · Invert the splitting in a tetrahedron](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/tetra) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/tetra)

A model trained on octahedral ions receives tetrahedral inputs whose ligand field is recorded in units of Δₜ. Its feature is simply called gap.

**What belongs in the feature schema?**

- **A**   Geometry, level ordering and energy unit
- **B**   A constant factor for all metals
- **C**   Only the colour of the salt

<details>
<summary>Answer and reasoning</summary>

**A**  The lower set changes from three orbitals to two. The 4/9 approximation requires matched ligand parameters and cannot align arbitrary examples.

</details>

<a id="case-magnetism"></a>

### 11 · Keep measured and ideal moments separate

[Chemistry · Convert spins to a magnetic moment](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/magnetism) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/magnetism)

A dataset mixes measured μeff with values generated from √[u(u+2)] for the same compounds. The task is to predict measurements.

**Which evaluation is most informative?**

- **A**   Hold out compounds with measured moments
- **B**   Discard technique and temperature
- **C**   Copy both values to every fold

<details>
<summary>Answer and reasoning</summary>

**A**  Store provenance and conditions, then compare held-out experimental errors to the spin-only baseline. The gap may include orbital and coupling contributions.

</details>

<a id="case-jt"></a>

### 12 · A distortion erased by averaging

[Chemistry · Why are two Cu–O contacts longer?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/jt) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/jt)

Four short and two long Cu–O distances have the same average as six equal distances in a second structure. A model receives only the mean.

**Which extra descriptor resolves this example?**

- **A**   Total oxygen count
- **B**   Distance spread or sorted distances
- **C**   Mean distance in pm instead of Å

<details>
<summary>Answer and reasoning</summary>

**B**  The equal-distance structure has zero spread. An invariant list of all six distances preserves the 4 + 2 signature without depending on atom order.

</details>

<a id="lab-bond"></a>

## 03 · Metal–ligand bonds × Neighbours & neural nets

**What makes two metal environments similar?**

[Try this experiment](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/bond) · tmQM 2024 · 1,440 computed complexes

Choose a test metal and target. Compare a model using only group, period and charge with one that also sees local geometry. Inspect a neighbour, or train the neural net to epochs 30 and 120. Compare both errors on the Fe gap task.

`d² = Σⱼ [(xⱼ − x′ⱼ)/sⱼ]²     ŷ = mean(y neighbours)`

Compute feature scales on training rows only. Give equal weight to the k closest training entries, including ties at the boundary. The baseline always predicts the training mean. The neural net fits standardised labels with 12 tanh hidden units and one linear output. Backpropagation computes the loss gradients. Full-batch Adam updates weights at learning rate 0.02. Each model is scored on the same 24 rows.

The labels are the natural charge at the metal and the DFT HOMO–LUMO orbital gap. Neighbour counts and distances are compact descriptors. A message-passing network could encode longer paths, ligand identity and geometric relations lost by this representation.

> **Scope**  The data use GFN2-xTB geometries and closed-shell singlet TPSSh-D3BJ/def2-SVP properties. The four nearest non-H atoms need not all be bonded. Natural charge differs from formal oxidation state. The orbital gap is not an optical excitation energy.

**Reproduce the result**  Use Fe, HOMO–LUMO gap, all distances and Fe in training. Train the network to epochs 30 and 120. Does the smaller training error transfer?

<details>
<summary>Expected result and reasoning</summary>

Training RMSE falls from 0.712 to 0.612 eV. Test RMSE rises from 0.633 to 0.676 eV on the same 24 rows. The extra updates fit the training examples better without improving this test. To select the stopping epoch in a study, first reserve a validation set, then use untouched test rows once.

</details>

**Key concepts**

- **Standardisation and kNN**  Divide each feature difference by its training standard deviation. The k nearest training complexes then vote by averaging their labels. A small geometric distance in Å and a small distance in this feature space have different meanings.
- **Epochs and backpropagation**  An epoch uses every training row once. In this small network, backpropagation computes how each weight affects mean squared error. Adam uses these gradients for one update per epoch.
- **MAE, RMSE and bias**  For errors of −1 and +3 eV, the mean absolute error is 2 eV, the root mean square error is √5 eV and mean signed error is +1 eV. Squaring gives a large miss more weight. Positive bias means overprediction on average.

Further reading  [tmQM 2024 · data and methods](https://github.com/uiocompcat/tmQM/tree/ece824419c9006fe66436daf233822b75533b82f) · [Balcells & Skjelstad · original tmQM](https://doi.org/10.1021/acs.jcim.0c01041) · [Nearest neighbours](https://scikit-learn.org/stable/modules/neighbors.html) · [Supervised neural networks](https://scikit-learn.org/stable/modules/neural_networks_supervised.html) · [Kingma & Ba · Adam](https://arxiv.org/abs/1412.6980) · [Gilmer et al. · neural message passing](https://arxiv.org/abs/1704.01212) · [NIST · energy equivalents](https://physics.nist.gov/cuu/Constants/factorlist.html)

<a id="case-dcd"></a>

### 13 · Teach a graph about side-on binding

[Chemistry · Two arrows in the alkene bond](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/dcd) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/dcd)

A representation of Zeise’s ion connects Pt only to one ethylene carbon. The model confuses a symmetric η² interaction with a localised Pt–C σ bond.

**Which input better represents the interaction?**

- **A**   Alphabetically first carbon
- **B**   Total electron count alone
- **C**   Both Pt···C contacts and the C=C unit

<details>
<summary>Answer and reasoning</summary>

**C**  Represent both contacts and preserve the alkene bond. Geometry-aware features can additionally describe the side-on orientation. A contact does not have to be labelled as a full single bond.

</details>

<a id="case-carbonyl"></a>

### 14 · When a useful feature leaks the label

[Chemistry · Why does a stronger M–C interaction soften CO?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/carbonyl) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/carbonyl)

A gap regressor takes geometry, HOMO energy and LUMO energy from the same DFT job. It claims to replace that calculation for unseen carbonyls.

**Which comparison tests the intended shortcut?**

- **A**   Round both energies
- **B**   Use only features available before DFT
- **C**   Report training error only

<details>
<summary>Answer and reasoning</summary>

**B**  Subtracting the two orbital energies already gives the label. The tmQM demo uses structure-derived descriptors and net charge, excluding both frontier energies. Even GFN2-xTB geometry has a computational cost.

</details>

<a id="case-phosphine"></a>

### 15 · Scale unlike descriptors

[Chemistry · Separate steric and electronic effects](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/phosphine) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/phosphine)

A neighbour search combines TEP in cm⁻¹ and cone angle in degrees. Replacing degrees with radians changes the top neighbour.

**Which preprocessing avoids this unit dependence without seeing test data?**

- **A**   Fit scales on training rows only
- **B**   Sort ligands by name
- **C**   Fit scales on all rows

<details>
<summary>Answer and reasoning</summary>

**A**  Dividing differences by the training standard deviation cancels a positive change of units. It does not guarantee the two descriptors deserve equal chemical importance.

</details>

<a id="case-carbene"></a>

### 16 · A functional group hides two regimes

[Chemistry · Two limiting pictures of M=C](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/carbene) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/carbene)

A model trained mainly on Fischer carbenes ranks sites for nucleophilic attack. It is now asked to score a high-valent Mo alkylidene.

**Which validation best probes this transfer?**

- **A**   Repeat familiar W cases
- **B**   Mask the element names
- **C**   Hold out the whole alkylidene family

<details>
<summary>Answer and reasoning</summary>

**C**  Both examples contain M=C, yet the limiting polarities can differ. Evaluate the target family using independent reactivity labels before trusting the ranking.

</details>

<a id="case-dihydrogen"></a>

### 17 · Audit missing H atoms

[Chemistry · Is H–H still intact?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/dihydrogen) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/dihydrogen)

A compact environment vector uses only distances to the four nearest non-H atoms. An η²-H₂ complex and a dihydride have nearly identical heavy-atom surroundings.

**Which feature most directly resolves intact H₂?**

- **A**   Metal period only
- **B**   H–H distance with its uncertainty
- **C**   Ligand mass sum

<details>
<summary>Answer and reasoning</summary>

**B**  The compact descriptor is blind to this coordinate. H–H separation and isotope-sensitive evidence can help. A missing hydrogen record must not be interpreted as a measured dissociation.

</details>

<a id="case-nitrosyl"></a>

### 18 · Keep charge definitions separate

[Chemistry · An ambiguous oxidation state](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/nitrosyl) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/nitrosyl)

A nearest-neighbour model returns a fractional natural charge for a metal nitrosyl. A student rounds it to the nearest integer and assigns the formal oxidation state.

**Which comparison is scientifically consistent?**

- **A**   Use the same population analysis as the reference
- **B**   Replace all charges with zero
- **C**   Round and compare with OS

<details>
<summary>Answer and reasoning</summary>

**A**  A population analysis partitions density. Oxidation state uses a formal electron assignment and an NO convention. They answer different questions, especially for redox-active ligands.

</details>

<a id="lab-spectra"></a>

## 04 · Spectral evidence × Bayesian inference

**What if one carbonyl band is missed?**

[Try this experiment](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/spectra) · 8 ideal skeletons · simulated detection

Use the cis tetracarbonyl and hide one IR band. Add a Raman count, a static ¹³C site count or the number of CO ligands. Watch which structures survive.

`P(m | n,p) = C(n,m) pᵐ (1−p)ⁿ⁻ᵐ`

Each of eight candidate skeletons has equal prior weight. Suppose every allowed IR frequency is detected independently with probability p. The likelihood of observing m out of n bands is binomial. Other enabled counts must match exactly. Normalise the remaining likelihoods to sum to one.

Models trained on whole spectra can use line shape and intensity. A rigorous split keeps repeat spectra of one compound in one group and checks performance on a different instrument or resolution.

> **Scope**  These probabilities are conditional on the eight candidates and chosen detection model. Overlap, false peaks and mixtures violate its assumptions. A unique surviving entry cannot establish an unknown structure by itself.

**Reproduce the result**  Use cis-M(CO)₄L₂ with one missing IR band and p = 80%. Start with IR alone. Why is the true structure not in first place?

<details>
<summary>Expected result and reasoning</summary>

Seeing three bands has likelihood 0.8³ = 0.512 for a three-band skeleton. For four ideal bands the likelihood is 4 × 0.8³ × 0.2 = 0.4096. With equal priors the cis structure gets 28.6% after normalisation. Revealing the four Raman frequencies isolates it among these eight candidates, conditional on an exact Raman count.

</details>

**Key concepts**

- **Prior**  Before seeing any bands the eight candidate skeletons each get 1/8. A different sample source could justify different priors.
- **Likelihood**  For each proposed skeleton, ask how often the assumed instrument would produce exactly the observed band count. Each missed band contributes a factor 1 − p.
- **Posterior**  Multiply each prior by its likelihood, then divide by the sum across candidates. If the sum is zero, the assumptions and evidence conflict. No posterior can be computed.

Further reading  [LibreTexts · Bayes’ theorem](https://stats.libretexts.org/Bookshelves/Probability_Theory/Probability_Mathematical_Statistics_and_Stochastic_Processes_%28Siegrist%29/02%3A_Probability_Spaces/2.04%3A_Conditional_Probability) · [LibreTexts · binomial detection model](https://stats.libretexts.org/Bookshelves/Introductory_Statistics/Introductory_Statistics_%28Lane%29/05%3A_Probability/5.07%3A_Binomial_Distribution) · [IR structure elucidation with ML](https://www.nature.com/articles/s42004-024-01341-w)

<a id="case-ir-active"></a>

### 19 · Label the observable

[Chemistry · Six CO bonds, one IR band](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/ir-active) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/ir-active)

A table gives Cr(CO)₆ three labels for the three T₁ᵤ components, while a classifier is supposed to predict the number of distinct allowed IR frequencies.

**What is the ideal target label?**

- **A**   3
- **B**   1
- **C**   6

<details>
<summary>Answer and reasoning</summary>

**B**  The three components are degenerate. They contribute one frequency. Count the dimension separately from the number of allowed spectral bands.

</details>

<a id="case-cis-trans"></a>

### 20 · The missing fourth peak

[Chemistry · Can IR distinguish cis from trans?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/cis-trans) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/cis-trans)

Ideal cis-M(CO)₄L₂ has four allowed bands. With independent detection probability 0.8 for each, an instrument resolves only three.

**What is P(three detected | four allowed)?**

- **A**   0.4096
- **B**   0.5120
- **C**   0.1024

<details>
<summary>Answer and reasoning</summary>

**A**  There are four choices for the missed band. Thus 4 × 0.8³ × 0.2 = 0.4096. This likelihood still needs priors and competing structures to give a posterior.

</details>

<a id="case-fac-mer"></a>

### 21 · Combine two sources of evidence

[Chemistry · Find the trans pair in a tricarbonyl](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/fac-mer) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/fac-mer)

Assume a pure static M(CO)₃L₃ compound. Two IR bands were seen, but a third may be missing. The carbonyl ¹³C sites occur in a two-to-one ratio.

**Which candidate survives the exact NMR site count?**

- **A**   fac
- **B**   mer
- **C**   Both equally

<details>
<summary>Answer and reasoning</summary>

**B**  The meridional isomer has two static site classes. The facial one has only one. IR band loss alone leaves more ambiguity.

</details>

<a id="case-mass"></a>

### 22 · Is an isotope a new molecule for evaluation?

[Chemistry · Can a red shift occur without weaker bonding?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/mass) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/mass)

A dataset augments each ¹²CO spectrum by generating a ¹³CO version with the harmonic equation. A random split puts the two versions on different sides.

**How should unseen-complex performance be evaluated?**

- **A**   Split the peaks randomly
- **B**   Group every isotope by parent complex
- **C**   Duplicate the original spectra

<details>
<summary>Answer and reasoning</summary>

**B**  The generated spectra inherit the original force constants. Separate the parent complexes before augmentation to prevent near-copies crossing the split.

</details>

<a id="case-berry"></a>

### 23 · Specify the timescale

[Chemistry · Two sites can give one NMR signal](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/berry) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/berry)

A rigid Fe(CO)₅ structure is labelled with two carbonyl sites in a geometry table but one averaged ¹³C signal in a fast-exchange experiment.

**How should a model handle the two labels?**

- **A**   Average the counts to 1.5
- **B**   Delete the experimental record
- **C**   Separate static sites from observed resonances

<details>
<summary>Answer and reasoning</summary>

**C**  The labels refer to different observables. A model of measured signals needs exchange conditions and technique metadata, including temperature.

</details>

<a id="case-transfer"></a>

### 24 · Can a HOMO–LUMO gap label an optical band?

[Chemistry · Where did the excited electron go?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/transfer) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/transfer)

A training set labels the lowest visible absorption using a ground-state DFT HOMO–LUMO gap. The target complexes include strong MLCT transitions.

**What reference supports that optical task?**

- **A**   Ground-state gap by itself
- **B**   Formal charge in units of e
- **C**   Assigned optical data with conditions

<details>
<summary>Answer and reasoning</summary>

**C**  An observed band depends on the excited states, transition strength and environment. A ground-state gap may be a descriptor, but the optical target needs its own labels.

</details>

<a id="lab-steps"></a>

## 05 · Elementary steps × Reaction fingerprints

**Can the endpoint identify the mechanism?**

[Try this experiment](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/steps) · 9 annotated reaction animations

Start with the ligand substitution example and reveal only ΔOS and ΔVEC. Add bond changes, then evidence about transfer and intermediates. Inspect any tied candidate in the reaction studio.

`distance = Σ observed [queryⱼ ≠ templateⱼ]`

Each displayed reaction becomes a vector of observations. We count mismatches only on visible entries and retain every zero-distance match. One reference per transformation supports retrieval. It does not provide an independent accuracy estimate.

In reaction ML, atom maps align reactants and products so edge changes can be extracted. Forward prediction must avoid product-derived inputs. Here the task is retrospective identification after observations become available.

> **Scope**  The final evidence includes events such as ring slip that a net equation cannot reveal. A zero records absence in this particular example. Mechanistic alternatives beyond this catalogue remain possible.

**Reproduce the result**  Start with substitution. How many of the nine animations agree at each level of evidence?

<details>
<summary>Expected result and reasoning</summary>

The shortlist shrinks from four to three to one. ΔOS = ΔVEC = 0 also holds here for ring slip, σ-bond metathesis and transmetalation. Bond changes rule out σ-bond metathesis. CO release without ring slip or transfer from B identifies this particular substitution animation.

</details>

**Key concepts**

- **Reaction fingerprint**  A list of features summarises a transformation. Here a new M–H bond is 1 when present and 0 when absent. A hidden feature remains unknown.
- **Hamming distance**  Count mismatches on the revealed coordinates. If ΔOS agrees but ΔVEC differs, those two entries contribute a total distance of one regardless of the size of the discrepancy.
- **Target leakage**  Retrospective analysis may inspect a product to identify a step. A model intended to predict the product before running the reaction cannot use product-derived bond changes as inputs.

Further reading  [Reaction fingerprints and classification](https://pubmed.ncbi.nlm.nih.gov/25541888/) · [Atom-to-atom mapping in organic reactions](https://www.nature.com/articles/s41467-024-46364-y) · [Model evaluation pitfalls](https://scikit-learn.org/stable/common_pitfalls)

<a id="case-substitution"></a>

### 25 · Identical endpoints, different paths

[Chemistry · Which ligand moves first?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/substitution) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/substitution)

Replacing a neutral ligand with another leaves OS and VEC unchanged. In the nine-example library several other transformations also have the signature (0,0).

**What should a retrieval tool report at this stage?**

- **A**   Always choose dissociation
- **B**   Show all ties and request discriminating evidence
- **C**   Convert the first match to 100% probability

<details>
<summary>Answer and reasoning</summary>

**B**  Order in a lookup table is not evidence. Kinetic dependence on the entering ligand or direct observation of a lower-coordinate species can help distinguish possibilities.

</details>

<a id="case-oa"></a>

### 26 · Define the reaction window

[Chemistry · Break one bond, form two](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/oa) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/oa)

One pathway record starts with free H₂. Another starts with H₂ already bound as an L ligand. Both end at a cis dihydride.

**Which label changes when moving the starting boundary?**

- **A**   The identity of the metal
- **B**   The final hydride count
- **C**   The net ΔVEC

<details>
<summary>Answer and reasoning</summary>

**C**  Association already adds two electrons. The free-substrate window gives ΔVEC = +2, while cleavage of the bound H₂ alone gives zero. Align the boundaries before training.

</details>

<a id="case-re"></a>

### 27 · Geometry as a missing graph feature

[Chemistry · Who can couple on square-planar Pd?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/re) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/re)

Two square-planar Pd complexes have identical atom and bond lists but their aryl groups are cis in one and trans in the other. A connectivity model assigns equal scores for direct coupling.

**Which feature most directly distinguishes the arrangements?**

- **A**   C–Pd–C angle
- **B**   Total atom count
- **C**   Metal group number

<details>
<summary>Answer and reasoning</summary>

**A**  The angle distinguishes adjacent from opposite partners. A model for direct elimination should also keep prior isomerisation separate from the coupling step.

</details>

<a id="case-migration"></a>

### 28 · Audit an atom map with a tracer

[Chemistry · Track the carbon in CO insertion](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/migration) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/migration)

A mapper places the carbon of incoming ¹³CO in the new acyl group of a Mn migration. The trapping experiment instead finds the label in a terminal CO, with exchange suppressed.

**How should this conflict be handled?**

- **A**   Remove all isotope information
- **B**   Review the map against tracer positions
- **C**   Trust any atom-balanced output

<details>
<summary>Answer and reasoning</summary>

**B**  Element balance allows multiple assignments among CO ligands. Under the stated conditions the tracer distinguishes an already bound CO from the later trapping CO.

</details>

<a id="case-beta"></a>

### 29 · Angles wrap around

[Chemistry · Can this alkyl eliminate a β-H?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/beta) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/beta)

A feasibility classifier puts M–Cα–Cβ–H angles of 359° and 1° far apart. The alignment criterion is centred at 0°.

**Which feature pair preserves angular proximity?**

- **A**   φ, φ²
- **B**   sin φ, cos φ
- **C**   φ, 2φ

<details>
<summary>Answer and reasoning</summary>

**B**  These angles differ by 2° on a circle. Convert units correctly before applying trigonometric functions and keep cis-site availability as a separate feature.

</details>

<a id="case-exchange"></a>

### 30 · Filter a hypothetical high oxidation state

[Chemistry · Activate H₂ at a d⁰ centre](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/exchange) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/exchange)

A model trained on late-metal oxidative addition proposes a Zr(VI) dihydride from d⁰ Zr(IV). The observed products are Zr–H and R–H.

**Which candidate should be examined first?**

- **A**   A redox-neutral four-centre exchange
- **B**   Copy the late-metal assignment
- **C**   Ignore electron balance

<details>
<summary>Answer and reasoning</summary>

**A**  The proposed +VI state gives an impossible d count in the simple group-4 model. A σ-bond metathesis candidate preserves Zr(IV). This consistency check narrows the search without proving the path.

</details>

<a id="lab-cycles"></a>

## 06 · Catalytic cycles × Bayesian optimisation

**Which catalyst candidate should be evaluated next?**

[Try this experiment](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/cycles) · 49 fictional candidates · budget of 12

Four candidates are already scored. Choose a square or accept the model’s suggestion. Increase β to give greater weight to uncertainty. Compare policies with the same starting points and budget.

`UCB(x) = μ(x) + β σ(x)`

Two abstract coordinates represent electronic and steric descriptors. A Gaussian process uses distances between measured points to predict a mean μ and latent standard deviation σ. Each new score is revealed only after selection. The acquisition score is allowed to exceed the range of the observations.

For a coupling campaign, first decide whether the objective is yield, selectivity, turnover, or a constrained combination. Replicate variability, deactivation and failed observations all affect how the next experiment should be selected.

> **Scope**  The score surface is hand-constructed, unitless and deterministic. No real reaction is optimised. The kernel and noise scale are fixed. Larger β can discover a second peak or waste a limited budget.

**Reproduce the result**  Use the suggestion at every round, keeping β = 2. Reset and repeat for β = 4. Does more exploration always help?

<details>
<summary>Expected result and reasoning</summary>

With β = 2 the sixth evaluation reaches E6 and scores 91.4. With β = 4 the best at the end remains the starting point F6 at 68.1. Pure exploitation also finds E6 here, at evaluation eight. This result depends on the starting four candidates, surface and budget. Compare many campaigns before preferring a policy.

</details>

**Key concepts**

- **Surrogate model**  A Gaussian process uses the revealed scores and a similarity rule to predict a mean μ and uncertainty σ elsewhere. Its uncertainty depends on the assumed kernel and noise.
- **Acquisition function**  The upper confidence bound ranks untested points by μ + βσ. If μ = 40, σ = 8 and β = 2, the selection score is 56. The predicted score remains 40.
- **Exploration and exploitation**  Exploitation seeks a high mean. Exploration samples uncertain regions. Compare the best score reached after the same number of evaluations to measure the trade-off.

Further reading  [Rasmussen & Williams · GP regression](https://gaussianprocess.org/gpml/chapters/RW2.pdf) · [Srinivas et al. · GP optimisation](https://arxiv.org/abs/0912.3995) · [Shields et al. · Bayesian reaction optimisation](https://www.nature.com/articles/s41586-021-03213-y)

<a id="case-hydrogenation"></a>

### 31 · Separate catalyst loading from active species

[Chemistry · Why can adding phosphine slow hydrogenation?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/hydrogenation) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/hydrogenation)

Two runs use the same amount of Wilkinson’s catalyst but different free PPh₃ concentrations. Their initial rates differ.

**What should the data table preserve?**

- **A**   A single averaged rate
- **B**   Free ligand and total metal separately
- **C**   Only the catalyst name

<details>
<summary>Answer and reasoning</summary>

**B**  Phosphine binding changes the fraction of unsaturated Rh. Two entries with different free-ligand levels are different conditions, even at identical metal loading.

</details>

<a id="case-suzuki"></a>

### 32 · Simulate an honest optimisation loop

[Chemistry · How do the two aryl groups meet?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/suzuki) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/suzuki)

A retrospective Suzuki screen has a complete score table. The optimiser is allowed four starting observations and eight further measurements.

**When may a hidden score enter the model?**

- **A**   Before fitting the first surrogate
- **B**   After that candidate is selected
- **C**   When sorting untested candidates by actual score

<details>
<summary>Answer and reasoning</summary>

**B**  The policy must choose from already observed data. Letting any unmeasured score guide selection makes the reported search advantage circular.

</details>

<a id="case-heck"></a>

### 33 · Yield and selectivity can disagree

[Chemistry · Where does the alkene return?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/heck) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/heck)

Two virtual Heck candidates give total product fractions of 0.90 and 0.80. Their fractions of the desired isomer within product are 0.50 and 0.90. The objective is desired-isomer yield.

**Which score should win?**

- **A**   0.80 × 0.90
- **B**   Both tie
- **C**   0.90 × 0.50

<details>
<summary>Answer and reasoning</summary>

**A**  The second candidate gives 0.72 desired product versus 0.45 for the first. Optimising the total alone rewards the wrong candidate.

</details>

<a id="case-monsanto"></a>

### 34 · Conserve atoms across a network

[Chemistry · Which carbon becomes the acid carbonyl?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/monsanto) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/monsanto)

A generated summary of methanol carbonylation assigns both acetic-acid carbons to a single methanol molecule. The predicted catalyst states look plausible.

**Which independent constraint catches the error?**

- **A**   Atom conservation plus atom provenance
- **B**   Token probability
- **C**   The number of intermediates

<details>
<summary>Answer and reasoning</summary>

**A**  Methanol contributes one carbon and CO supplies the other in the net transformation. A cycle may regenerate the correct catalyst while assigning a substrate atom incorrectly.

</details>

<a id="case-chauvin"></a>

### 35 · Identify equivalent metathesis records

[Chemistry · Which way does the four-membered ring open?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/chauvin) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/chauvin)

A model treats the same Chauvin product pair written in opposite orders as two different outcomes. Atom ordering also changes between files.

**How should products be represented?**

- **A**   Always keep the first product
- **B**   Remove bond orders
- **C**   An order-independent multiset preserving stereo

<details>
<summary>Answer and reasoning</summary>

**C**  A product multiset respects stoichiometric multiplicity while ignoring arbitrary ordering. Distinguish real stereoisomers and preserve isotope labels when the question calls for them.

</details>

<a id="case-growth"></a>

### 36 · Avoid a chain-length shortcut

[Chemistry · A repeating site on a growing chain](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/growth) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/growth)

One growing zirconocene trajectory supplies thousands of consecutive insertion frames. Randomly separated neighbouring frames make the validation loss look small.

**Which split better tests a fresh trajectory?**

- **A**   Duplicate late frames
- **B**   Even versus odd frame numbers
- **C**   Leave an independent trajectory out

<details>
<summary>Answer and reasoning</summary>

**C**  Adjacent frames share geometry and history. Hold out independent trajectories, and hold out catalyst families too if the intended use involves new catalysts.

</details>

<a id="lab-rates"></a>

## 07 · Kinetics × Physics-guided learning

**How far can a temperature fit travel?**

[Try this experiment](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/rates) · 12 synthetic rates · 9 fit, 3 test

Fit ln k against temperature, then use Eyring coordinates. Switch from interleaved test temperatures to the hottest three. Add perturbations only to the training values.

`ln(k/T) = ln(kB/h) + ΔS‡/R − ΔH‡/(RT)`

The same synthetic reaction uses ΔH‡ = 65 kJ mol⁻¹, ΔS‡ = −25 J mol⁻¹ K⁻¹ and κ = 1. Fit both lines by least squares. Convert both outputs back to ln k before comparing errors. The Eyring slope with 1000/T as input gives −ΔH‡/(1000R) when ΔH‡ is in joules.

A useful hybrid starts with a mechanistic baseline and learns its residuals. Hold out whole reactions or temperatures, and compare errors at the same conditions. Rates here are in s⁻¹ and temperatures in K.

> **Scope**  The synthetic generator follows Eyring exactly, so the transformed model has a built-in advantage. A mechanism change, tunnelling or varying speciation could bend a real plot.

**Reproduce the result**  Hold out 360–380 K. Compare the two fits without perturbations. Then set the training perturbation to 0.50.

<details>
<summary>Expected result and reasoning</summary>

The straight line against temperature gives a test MAE of 0.6997 in ln k. Eyring coordinates give zero to the displayed precision and recover 65 kJ mol⁻¹ and −25 J mol⁻¹ K⁻¹. With the specified perturbation, Eyring MAE becomes 0.0424. The transform captures the generating equation, while the fitted slope still responds to noise.

</details>

**Key concepts**

- **Inductive bias**  The choice of coordinates favours some functions over others. A line in 1/T builds in a specific temperature dependence that a line in T lacks.
- **Extrapolation**  Testing at 290 K between 280 and 300 K is interpolation. Predicting at 380 K when the hottest training point is 350 K is extrapolation.
- **Log residual**  Subtract observed ln k from predicted ln k. A residual of ln 2 means the predicted rate constant is twice the reference. A residual of −ln 2 means half.

Further reading  [Linear models · least squares](https://scikit-learn.org/stable/modules/linear_model.html) · [Mechanistic ML for activation energies](https://pubs.rsc.org/en/content/articlelanding/2021/sc/d0sc04896h) · [Regression and classification metrics](https://scikit-learn.org/stable/modules/model_evaluation.html)

<a id="case-barriers"></a>

### 37 · Choose the correct energy zero

[Chemistry · Read the barrier from the correct valley](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/barriers) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/barriers)

Two calculations report the same transition structure at +70 kJ/mol. Their reactant wells lie at 0 and +15 on the same scale. A model is trained on forward activation free energies.

**Which pair belongs in the target column?**

- **A**   70, 70
- **B**   70, 55
- **C**   70, 85

<details>
<summary>Answer and reasoning</summary>

**B**  Subtract the appropriate reactant well in each case. Learning the absolute transition-state energy would entangle the target with an arbitrary reference.

</details>

<a id="case-eyring"></a>

### 38 · Why does the transformed model win?

[Chemistry · From a free energy barrier to a rate](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/eyring) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/eyring)

At zero training noise the Eyring fit recovers 65 kJ/mol and −25 J/(mol K) exactly, even at the three withheld high temperatures.

**What is the strongest conclusion?**

- **A**   No kinetic measurements are needed
- **B**   All reactions extrapolate exactly
- **C**   The fitted form matches the generator

<details>
<summary>Answer and reasoning</summary>

**C**  The synthetic generator holds ΔH‡ and ΔS‡ fixed. The transformed relation is linear by construction. Independent measurements are needed to assess a real mechanism.

</details>

<a id="case-selectivity"></a>

### 39 · Propagate barrier error to a product ratio

[Chemistry · A small barrier gap, a large product ratio](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/selectivity) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/selectivity)

A model overestimates ΔG‡B − ΔG‡A by RT ln 2. Assume two irreversible channels with the same prefactor.

**What happens to the predicted A/B ratio?**

- **A**   It doubles
- **B**   It is halved
- **C**   It rises by two percentage points

<details>
<summary>Answer and reasoning</summary>

**A**  The multiplicative error is exp[(RT ln 2)/(RT)] = 2. Small absolute errors in a barrier difference can have a large effect on a selectivity ratio.

</details>

<a id="case-ligand-rate"></a>

### 40 · Do not learn the instrument schedule

[Chemistry · How can a ligand inhibit its own catalyst?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/ligand-rate) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/ligand-rate)

All high-ligand runs were measured at lower temperature. A rate model assigns a large negative weight to ligand concentration.

**What would distinguish inhibition from this confounder?**

- **A**   Round the rates
- **B**   Vary ligand at matched temperature
- **C**   Collect more runs on the same schedule

<details>
<summary>Answer and reasoning</summary>

**B**  Temperature and ligand concentration co-vary. Matched conditions help isolate their effects. A large fitted coefficient alone does not establish a binding equilibrium.

</details>

<a id="case-kie"></a>

### 41 · Keep an isotope pair together

[Chemistry · What can a deuterium experiment establish?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/kie) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/kie)

A model predicts ln kH = −2.0 and ln kD = −3.1 under matched conditions. The report needs the ratio kH/kD.

**Which operation recovers the ratio?**

- **A**   exp(−1.1)
- **B**   exp(1.1)
- **C**   (−2.0)/(−3.1)

<details>
<summary>Answer and reasoning</summary>

**B**  Subtract matched log rates and exponentiate. The predicted ratio is about 3.00. Keep isotopic pairs together when splitting by reaction identity.

</details>

<a id="case-turnover"></a>

### 42 · Time windows in a TOF dataset

[Chemistry · Distinguish turnover from speed](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/turnover) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/turnover)

One paper reports 100 h⁻¹ over the first minute. Another reports 60 h⁻¹ averaged over a full day. A ranking model treats them as interchangeable targets.

**What should a reusable record include?**

- **A**   Only the larger number
- **B**   Only the catalyst name
- **C**   Time window, units and catalyst basis

<details>
<summary>Answer and reasoning</summary>

**C**  Catalyst activation and deactivation change the average rate. A normalised unit does not align time windows or distinguish total metal from active sites.

</details>

<a id="lab-cases"></a>

## 08 · Case studies × Conformal prediction

**Does a 90% interval cover a new metal?**

[Try this experiment](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/cases) · tmQM · independent calibration split

Choose Fe and compare the same 24 rows with and without Fe in training and calibration. Raise the target coverage and check what happens to interval width.

`r = ceil[(ncal + 1) × target]     I(x) = ŷ ± error₍ᵣ₎`

Fit the neighbour model first. On the separate calibration set, sort absolute residuals. The r-th smallest error becomes the common half-width. Only then compare the intervals with the selected metal’s held-out labels. The calibration pool mixes metals.

Split conformal prediction provides marginal coverage under exchangeability, not a guarantee for a subgroup or individual complex. Examine subgroup performance, inspect failures and reserve independent data for decisions made after model selection.

> **Scope**  A whole-metal holdout deliberately changes the distribution. Neither a narrow interval nor an observed 24/24 proves reliability on future structures. These repeated comparisons are exploratory.

**Reproduce the result**  For Fe natural charge, use all distances, k = 5 and 90% target coverage. Toggle exclusion of Fe. Which intervals miss more often?

<details>
<summary>Expected result and reasoning</summary>

With Fe included, 17 of 24 are covered at a half-width of 0.440 e. Excluding Fe leaves 13 of 24 at 0.412 e. The calibration population changed. A pooled marginal target does not imply 90% coverage within every metal, especially after a distribution shift. Twenty-four cases also give a noisy estimate.

</details>

**Key concepts**

- **Calibration set**  Fit a predictor first. On separate rows compute the absolute errors used to choose the interval width. Keep the final test rows out of both operations.
- **Marginal coverage**  Count the fraction of reference values inside their intervals. An overall target concerns a future draw from the population. A selected metal can behave very differently.
- **Exchangeability**  For the usual coverage guarantee, reordering calibration scores and the new score must leave their joint distribution unchanged. Holding out an entire metal can undermine this assumption.

Further reading  [Angelopoulos & Bates · conformal prediction](https://arxiv.org/abs/2107.07511) · [Group-wise cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html) · [tmQM 2024 · data and methods](https://github.com/uiocompcat/tmQM/tree/ece824419c9006fe66436daf233822b75533b82f) · [Regression and classification metrics](https://scikit-learn.org/stable/modules/model_evaluation.html)

<a id="case-redox-pairs"></a>

### 43 · Keep families together when testing transfer

[Chemistry · Two metal sandwiches, opposite responses](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/redox-pairs) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/redox-pairs)

A redox data split includes every neutral metallocene in training and its cation in testing. The intended deployment is an entirely new ligand scaffold.

**Which split asks the intended question?**

- **A**   Hold out only the charge sign
- **B**   A new random row shuffle
- **C**   Hold out whole ligand scaffolds

<details>
<summary>Answer and reasoning</summary>

**C**  Charge transfer within a familiar scaffold and transfer to a new scaffold are different tasks. Keep all redox states of each scaffold in its assigned group.

</details>

<a id="case-nonclassical"></a>

### 44 · Detect a charge outside the sample

[Chemistry · A CO band above free CO](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/nonclassical) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/nonclassical)

A student asks the tmQM workbench to score [Fe(CO)₆]²⁺. All reference entries in this edition have net charges of −1, 0 or +1.

**Which response is defensible?**

- **A**   Treat closed shell as sufficient
- **B**   Flag +2 as outside the domain
- **C**   Silently clip to +1

<details>
<summary>Answer and reasoning</summary>

**B**  An unseen charge can change both electronic structure and the feature distribution. An ordinary calibration interval from the original population does not guarantee coverage here.

</details>

<a id="case-trans-effect"></a>

### 45 · Use the right validation label

[Chemistry · A longer bond or a faster substitution?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/trans-effect) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/trans-effect)

A model predicts the kinetic trans effect. Validation consists only of crystallographic Pt–Cl lengths in a ligand series.

**What test data are missing?**

- **A**   More crystal images
- **B**   Comparable substitution rate constants
- **C**   More bond lengths

<details>
<summary>Answer and reasoning</summary>

**B**  Bond lengths describe ground-state trans influence. Use matched rate data for the kinetic claim, while retaining structural observables as possible inputs.

</details>

<a id="case-aldehyde"></a>

### 46 · Calibrate before looking at the test set

[Chemistry · Design the carbon map of an aldehyde](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/aldehyde) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/aldehyde)

An aldehyde selectivity model chooses an interval width by sorting absolute residuals from 99 independent calibration rows. Its target marginal coverage is 90%.

**Which one-based rank does split conformal use?**

- **A**   90
- **B**   89
- **C**   99

<details>
<summary>Answer and reasoning</summary>

**A**  The corrected rank is ceil[(99 + 1) × 0.90] = 90. Test residuals are reserved for the subsequent coverage check.

</details>

<a id="case-last-bond"></a>

### 47 · The same product hides different last steps

[Chemistry · Predict the last bond before release](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/last-bond) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/last-bond)

Classical and modified hydrosilylation mechanisms can lead to the same product. A product predictor is scored only on the final connectivity.

**What does a correct prediction establish?**

- **A**   The product graph was recovered
- **B**   Pt–H insertion was proven
- **C**   The rate-limiting step is known

<details>
<summary>Answer and reasoning</summary>

**A**  A product-level test cannot resolve the order of C–Si and C–H bond formation. A mechanism label needs additional observations, such as intermediates or isotope tracing.

</details>

<a id="case-isomer-evidence"></a>

### 48 · A high score with a missing candidate

[Chemistry · Solve an unknown with two spectra](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/isomer-evidence) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/isomer-evidence)

A classifier normalises scores over eight ideal skeletons. A sample is actually a mixture, but mixtures do not appear in the label set. One class receives nearly all the weight.

**Which conclusion is warranted?**

- **A**   The sample must be pure
- **B**   The instrument is exact
- **C**   The score is conditional on the candidate set

<details>
<summary>Answer and reasoning</summary>

**C**  Normalisation distributes mass among the supplied candidates. Inspect unexplained peaks, consider mixtures and allow rejection before assigning an unknown.

</details>

<a id="lab-symmetry"></a>

## 09 · Orbital symmetry × Symmetry-aware features

**What does a model lose when it squares a coordinate?**

[Try this experiment](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/symmetry) · 96 training directions · 240 test directions

Learn dxy from x² and y², then add the cross terms. Repeat for dx²−y². Switch to northern-hemisphere training and compare the signed predictions around a great circle.

`dxy ∝ xy     dx²−y² ∝ x²−y²     dz² ∝ 3z²−1`

Fit signed real d amplitudes by linear regression on selected basis functions. Since x²+y²+z² = 1, an intercept and two squared coordinates represent z² too. The complete basis also contains xy, xz and yz. The scored test directions are distinct from the plotted slice.

Rotating a scalar energy input should leave its predicted energy invariant. Orbital components and force vectors instead transform with the frame. Equivariant neural networks build these transformations into features and layers.

> **Scope**  The fixed-axis regression here uses known angular functions in a consistent phase convention. It omits radial dependence and does not train an equivariant neural network or a quantum potential.

**Reproduce the result**  With full-sphere training, compare dxy and dx²−y² using squared coordinates only. Restore the cross terms.

<details>
<summary>Expected result and reasoning</summary>

Using only x² and y², the dxy test MAE is 0.3677 while dx²−y² is recovered to display precision. Reflect x alone. The squared inputs are unchanged but xy reverses sign, so the original features cannot distinguish the two targets for dxy. Adding xy restores the missing information and brings the error close to zero.

</details>

**Key concepts**

- **Representation**  Consider (x,y,z) and (−x,y,z). If both are encoded as (x²,y²), a deterministic predictor must return the same value for both even when dxy changes sign.
- **Invariance**  For an isolated complex without an external field, rigid rotation preserves its scalar energy. Pair distances are unchanged by the same rotation.
- **Equivariance**  Rotate the geometry and its force vectors should rotate with it. Under a general rotation the five d components mix by a corresponding linear transformation.

Further reading  [Equivariant molecular Hamiltonians](https://arxiv.org/abs/2109.12083) · [e3nn · Euclidean neural networks](https://arxiv.org/abs/2207.09453) · [Linear models · least squares](https://scikit-learn.org/stable/modules/linear_model.html)

<a id="case-phase"></a>

### 49 · A sign flip that is not an error

[Chemistry · What do the two colours mean?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/phase) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/phase)

Two electronic-structure programs return the same isolated, nondegenerate real orbital with opposite global signs. Pointwise squared error is large.

**Which comparison respects the phase freedom?**

- **A**   Discard all nodes
- **B**   Flip each grid point independently
- **C**   Align one global sign before scoring

<details>
<summary>Answer and reasoning</summary>

**C**  Choose the better of ψ and −ψ using their overlap with the reference in the same frame. Independent pointwise flips would destroy relative phase. Degenerate orbitals may need subspace alignment.

</details>

<a id="case-nodes"></a>

### 50 · Inspect errors near nodes

[Chemistry · Two planes or two cones?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/nodes) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/nodes)

A fitted dxy function gives nonzero amplitude along the x axis. Its average error over the entire sphere is small.

**Which extra evaluation finds this failure?**

- **A**   Only the global mean
- **B**   A change of energy units
- **C**   Residuals on known nodal planes

<details>
<summary>Answer and reasoning</summary>

**C**  For dxy, the entire planes x = 0 and y = 0 have zero amplitude. A targeted test probes a physically important set that a uniform random sample rarely hits exactly.

</details>

<a id="case-salc"></a>

### 51 · What must survive a basis rotation?

[Chemistry · Fit six ligand orbitals to the metal](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/salc) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/salc)

Two solvers return different orthonormal pairs for the same degenerate Eɡ ligand subspace. The vectors mix under a rotation within that pair.

**What should a basis-independent score compare in a common orthonormal frame?**

- **A**   The subspace projectors
- **B**   The first vector only
- **C**   The file order

<details>
<summary>Answer and reasoning</summary>

**A**  For an orthonormal basis U, the projector UUᵀ stays fixed under U → UO with O orthogonal. Comparing columns separately penalises an arbitrary internal rotation.

</details>

<a id="case-aom"></a>

### 52 · A proxy that already contains the answer

[Chemistry · Derive the octahedral splitting](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/aom) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/aom)

A training table includes eσ and eπ. Its target Δₒ was computed exactly as 3eσ − 4eπ. A linear model recovers both coefficients.

**Which claim is supported?**

- **A**   It predicts measured gaps universally
- **B**   It recovered the generating relation
- **C**   It solved the many-electron problem

<details>
<summary>Answer and reasoning</summary>

**B**  The experiment establishes that the features span a known rule. Predicting splitting from real complexes would require independent labels and features available without knowing the fitted parameters.

</details>

<a id="case-tetra-ratio"></a>

### 53 · Test a rotation, not a duplicate

[Chemistry · Recover the four-ninths rule](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/tetra-ratio) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/tetra-ratio)

A prediction of scalar Δₜ changes when all ligand vectors are rigidly rotated while distances and internal angles remain fixed.

**Which property has failed?**

- **A**   Charge conservation
- **B**   Rotational invariance of the scalar
- **C**   Class balance

<details>
<summary>Answer and reasoning</summary>

**B**  A rigid change of laboratory orientation cannot change a scalar energy splitting in the field-free model. Put rotated copies in one parent group and use them to test consistency.

</details>

<a id="case-pi-sign"></a>

### 54 · Which inputs recover the dxy sign?

[Chemistry · Why do π acceptors enlarge Δₒ?](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/pi-sign) · [Answer online](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/pi-sign)

Two directions (x,y,z) and (−x,y,z) have the same squared coordinates. In the chosen phase convention their nonzero dxy amplitudes have opposite signs.

**Which additional term can separate the pair?**

- **A**   xy
- **B**   x² + y²
- **C**   z²

<details>
<summary>Answer and reasoning</summary>

**A**  The product xy changes sign when x alone changes sign. Squared coordinates erase this distinction. A quadratic basis with cross terms can represent all five real d functions on the unit sphere.

</details>
