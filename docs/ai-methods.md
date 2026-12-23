# AI 实验数据与复现 / Data and reproducibility

[中文讲义](./ai-guide.zh.md) · [English workbook](./ai-guide.en.md) · [近邻与神经网络 / Regression](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/bond) · [区间覆盖 / Coverage](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/cases)

## 研究问题 / Question

如果训练数据中完全没有 Fe，模型还能预测铁配合物的自然电荷和轨道能隙吗？固定测试样本，用近邻法、神经网络和训练均值基线比较。然后用独立校准集估计误差区间，观察换金属后有多少参考值还在区间内。

What changes if the model has never seen Fe during training? Keep the test set fixed while comparing a mean baseline, k-nearest neighbours and a small neural network. Use a separate calibration split to check how well kNN intervals transfer to that metal.

## 来源与适用范围 / Scope

The [teaching sample](../app/data/ai/tmqm.json) derives from [tmQM 2024, revision ece8244](https://github.com/uiocompcat/tmQM/tree/ece824419c9006fe66436daf233822b75533b82f), © 2024 Bastian Bjerkem Skjelstad, distributed with the [upstream MIT licence](../public/tmQM-LICENSE.txt). The [original tmQM paper](https://doi.org/10.1021/acs.jcim.0c01041) describes the earlier 86k collection. The web lab samples the expanded 2024 table with 108,541 entries.

- GFN2-xTB geometries, closed-shell singlet TPSSh-D3BJ/def2-SVP single points. The two reference labels are computed metal natural charge in elementary-charge units and the HOMO–LUMO orbital energy difference in eV. Treating these as oxidation states or experimental absorption energies would change their meaning.
- 这些是上游计算结果。网站在本机拟合和评估模型，不重新进行量子化学计算。闭壳层单重态假设限制了可解释的化学空间。不要据此推断开壳层物种的真实基态、反应可行性或实验安全性。
- Only the metal–ligand bonding and interval coverage labs use tmQM. Formal electron counts come from the atlas. IR/Raman inference and reaction retrieval use ideal structures and named animations. The spin grid, kinetic series, angular targets and catalyst scores are generated teaching examples.
- 形式计数、峰数、反应变化、理想化自旋、合成动力学、轨道角函数和虚拟催化分数均与 tmQM 标签分开。催化方格中的分数没有实验产率单位。

## 抽样与划分 / Sampling and splits

1. [prepare-tmqm.py](../scripts/prepare-tmqm.py) checks the four upstream files by SHA-256. It matches property and geometry rows by CSD refcode, requires S = 0, one centre from the selected metals and at least four other heavy atoms. The reported gap is checked against the difference of the rounded orbital energies.
2. Rank codes by the SHA-256 of `orbital-lab-tmqm-v1/` followed by the code. Keep the smallest rank per six-character CSD prefix, then the first 120 per metal by that same rank. The 12 metal blocks are Fe, Ru, Os, Co, Rh, Ir, Ni, Pd, Pt, Cu, Ag and Au, in that order.
3. 每种金属按保存顺序分为 72 条训练、24 条校准和 24 条测试。训练与校准跨金属汇总。每次仅评估所选金属的 24 条测试记录。其余金属的测试记录保持隔离。普通回归不使用校准标签。
4. 同一 CSD 前缀只保留一条，无法保证配体骨架独立。整组排除金属用于检验分布变化，仍可能见到同类配体。反复看测试集来选参数会引入偏差。若要选择网络轮数，请另留验证集。

| Scenario / 设置 | Fit / 训练 | Calibration / 校准 | Scored / 评分 |
| --- | ---: | ---: | ---: |
| All 12 metals / 保留所选金属 | 864 | 288 | 24 |
| Exclude selected metal / 排除所选金属 | 792 | 264 | 同一批 24 |

## 输入和标签 / Record layout

Each row has 18 entries. Column numbers below are zero-based. Only the numerical descriptors enter the model. Labels, refcode and formula are excluded from inputs.

| Columns / 列 | Meaning / 内容 |
| --- | --- |
| 0–2 | CSD code, element, formula / 编号、元素与分子式 |
| 3 | Net charge of the complex / 配合物总电荷 |
| 4–5 | Upstream metal node degree and number of heavy atoms excluding the centre / 金属节点度、除中心金属外的重原子数 |
| 6–11 | Counts of C, N, O, P, S and F/Cl/Br/I among the four nearest non-H atoms / 最近四个非氢原子内的分类计数，其他元素不计入这六项 |
| 12–15 | Four shortest metal to non-H distances, ascending, rounded to 0.0001 Å / 从小到大的四个近邻距离，不能直接等同于四条配位键 |
| 16 | Metal_q / 金属自然电荷，单位 e |
| 17 | HL_Gap / 轨道能隙，存储单位 Eₕ，显示时乘以 [27.211386245981 eV/Eₕ](https://physics.nist.gov/cuu/Constants/factorlist.html) |

The 3-input model sees the element’s group and period plus column 3. The 11-input model adds columns 4–11. The 15-input model also sees distances, columns 12–15. Sorting distances and counting elements separately loses atom–distance correspondence and much of the ligand geometry.

## 计算方式 / Models

- **[kNN](../app/lib/ai/tmqm.ts)** uses Euclidean distance after dividing each coordinate difference by the training population standard deviation. A constant coordinate uses scale 1. Average labels equally over all rows within the kth squared distance plus 10⁻¹², including ties. The comparison baseline uses the training label mean.
- **[MLP](../app/lib/ai/network.ts)** standardises inputs and the chosen target with training statistics only. One layer of 12 tanh units feeds a scalar linear output. Seed 723 fixes uniform initialisation, and biases start at zero. Each epoch is one full-batch [Adam](https://arxiv.org/abs/1412.6980) step on mean squared error with learning rate 0.02, β₁ = 0.9, β₂ = 0.999 and ε = 10⁻⁸. Results are converted back to physical units.
- **[Split conformal](https://arxiv.org/abs/2107.07511)** uses absolute kNN residuals on calibration rows only. Sort from small to large. For target coverage p and calibration size n, use the one-based rank ⌈(n+1)p⌉. The prediction interval is the prediction plus or minus that residual. If the rank exceeds n, the interval is unbounded. This method targets marginal coverage under exchangeability. A single metal is a subgroup. Excluding that metal from calibration can also break exchangeability.
- **误差定义**　误差为预测减参考，MAE 对绝对值求平均，RMSE 对平方求平均再开方，平均偏差保留符号。区间端点按闭区间处理。统计使用舍入前的浮点数。CSV 导出 24 行，数值保留八位小数，包含参考值、预测、绝对误差、训练均值与实验设置。区间实验另列端点与是否命中。

## 复现对照 / Reference runs

Select Fe, all 15 inputs, k = 5 and a nominal 90% interval. The values below describe one fixed teaching sample. The coverage column is the count of hits among the **same 24** Fe test complexes.

| Target / 目标 | Fe in fit and calibration / 保留 Fe | Mean baseline MAE | kNN MAE | kNN RMSE | Half-width / 半宽 | Hits / 命中 |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Charge (e) | Yes | 0.6541 | 0.3083 | 0.3908 | 0.4404 | 17/24 |
| Charge (e) | No | 0.6601 | 0.4243 | 0.5271 | 0.4122 | 13/24 |
| Gap (eV) | Yes | 0.8590 | 0.4839 | 0.6722 | 1.2618 | 21/24 |
| Gap (eV) | No | 0.8655 | 0.6859 | 0.8701 | 1.2585 | 21/24 |

在同一组 Fe 能隙任务中保留 Fe，使用 15 维输入，切换到神经网络。训练到 30 轮时训练 / 测试 RMSE 分别为 0.7121 / 0.6334 eV。120 轮时变为 0.6124 / 0.6756 eV。更低的训练误差并未改善该测试集的 RMSE。这个演示不用于推荐最佳训练轮数。

## 在本地验证 / Reproduce locally

The compact table is already bundled. Running the website or Node tests requires no Python, data download or API key.

```sh
npm ci
npm run test:unit
npm run pages:build
```

For an optional independent check with Node, Python 3.11+ and NumPy, run the following from the repository root.

```sh
python scripts/verify-ai.py
```

The [NumPy validator](../scripts/verify-ai.py) compares against the actual [TypeScript results](../scripts/ai-report.mjs). It checks all 720 kNN configurations at 90% coverage, 288 MLP checkpoints across Fe, Pd, Au and Rh, and 40 Gaussian-process acquisition steps. The absolute error threshold is 10⁻⁹. It checks implementation agreement on the supplied examples, which says nothing about experimental predictive accuracy.

如需验证抽样，在[固定提交的数据目录](https://github.com/uiocompcat/tmQM/tree/ece824419c9006fe66436daf233822b75533b82f/tmQM)下载原始 `tmQM_y.csv` 和 `tmQM_X1.xyz.gz`、`tmQM_X2.xyz.gz`、`tmQM_X3.xyz.gz` 到同一文件夹，保留原始字节与换行。下列只读检查使用 Python 3.11+ 标准库。去掉 `--check` 会重建并写入样本文件。

```sh
python scripts/prepare-tmqm.py /path/to/tmQM --check
```

Expected sample SHA-256 after normalising line endings to LF is `0c4f5364b60d4dd9e3f4a4e991725c1a086d998fe0919b46ec9b642d45cc8bcd`.
