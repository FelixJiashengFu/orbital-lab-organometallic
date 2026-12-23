# Orbital Lab · 有机金属化学 AI 专题讲义

[English edition](./ai-guide.en.md) · [化学讲义](./study-guide.zh.md) · [进入 AI 专题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai)

九个实验依次对应九个化学主题。先预测改变一个输入的效果，再动手复现并展开参考结果。每章有六道配套案例，考察能否识别方法的适用范围。

成键与区间覆盖实验使用 [tmQM 2024](https://github.com/uiocompcat/tmQM/tree/ece824419c9006fe66436daf233822b75533b82f) 的量化计算标签。其余实验使用图谱形式计数、理想化模式、解析函数或合成数据。模型在浏览器本地运行。详见[抽样、评估与复现说明](./ai-methods.md)。

## 目录

- [01 · 形式计数 × 线性回归](#lab-count)
- [02 · 配体场与自旋 × 决策树](#lab-field)
- [03 · 金属与配体成键 × 近邻与神经网络](#lab-bond)
- [04 · 光谱与结构 × 贝叶斯推断](#lab-spectra)
- [05 · 基元反应 × 反应指纹检索](#lab-steps)
- [06 · 催化循环 × 贝叶斯优化](#lab-cycles)
- [07 · 动力学 × 物理引导回归](#lab-rates)
- [08 · 综合推断 × 保形预测](#lab-cases)
- [09 · 轨道与对称性 × 对称性感知特征](#lab-symmetry)

<a id="lab-count"></a>

## 01 · 形式计数 × 线性回归

**机器能从例子中学会电子计数吗？**

[动手实验](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/count) · 40 个图谱条目 · 形式计数标签

先只用族数和配体个数，再加入中性法给电子数 D，最后提供总电荷 Q 与金属键数 B。观察误差和拟合系数的符号。

`ŷ = b + w₁g + w₂D + w₃Q + w₄B`

每个输入对应一个线性权重。预测某条记录前，先排除所有与它共享完整 (g,D,Q,B) 特征组合的条目。图中汇总各次留组预测，所选样本对应单独的训练集和系数。

Q 的系数接近 −1 有明确原因，正电荷对应失去电子。若要图模型连 D 也自行推断，就必须先表达哈普托数、桥联方式与目标金属中心。

> **适用范围**  标签与输入来自同一套形式规则。近零误差仅检验特征能否表达这套规则，无法证明稳定性、自旋或合成可行性。

**试着复现**  遗漏哪类信息影响最大？依次记下三种输入的平均绝对误差。

<details>
<summary>核对结果与原因</summary>

40 条留出预测的 MAE 依次为 1.073e、0.617e、接近 0。只数配体时，一个 CO 与一个 Cp 环都算一个。给电子数能区分它们，电荷和金属键再补齐记账公式。最后一步的零误差不能用来判断配合物寿命。

</details>

**读懂这个实验**

- **特征与标签**  特征是提供给模型的输入，标签是用来学习的参考答案。这里族数 g 与给电子数 D 是特征，形式价电子总数是标签。
- **回归权重**  保持其他输入不变，总电荷每增加一个单位，预测值就改变一个 Q 的系数。该系数为 −1 时，预测电子数减少一个。
- **整组留出**  用一部分例子拟合，再用未参与训练的例子评分。若两个异构体的形式输入完全相同，一起留出可减少照搬相同标签的机会。

延伸阅读  [最小二乘与线性模型](https://scikit-learn.org/stable/modules/linear_model.html) · [预处理与标签泄漏](https://scikit-learn.org/stable/common_pitfalls) · [按组划分与交叉验证](https://scikit-learn.org/stable/modules/cross_validation.html) · [量子化学中的图消息传递](https://arxiv.org/abs/1704.01212)

<a id="case-charge"></a>

### 01 · 模型究竟在数谁的电子？

[原课 · 总电荷该算在哪里？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/charge) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/charge)

输入文件把 K[PtCl₃(C₂H₄)]·H₂O 存为电中性的晶体。目标是 Pt 中心的局部电子数，网络却汇总了全部原子，并把 Q 设为 0。

**怎样修正输入与目标的错位？**

- **A**   把 K 记为给体
- **B**   给整个晶体样本加倍权重
- **C**   取配阴离子，Q = −1

<details>
<summary>展开答案与推理</summary>

**C**  目标属于 Pt 片段。去掉反离子和结晶水后保留真正的配体集合，负一价配阴离子在中性法中补上 1e。

</details>

<a id="case-methods"></a>

### 02 · 识别循环论证

[原课 · 两种计数法为何相等？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/methods) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/methods)

学生把已经算好的中性法 VEC 作为特征来预测离子法 VEC。40 个配合物交叉验证全都零误差。

**要考察模型学习特征的能力，应先移除什么？**

- **A**   所有带电配合物
- **B**   等价的中性法总数
- **C**   金属族序数

<details>
<summary>展开答案与推理</summary>

**B**  两种总数编码的是同一个目标。特征已含答案时，留出测试也无济于事。保留独立可得的输入，把两种总数留给一致性检查。

</details>

<a id="case-notation"></a>

### 03 · 在图中表示桥联

[原课 · 分清 η、κ 和 μ](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/notation) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/notation)

图生成器把 Co₂(CO)₈ 中的每个 μ₂-CO 拆成两个独立的端基 CO，模型因而看见十个羰基。

**怎样同时保留组成和连接关系？**

- **A**   一个 CO 连接两个 Co 中心
- **B**   删掉桥联
- **C**   加倍每个 Co 的权重

<details>
<summary>展开答案与推理</summary>

**A**  一个共享节点或多中心边可保留八个配体。随后聚合邻域时，就能区分端基与桥联。

</details>

<a id="case-cbc"></a>

### 04 · 相同分子式，不同配位方式

[原课 · 从配位方式拆出 L 与 X](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/cbc) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/cbc)

配体嵌入只使用元素组成，把 η⁵-Cp 和 η³-Cp 映射成同一向量，尽管环滑移会使给电子数改变 2e。

**哪种输入能区分两态，又不直接给出总电子数？**

- **A**   参与配位的原子集合
- **B**   分子质量
- **C**   文件中的原子顺序

<details>
<summary>展开答案与推理</summary>

**A**  两者原子和配体形式电荷相同。显式配位接触或哈普托数标注能补回缺失的几何信息。

</details>

<a id="case-limits"></a>

### 05 · 先定义预测目标

[原课 · 什么时候 16e 就很合理？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/limits) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/limits)

模型能为 [NiCl₄]²⁻ 和 [Ni(CN)₄]²⁻ 都算出 16e。作者想仅凭这一输出预测磁性。

**新问题需要哪种监督信息？**

- **A**   自旋或磁性标签及几何特征
- **B**   只保留 18e 样本
- **C**   给 VEC 增加小数位

<details>
<summary>展开答案与推理</summary>

**A**  16e 特征把两种不同的自旋排布混在一起。几何和配体场包含计数丢掉的信息，磁性任务需要独立的参考标签。

</details>

<a id="case-bridges"></a>

### 06 · 按母体金属簇划分

[原课 · 双核配合物如何逐中心计数？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/bridges) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/bridges)

Mn₂(CO)₁₀ 的每个 Mn 中心各占一行。一个中心进训练集，另一个被当成独立测试。

**应该怎样改变划分？**

- **A**   同一二聚体留在同一折
- **B**   删去 Mn–Mn 键
- **C**   打乱两个标签

<details>
<summary>展开答案与推理</summary>

**A**  同一二聚体的两个位点共享几何，还可能对称等价。按母体分组可避免把训练位点的变体当作独立测试。

</details>

<a id="lab-field"></a>

## 02 · 配体场与自旋 × 决策树

**哪项特征能区分高低自旋？**

[动手实验](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/field) · 八面体 d⁴ 至 d⁷ · 合成样本

先只提供 d 电子数，再允许使用 Δₒ/P。移除训练集的强场样本，观察模型对强场输入的回答。

`Gini = 1 − p² − (1−p)²`

单层决策树在相邻训练值之间尝试阈值，选择加权基尼不纯度下降最多的切分。叶节点按训练样本投票，平票时拒答。测试使用另一组场强比值。

真实自旋预测很少预先知道 Δₒ/P。可用分子描述符或图网络预测两个自旋态的有符号能差，同时记录两次计算所用几何、泛函、电荷和多重度。

> **适用范围**  这里的标签直接由 Δₒ/P 生成。即使叶节点意见一致，也可能在训练范围之外出错。比值为 1 时简化模型没有偏好，未模拟温度诱导的自旋交叉。

**试着复现**  固定 d⁶ 和 Δₒ/P = 1.30，依次比较只用 d 数、使用比值、只留弱场训练样本。

<details>
<summary>核对结果与原因</summary>

同时有强弱场训练样本时，每种 d 数都平票，32 条测试全部拒答。加入比值后在 1 处分开，答对 32 条。只保留弱场时，叶中仅有高自旋，当前样本被误判，整体只答对 16 条。超出训练范围时，全票也可能出错。

</details>

**读懂这个实验**

- **分类**  类别是高自旋或低自旋这样的离散答案。单层决策树只提一个是非问题，将训练记录分给两个叶节点。
- **基尼不纯度**  设叶中低自旋占比为 p。p = 0.5 时不纯度为 0.5，只有一类时为零。有效切分会降低按各叶样本数加权的不纯度。
- **拒答**  本实验在叶中平票时拒答。评价时也要计入这些行。若只答对 1 条、拒答 31 条，实际作答率只有 1/32。

延伸阅读  [分类树与基尼不纯度](https://scikit-learn.org/stable/modules/generated/sklearn.tree.DecisionTreeClassifier.html) · [过渡金属自旋能差的神经网络研究](https://arxiv.org/abs/1702.05771) · [分类与回归评估指标](https://scikit-learn.org/stable/modules/model_evaluation.html)

<a id="case-octahedral"></a>

### 07 · 何时一个描述符已经足够？

[原课 · 八面体中为何三条 d 轨道较低？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/octahedral) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/octahedral)

分类器只在八面体 d⁴ 至 d⁷ 上训练，却给普通八面体 Cr(III) d³ 标出了“高自旋”。

**怎样处理才符合训练范围？**

- **A**   宣称出现自旋转变
- **B**   改成低自旋
- **C**   标记越界并按规则排出 t₂g³

<details>
<summary>展开答案与推理</summary>

**C**  三条低能轨道正好各占一个电子。在简单 d³ 模型中没有高低自旋竞争，应在分类前先检查适用域。

</details>

<a id="case-spin"></a>

### 08 · 全票一致也会答错

[原课 · 同为 d⁶，为什么磁性不同？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/spin) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/spin)

只用 Δₒ/P 小于 1 的记录训练。测试离子为 d⁶，比值 1.30。命中叶节点中的训练标签全部是高自旋。

**高自旋得票 100% 说明什么？**

- **A**   该叶只见过高自旋样本
- **B**   真实概率为 100%
- **C**   参考规则失效了

<details>
<summary>展开答案与推理</summary>

**A**  比值 1.30 在参考模型中属于低自旋。得票率报告训练组成。缺乏强场观测时，树学不到分界。

</details>

<a id="case-cfse"></a>

### 09 · 恢复能差的符号

[原课 · CFSE 的参照能量在哪里？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/cfse) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/cfse)

目标是 ΔE = E(低自旋) − E(高自旋)。一半来源采用反向定义，合并时未转换。

**首先应怎样改？**

- **A**   增加树深度
- **B**   改用绝对误差当能量
- **C**   统一正负号、单位与态的身份

<details>
<summary>展开答案与推理</summary>

**C**  该约定下 ΔE 为负表示低自旋较有利。反转约定会反转标签，取绝对值则丢失哪一态更有利的信息。

</details>

<a id="case-tetra"></a>

### 10 · 固定 d 数的构型迁移

[原课 · 四面体的分裂次序为何反转？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/tetra) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/tetra)

模型以八面体离子训练，输入却换成分裂按 Δₜ 描述的四面体。表里只把这一列叫作 gap。

**特征定义中应加入什么？**

- **A**   几何、能级顺序和能量单位
- **B**   所有金属通用的常数因子
- **C**   只加盐的颜色

<details>
<summary>展开答案与推理</summary>

**A**  低能组由三条轨道变成两条。4/9 近似要求配体参数可比，不能拿它统一任意体系。

</details>

<a id="case-magnetism"></a>

### 11 · 分开实测磁矩与理想磁矩

[原课 · 怎样由自旋估计磁矩？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/magnetism) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/magnetism)

一个数据集混入了实测 μeff 和同一批化合物由 √[u(u+2)] 生成的数值。目标是预测实验测量。

**哪种评估最有解释力？**

- **A**   留出具有实测磁矩的整组化合物
- **B**   丢掉技术与温度信息
- **C**   把两类值复制到每一折

<details>
<summary>展开答案与推理</summary>

**A**  保留标签来源和条件，在独立实测数据上与纯自旋基线比较。差异可能包括轨道与耦合贡献。

</details>

<a id="case-jt"></a>

### 12 · 被平均值抹掉的畸变

[原课 · 为什么有两条 Cu–O 键较长？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/jt) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/jt)

四短两长的 Cu–O 距离与另一结构的六条等长键有相同均值。模型只接收平均距离。

**哪个额外描述符能拆开这对示例？**

- **A**   氧原子总数
- **B**   距离离散度或排序后的距离
- **C**   把均值从 Å 换成 pm

<details>
<summary>展开答案与推理</summary>

**B**  等长结构的离散度为零。六个距离的排序列表保留四短两长的信息，同时不依赖原子顺序。

</details>

<a id="lab-bond"></a>

## 03 · 金属与配体成键 × 近邻与神经网络

**怎样判断两个金属环境相似？**

[动手实验](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/bond) · tmQM 2024 · 1,440 条量化计算记录

选定测试金属和目标。比较只看族、周期与总电荷的模型和加入近邻几何的模型。可点选散点核对近邻，也可以试着用 Fe 能隙任务比较神经网络训练 30 轮和 120 轮后的两种误差。

`d² = Σⱼ [(xⱼ − x′ⱼ)/sⱼ]²     ŷ = mean(y neighbours)`

仅用训练行估计各维标准差。让最近的 k 条训练记录等权投票，边界并列全部保留。基线始终预测训练集均值。神经网络使用 12 个 tanh 隐藏单元和一个线性输出拟合标准化标签。反向传播计算损失梯度，全批量 Adam 以 0.02 学习率更新权重。各模型均用同一批 24 条留出记录评分。

标签为金属自然电荷和 DFT 的 HOMO–LUMO 轨道能隙。近邻计数与距离是紧凑描述符。消息传递网络还能编码这些描述符丢失的远程连接、配体身份与几何关系。

> **适用范围**  数据采用 GFN2-xTB 几何和闭壳层单重态 TPSSh-D3BJ/def2-SVP 性质。最近四个非氢原子未必都与金属成键。自然电荷与形式氧化态含义不同，轨道能隙也不能直接当成光学激发能。

**试着复现**  选 Fe、HOMO–LUMO 能隙和包含距离的输入，保留 Fe 训练记录。比较神经网络第 30、120 轮，训练误差降低能否带来更好的测试结果？

<details>
<summary>核对结果与原因</summary>

训练 RMSE 从 0.712 降至 0.612 eV，同一批 24 条测试记录的 RMSE 却从 0.633 升至 0.676 eV。追加更新只改善了训练集表现。正式研究应先另留验证集选择停训轮数，再用未参与选择的测试集做一次评估。

</details>

**读懂这个实验**

- **标准化与 k 近邻**  各维特征差都除以该维在训练集中的标准差，再对最近 k 条训练记录的标签求平均。特征空间中的距离与以 Å 表示的原子间距含义不同。
- **训练轮次与反向传播**  一轮会用到全部训练行。这个小网络先用反向传播计算均方误差对各权重的梯度，再由 Adam 根据梯度每轮更新一次参数。
- **MAE、RMSE 与偏差**  若预测减参考的误差为 −1 和 +3 eV，平均绝对误差为 2 eV，均方根误差为 √5 eV，平均偏差为 +1 eV。平方会加重大误差的影响，正偏差表示平均预测偏高。

延伸阅读  [tmQM 2024 数据与方法](https://github.com/uiocompcat/tmQM/tree/ece824419c9006fe66436daf233822b75533b82f) · [tmQM 原始论文（2020 版）](https://doi.org/10.1021/acs.jcim.0c01041) · [近邻回归与距离](https://scikit-learn.org/stable/modules/neighbors.html) · [多层感知机与反向传播](https://scikit-learn.org/stable/modules/neural_networks_supervised.html) · [Adam 优化算法](https://arxiv.org/abs/1412.6980) · [量子化学中的图消息传递](https://arxiv.org/abs/1704.01212) · [NIST 能量单位换算](https://physics.nist.gov/cuu/Constants/factorlist.html)

<a id="case-dcd"></a>

### 13 · 让分子图识别侧向配位

[原课 · 烯烃配位的两支箭头](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/dcd) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/dcd)

蔡斯盐的图表示只把 Pt 与乙烯的一颗碳相连，模型因而把 η² 配位与局域 Pt–C σ 键混淆。

**哪种输入更能保留实际配位方式？**

- **A**   按字母顺序的第一颗碳
- **B**   只有电子总数
- **C**   两条 Pt···C 接触和 C=C 单元

<details>
<summary>展开答案与推理</summary>

**C**  保留两处接触和烯烃键，再用几何特征表达侧向取向。接触并不必然等于完整的单键。

</details>

<a id="case-carbonyl"></a>

### 14 · 看似有用的特征何时泄漏标签？

[原课 · M–C 相互作用增强时，C–O 为何变软？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/carbonyl) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/carbonyl)

能隙回归器使用几何，以及同一次 DFT 作业得到的 HOMO 和 LUMO 能量，并声称可以替代这次计算。

**怎样检验它是否真的节约计算？**

- **A**   把两个能量四舍五入
- **B**   只用 DFT 之前可得的特征
- **C**   只报训练误差

<details>
<summary>展开答案与推理</summary>

**B**  两个轨道能量相减已经给出标签。tmQM 实验使用结构描述符和总电荷，排除两个前线能级。获取 GFN2-xTB 几何本身仍需要计算成本。

</details>

<a id="case-phosphine"></a>

### 15 · 让不同量纲的特征可比较

[原课 · 拆开膦配体的位阻与电子效应](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/phosphine) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/phosphine)

近邻检索同时使用以 cm⁻¹ 表示的 TEP 和以度表示的锥角。将度换成弧度后，第一近邻变了。

**哪种预处理能消除这种单位依赖，并避开测试数据？**

- **A**   只用训练样本计算尺度
- **B**   按配体名排序
- **C**   用所有样本计算尺度

<details>
<summary>展开答案与推理</summary>

**A**  用训练集标准差归一化差值，可抵消正比例单位变换。这样仍不能保证两个描述符具有同等化学重要性。

</details>

<a id="case-carbene"></a>

### 16 · 一个官能团标签掩盖两类电子结构

[原课 · M=C 的两种极限图景](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/carbene) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/carbene)

模型主要从 Fischer 卡宾学习亲核进攻位点的排序，现在要给高价 Mo 亚烷基打分。

**怎样最直接检验这次迁移？**

- **A**   重复熟悉的 W 样本
- **B**   遮掉元素名
- **C**   整类亚烷基留出测试

<details>
<summary>展开答案与推理</summary>

**C**  两类都有 M=C，极化方向却可能不同。要用目标家族的独立反应性标签评估，再判断排序能否使用。

</details>

<a id="case-dihydrogen"></a>

### 17 · 检查数据中缺失的氢

[原课 · H–H 键还在吗？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/dihydrogen) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/dihydrogen)

一个紧凑的环境向量只看最近四个非氢原子。η²-H₂ 配合物与二氢化物的重原子环境几乎相同。

**哪项特征最直接帮助识别完整 H₂？**

- **A**   只有金属周期
- **B**   H–H 距离及其不确定性
- **C**   配体总质量

<details>
<summary>展开答案与推理</summary>

**B**  紧凑描述符丢掉了这个坐标。H–H 间距和同位素敏感证据可以补充信息。氢坐标缺失不能当成已观测到 H–H 键断裂。

</details>

<a id="case-nitrosyl"></a>

### 18 · 分清电荷标签的定义

[原课 · 亚硝酰基与氧化态的歧义](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/nitrosyl) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/nitrosyl)

近邻模型给出亚硝酰基配合物的分数金属自然电荷。学生直接四舍五入，把结果当作形式氧化态。

**哪种比较在科学上更一致？**

- **A**   用同一种布居分析的结果作参照
- **B**   将所有电荷归零
- **C**   取整后与氧化态比较

<details>
<summary>展开答案与推理</summary>

**A**  布居分析划分电子密度。氧化态则依赖形式电子归属与 NO 记账约定。对氧化还原活性配体，两种量的区别尤其重要。

</details>

<a id="lab-spectra"></a>

## 04 · 光谱与结构 × 贝叶斯推断

**漏掉一条羰基峰会误判结构吗？**

[动手实验](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/spectra) · 8 种理想骨架 · 模拟峰检出

从顺式四羰基出发，让红外少检出一条峰。逐步加入拉曼峰数、静态 ¹³C 环境数或 CO 配体总数，观察哪些结构仍然可能。

`P(m | n,p) = C(n,m) pᵐ (1−p)ⁿ⁻ᵐ`

先给八种候选骨架相同的先验权重。假定每条允许的红外频率独立地以概率 p 被检出，在 n 条中看到 m 条的似然服从二项模型。勾选的其他计数要求精确吻合，将剩余似然归一化为总和一。

用完整谱图训练的模型还可利用线形与强度。评估时应将同一化合物的重复光谱放在同组，并检查换仪器或分辨率后的表现。

> **适用范围**  这些概率取决于八个候选和设定的检出模型。峰重叠、假阳性与混合物都可能违反假设。即使只剩一个候选，也无法单独确证未知结构。

**试着复现**  选 cis-M(CO)₄L₂、漏一条红外带、检出率 80%。只给红外时，为什么真实结构没有排第一？

<details>
<summary>核对结果与原因</summary>

三条理想带恰好检出三条的似然为 0.8³ = 0.512。四条理想带恰好检出三条的似然为 4 × 0.8³ × 0.2 = 0.4096。等先验归一化后，顺式结构仅占 28.6%。若拉曼计数完全可信，补入四个拉曼频率后，八个候选里只剩它。

</details>

**读懂这个实验**

- **先验概率**  看到谱带前，八种候选骨架各分得 1/8。若样本来源改变，合理的先验分布也可能不同。
- **似然**  逐一假设候选骨架成立，问仪器模型有多大概率恰好给出观测峰数。每漏一条谱带都会贡献因子 1 − p。
- **后验概率**  先验乘以似然，再除以所有候选的这类乘积之和。若总和为零，假设与观测冲突，无法归一化为后验概率。

延伸阅读  [贝叶斯定理与先验](https://stats.libretexts.org/Bookshelves/Probability_Theory/Probability_Mathematical_Statistics_and_Stochastic_Processes_%28Siegrist%29/02%3A_Probability_Spaces/2.04%3A_Conditional_Probability) · [二项分布与检出概率](https://stats.libretexts.org/Bookshelves/Introductory_Statistics/Introductory_Statistics_%28Lane%29/05%3A_Probability/5.07%3A_Binomial_Distribution) · [机器学习与红外结构解析](https://www.nature.com/articles/s42004-024-01341-w)

<a id="case-ir-active"></a>

### 19 · 给模型正确的观测标签

[原课 · 六条 CO 键为何只见一个红外峰？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/ir-active) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/ir-active)

表中将 Cr(CO)₆ 的 T₁ᵤ 三个分量标成三条峰，但分类目标是不同的红外允许频率数。

**理想模型下应标成几条？**

- **A**   3
- **B**   1
- **C**   6

<details>
<summary>展开答案与推理</summary>

**B**  三个分量简并，只贡献一个频率。模式维数与允许谱带数应分列记录。

</details>

<a id="case-cis-trans"></a>

### 20 · 消失的第四条峰

[原课 · 如何用红外区分顺式与反式？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/cis-trans) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/cis-trans)

理想顺式 M(CO)₄L₂ 有四条允许谱带，每条独立检出的概率是 0.8。仪器只分辨出三条。

**已知允许四条时，恰好检出三条的概率是多少？**

- **A**   0.4096
- **B**   0.5120
- **C**   0.1024

<details>
<summary>展开答案与推理</summary>

**A**  漏掉的峰有四种选择。4 × 0.8³ × 0.2 = 0.4096。这是似然，要得到后验还需要先验和竞争结构。

</details>

<a id="case-fac-mer"></a>

### 21 · 组合两类证据

[原课 · 在三羰基中寻找反位对](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/fac-mer) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/fac-mer)

纯的静态 M(CO)₃L₃ 只测到两条红外峰，第三条可能漏检。羰基碳的 ¹³C 位点数之比为二比一。

**若核磁位点数准确，哪种候选保留？**

- **A**   fac
- **B**   mer
- **C**   两者等可能

<details>
<summary>展开答案与推理</summary>

**B**  经式有两类静态位点，面式只有一类。只看可能漏检的红外峰，歧义会更多。

</details>

<a id="case-mass"></a>

### 22 · 同位素体是否算独立测试对象？

[原课 · 不削弱键也能让峰红移吗？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/mass) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/mass)

对每张 ¹²CO 光谱用谐振子公式生成一张 ¹³CO 版本。随机划分把原谱和衍生谱放到了两边。

**评价新配合物的泛化能力时应该怎么分？**

- **A**   随机拆分峰
- **B**   同一母体的同位素体放在一组
- **C**   复制原始谱

<details>
<summary>展开答案与推理</summary>

**B**  生成光谱继承母体力常数。先按母体配合物划分，再做增强，避免近似副本跨集合。

</details>

<a id="case-berry"></a>

### 23 · 给数据加上时间尺度

[原课 · 两类位点为何只见一个核磁信号？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/berry) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/berry)

刚性 Fe(CO)₅ 的几何表有两类羰基位点，快速交换核磁实验却只有一个平均 ¹³C 信号。

**模型该怎样处理这两个标签？**

- **A**   平均成 1.5
- **B**   删掉实验记录
- **C**   区分静态位点与观测信号

<details>
<summary>展开答案与推理</summary>

**C**  两个标签对应不同观测量。预测实测信号还需交换条件与测量元数据，例如温度。

</details>

<a id="case-transfer"></a>

### 24 · 能用轨道能隙当吸收峰标签吗？

[原课 · 激发电子去了哪里？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/transfer) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/transfer)

训练集把基态 DFT 的 HOMO–LUMO 能隙标作最低可见吸收。目标配合物中还有强 MLCT 跃迁。

**哪种参照适合这个光学任务？**

- **A**   仅基态轨道能隙
- **B**   以 e 为单位的形式电荷
- **C**   有指认和测量条件的光谱数据

<details>
<summary>展开答案与推理</summary>

**C**  实测谱带取决于激发态、跃迁强度和环境。基态轨道能隙可以作为描述符，光学目标则需要自己的标签。

</details>

<a id="lab-steps"></a>

## 05 · 基元反应 × 反应指纹检索

**能凭始末状态识别机理吗？**

[动手实验](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/steps) · 9 条标注过的反应动画

从配体取代例子开始，先只给出 ΔOS 和 ΔVEC。再加入键变化，最后提供转移与中间体证据。并列候选都可以回到动画逐步检查。

`distance = Σ observed [queryⱼ ≠ templateⱼ]`

把每条示例反应编码为观测向量。只在已展示的维度统计不匹配数，保留所有零距离候选。每种转化只有一个模板，适合演示检索，无法提供独立的准确率估计。

反应机器学习中，原子映射将反应物与产物对齐，便于提取键变化。预测未知产物时应避免使用产物衍生特征。这里的任务是得到观测后的回顾性识别。

> **适用范围**  最后一组证据包含环滑移等净反应式无法显示的事件。零表示该示例中没有出现这一事件。目录之外仍可能有其他机理。

**试着复现**  以配体取代为例，逐层加入证据。九段动画中各有几段符合条件？

<details>
<summary>核对结果与原因</summary>

相容候选从 4 个变为 3 个，再变为 1 个。这里的环滑移、σ 键复分解和转金属化也满足 ΔOS = ΔVEC = 0。键变化排除 σ 键复分解，随后看见 CO 离去、没有环滑移和来自硼的转移，就能锁定这段取代动画。

</details>

**读懂这个实验**

- **反应指纹**  用一组特征概括转化。以新生 M–H 键为例，有记为 1，没有记为 0，尚未揭示则保留为未知。
- **汉明距离**  只统计已知位置的不匹配数。若 ΔOS 相同而 ΔVEC 不同，这两项合计距离为 1，与差值大小无关。
- **目标泄漏**  回顾性识别反应步骤时可以查看产物。若要在反应前预测产物，就不能把从产物提取的键变化用作输入。

延伸阅读  [反应指纹与反应分类](https://pubmed.ncbi.nlm.nih.gov/25541888/) · [有机反应的原子映射](https://www.nature.com/articles/s41467-024-46364-y) · [预处理与标签泄漏](https://scikit-learn.org/stable/common_pitfalls)

<a id="case-substitution"></a>

### 25 · 相同终点，不同路径

[原课 · 取代时哪个配体先动？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/substitution) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/substitution)

两个中性配体互换，OS 和 VEC 的净变化均为零。九个模板中另有几种转化也符合 (0,0)。

**此时检索工具应该怎样报告？**

- **A**   一律选择解离
- **B**   列出并列候选，寻找区分证据
- **C**   把第一项当成 100% 概率

<details>
<summary>展开答案与推理</summary>

**B**  模板顺序没有证据意义。进入配体的动力学级数或低配位物种的直接观测可以帮助区分路径。

</details>

<a id="case-oa"></a>

### 26 · 反应窗口从哪里开始？

[原课 · 断一条键，形成两条键](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/oa) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/oa)

一条记录从游离 H₂ 开始，另一条从 H₂ 已经作为 L 型配体结合时开始。两者都到达顺式二氢化物。

**移动起点时，哪个标签会变化？**

- **A**   金属种类
- **B**   最终氢负配体数
- **C**   价电子总数净变化

<details>
<summary>展开答案与推理</summary>

**C**  配位已经增加两个电子。从游离底物起算 ΔVEC 为 +2，仅从已配位 H₂ 断裂起算则为零。训练前要对齐步骤边界。

</details>

<a id="case-re"></a>

### 27 · 分子图缺少了哪个几何特征？

[原课 · 平面四方钯上的哪两个基团能偶联？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/re) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/re)

两个平面四方钯配合物有相同原子和键表，芳基却分别处于顺位与反位。只看连接的模型给出相同的直接偶联分数。

**最能区分排列的是哪个特征？**

- **A**   C–Pd–C 键角
- **B**   原子总数
- **C**   金属族数

<details>
<summary>展开答案与推理</summary>

**A**  夹角能区分相邻与相对的基团。预测直接消除时还应分开记录前置异构化与实际偶联。

</details>

<a id="case-migration"></a>

### 28 · 用示踪标记审查原子映射

[原课 · 跟踪 CO 插入中的碳](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/migration) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/migration)

映射器把外来 ¹³CO 的碳分到锰迁移后生成的酰基里。抑制交换的捕获实验却在端基 CO 中找到标记。

**该怎样处理这项冲突？**

- **A**   删除同位素信息
- **B**   按示踪位置复核映射
- **C**   原子守恒就直接接受

<details>
<summary>展开答案与推理</summary>

**B**  元素守恒允许多个 CO 之间存在不同映射。在题设条件下，示踪可区分原有配位 CO 与后续进入的捕获 CO。

</details>

<a id="case-beta"></a>

### 29 · 二面角是周期变量

[原课 · 这个烷基能发生 β-氢消除吗？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/beta) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/beta)

可行性分类器把 359° 与 1° 的 M–Cα–Cβ–H 二面角判为相距很远，而对齐条件以 0° 为中心。

**哪组输入保留周期邻近性？**

- **A**   φ, φ²
- **B**   sin φ, cos φ
- **C**   φ, 2φ

<details>
<summary>展开答案与推理</summary>

**B**  在圆上二者只差 2°。使用三角函数前要正确转换角度单位，顺位空位是否可用还要单独编码。

</details>

<a id="case-exchange"></a>

### 30 · 筛查不合适的氧化态假设

[原课 · d⁰ 金属如何活化 H₂？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/exchange) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/exchange)

用晚过渡金属氧化加成训练的模型，从 d⁰ Zr(IV) 提出了 Zr(VI) 二氢化物。实际观测的是 Zr–H 与 R–H。

**先检查哪种候选？**

- **A**   氧化态不变的四中心交换
- **B**   照搬晚金属指认
- **C**   忽略电子收支

<details>
<summary>展开答案与推理</summary>

**A**  按简单第 4 族模型，+VI 会给出不可能的 d 电子数。σ 键复分解候选保持 Zr(IV)，可通过一致性检查，仍需机理证据。

</details>

<a id="lab-cycles"></a>

## 06 · 催化循环 × 贝叶斯优化

**下一次应该评估哪个催化剂候选？**

[动手实验](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/cycles) · 49 个虚拟候选 · 12 次评估预算

从四个已有分数的候选开始。可点选任意未评估方格，或采纳模型建议。调高 β 会提高不确定性的权重。用相同起点和预算比较策略。

`UCB(x) = μ(x) + β σ(x)`

用两个抽象坐标表示电子与位阻描述符。高斯过程按观测点间的距离估计均值 μ 和潜在函数标准差 σ。只有选中后才揭示新分数。采集分数可以超出观测分数的范围。

规划偶联筛选前，先决定目标是产率、选择性、周转数或受约束的组合。重复测量波动、催化剂失活和失败记录都会影响下一次选择。

> **适用范围**  分数来自人为构造的无量纲确定性曲面。这里没有优化真实反应。核函数与噪声尺度固定，较大的 β 既可能找到第二个峰，也可能耗尽有限预算。

**试着复现**  每次都接受模型建议，先固定 β = 2，再重置并改为 β = 4。更多探索一定更好吗？

<details>
<summary>核对结果与原因</summary>

β = 2 时，第 6 次评估找到 E6，得 91.4 分。β = 4 时，用完预算仍以起点 F6 的 68.1 分最高。纯利用在第 8 次也能找到 E6。结论依赖起始四点、分数曲面和预算，需比较多轮不同任务才能评价策略优劣。

</details>

**读懂这个实验**

- **代理模型**  高斯过程利用已揭示的分数和相似性规则，估计其他位置的均值 μ 与不确定性 σ。不确定性取决于假设的核函数与噪声。
- **采集函数**  置信上界按 μ + βσ 排列未评估的点。若 μ = 40、σ = 8、β = 2，选点分数是 56，预测均值仍为 40。
- **探索与利用**  利用偏向高预测均值，探索偏向高不确定区域。固定评估次数后比较各策略达到的最高分，才能看出取舍。

延伸阅读  [高斯过程回归（第 2 章）](https://gaussianprocess.org/gpml/chapters/RW2.pdf) · [高斯过程与上置信界策略](https://arxiv.org/abs/0912.3995) · [化学反应的贝叶斯优化](https://www.nature.com/articles/s41586-021-03213-y)

<a id="case-hydrogenation"></a>

### 31 · 区分催化剂投料量和活性物种

[原课 · 为何补加膦可能减慢加氢？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/hydrogenation) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/hydrogenation)

两次实验的威尔金森催化剂投料相同，游离 PPh₃ 浓度不同，初始速率也不同。

**数据表应保留什么？**

- **A**   合并为一个平均速率
- **B**   分列游离配体与金属总量
- **C**   只保留催化剂名称

<details>
<summary>展开答案与推理</summary>

**B**  膦配位会改变不饱和 Rh 的比例。即使金属投料相同，游离配体浓度不同仍然属于不同条件。

</details>

<a id="case-suzuki"></a>

### 32 · 模拟不偷看答案的优化

[原课 · 两个芳基怎样在钯上汇合？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/suzuki) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/suzuki)

回放一组铃木偶联筛选时，数据库已经有完整分数。优化器只能看到四个初始观测，之后还有八次测量机会。

**未揭示分数什么时候可以进入模型？**

- **A**   拟合首个代理模型之前
- **B**   选定该候选之后
- **C**   用真实分数给未测候选排序时

<details>
<summary>展开答案与推理</summary>

**B**  决策策略只能根据已经观测到的数据选择。让未测分数指引选择，会使所谓搜索优势变成循环论证。

</details>

<a id="case-heck"></a>

### 33 · 产率与选择性可能不一致

[原课 · 赫克反应中的双键如何恢复？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/heck) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/heck)

两个虚拟赫克候选的总产物分数分别为 0.90 和 0.80，其中目标异构体占比分别为 0.50 和 0.90。目标是特定异构体的产率。

**应该选哪个得分？**

- **A**   0.80 × 0.90
- **B**   二者并列
- **C**   0.90 × 0.50

<details>
<summary>展开答案与推理</summary>

**A**  第二个候选的目标产物分数为 0.72，高于第一个的 0.45。只优化总产率会选错。

</details>

<a id="case-monsanto"></a>

### 34 · 在反应网络中守恒原子

[原课 · 乙酸的羰基碳来自哪里？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/monsanto) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/monsanto)

一段生成式机理摘要把乙酸的两个碳都归到同一个甲醇分子，列出的催化剂状态看起来合理。

**哪条独立约束能抓住错误？**

- **A**   原子守恒与逐原子来源
- **B**   词元概率
- **C**   中间体个数

<details>
<summary>展开答案与推理</summary>

**A**  总反应中甲醇贡献一个碳，CO 贡献另一个。即使正确再生催化剂，底物原子来源仍可能分配错误。

</details>

<a id="case-chauvin"></a>

### 35 · 识别等价的复分解记录

[原课 · 金属杂四元环从哪一侧打开？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/chauvin) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/chauvin)

同一对肖万复分解产物仅因书写顺序相反，就被模型视为不同结果。文件中的原子顺序也不同。

**产物该怎样表示？**

- **A**   只保留第一种产物
- **B**   删除键级
- **C**   保留立体信息的无序多重集

<details>
<summary>展开答案与推理</summary>

**C**  多重集既保留化学计量上的重复次数，又忽略任意排列。应区分真正的立体异构体，示踪任务还须保留同位素标记。

</details>

<a id="case-growth"></a>

### 36 · 避免模型记住链长

[原课 · 链在增长，活性位点如何再生？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/growth) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/growth)

一条茂锆链增长轨迹贡献数千帧连续插入构型。把相邻帧随机分开后，验证损失看起来很小。

**哪种划分更能检验新轨迹？**

- **A**   复制后半程帧
- **B**   奇偶帧划分
- **C**   整条独立轨迹留出

<details>
<summary>展开答案与推理</summary>

**C**  邻近帧共享几何和历史。应留出独立轨迹。如果要推广至新催化剂，还应留出催化剂家族。

</details>

<a id="lab-rates"></a>

## 07 · 动力学 × 物理引导回归

**温度外推能走多远？**

[动手实验](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/rates) · 12 个合成速率 · 9 个拟合、3 个测试

先拟合 ln k 对温度的直线，再换成艾林坐标。将穿插在训练温度间的测试点改为最高三个温度。扰动只作用在训练值上。

`ln(k/T) = ln(kB/h) + ΔS‡/R − ΔH‡/(RT)`

同一个合成反应取 ΔH‡ = 65 kJ mol⁻¹、ΔS‡ = −25 J mol⁻¹ K⁻¹、κ = 1。两条直线都用最小二乘拟合，统一还原到 ln k 后比较误差。横轴用 1000/T、焓以焦耳表示时，艾林斜率为 −ΔH‡/(1000R)。

可先建立机理基线，再学习残差。整组留出反应或温度，在相同条件下比较误差。此处速率常数取 s⁻¹，温度取 K。

> **适用范围**  合成数据恰好遵循艾林方程，因此变换后的模型具有先验优势。机理改变、隧穿或物种分布变化都可能让实测曲线偏离直线。

**试着复现**  留出 360–380 K。先在无扰动时比较两种拟合，再把训练扰动幅度调到 0.50。

<details>
<summary>核对结果与原因</summary>

直接对温度作线性拟合时，测试 ln k 的 MAE 为 0.6997。换成艾林坐标，显示精度内误差为零，恢复 65 kJ mol⁻¹ 和 −25 J mol⁻¹ K⁻¹。加入上述扰动后，艾林模型 MAE 变为 0.0424。变换表达了生成规律，估计斜率仍受噪声影响。

</details>

**读懂这个实验**

- **归纳偏置**  选择坐标会让某些函数更容易被表达。以 1/T 为横轴拟合直线，预先引入了直接对 T 拟合直线所没有的温度依赖关系。
- **外推**  在 280 与 300 K 训练点之间预测 290 K 是内插。若最高训练温度为 350 K，预测 380 K 就是外推。
- **对数残差**  用预测 ln k 减去参考 ln k。残差为 ln 2 表示预测速率常数是参考值的两倍，−ln 2 表示一半。

延伸阅读  [最小二乘与线性模型](https://scikit-learn.org/stable/modules/linear_model.html) · [机理信息与活化能预测](https://pubs.rsc.org/en/content/articlelanding/2021/sc/d0sc04896h) · [分类与回归评估指标](https://scikit-learn.org/stable/modules/model_evaluation.html)

<a id="case-barriers"></a>

### 37 · 能垒标签的零点

[原课 · 能垒从哪个谷底量起？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/barriers) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/barriers)

两份计算在同一能量标尺上都给出 +70 kJ/mol 的过渡结构，反应物势阱分别位于 0 和 +15。模型学习的是正向活化自由能。

**目标列应填哪一对？**

- **A**   70, 70
- **B**   70, 55
- **C**   70, 85

<details>
<summary>展开答案与推理</summary>

**B**  每条记录都要减去对应反应物势阱的能量。直接学习过渡态绝对能量会把任意参照混入目标。

</details>

<a id="case-eyring"></a>

### 38 · 变换后的模型为何占优？

[原课 · 怎样把活化自由能换成速率常数？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/eyring) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/eyring)

在无训练噪声时，艾林模型精确恢复 65 kJ/mol 和 −25 J/(mol K)，并在最高三个留出温度上准确预测。

**最有依据的结论是什么？**

- **A**   无需再做动力学测量
- **B**   所有反应都能精确外推
- **C**   拟合形式与数据生成式一致

<details>
<summary>展开答案与推理</summary>

**C**  合成数据固定了 ΔH‡ 和 ΔS‡，变换后天然呈线性。检验真实机理仍需独立实测。

</details>

<a id="case-selectivity"></a>

### 39 · 把能垒误差传播到产物比

[原课 · 小能垒差如何放大成产物比例？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/selectivity) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/selectivity)

模型把 ΔG‡B − ΔG‡A 高估了 RT ln 2。假设两条路径不可逆且指前因子相同。

**预测的 A/B 比值如何变化？**

- **A**   加倍
- **B**   减半
- **C**   增加两个百分点

<details>
<summary>展开答案与推理</summary>

**A**  乘性误差为 exp[(RT ln 2)/(RT)] = 2。能垒差中较小的绝对误差也可能明显影响选择性比值。

</details>

<a id="case-ligand-rate"></a>

### 40 · 别把测量安排学成因果关系

[原课 · 为什么更多配体会抑制催化？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/ligand-rate) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/ligand-rate)

高配体浓度的实验全部在较低温度下测量。速率模型给配体浓度分配了很大的负权重。

**怎样分辨抑制效应与混杂因素？**

- **A**   将速率取整
- **B**   保持温度可比，改变配体浓度
- **C**   按相同混杂方式继续测量

<details>
<summary>展开答案与推理</summary>

**B**  温度与配体浓度共同变化。匹配条件有助于分离影响。回归系数大，仍不能独立证明某种结合平衡。

</details>

<a id="case-kie"></a>

### 41 · 成对处理同位素记录

[原课 · 氘代实验能证明什么？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/kie) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/kie)

同条件下模型预测 ln kH = −2.0、ln kD = −3.1。报告需要 kH/kD。

**怎样还原正确比值？**

- **A**   exp(−1.1)
- **B**   exp(1.1)
- **C**   (−2.0)/(−3.1)

<details>
<summary>展开答案与推理</summary>

**B**  先将匹配条件下的对数速率相减再取指数，得到约 3.00。按反应身份划分时，同位素配对应保留在一起。

</details>

<a id="case-turnover"></a>

### 42 · 周转频率数据的时间窗口

[原课 · 周转数与周转频率如何区分？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/turnover) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/turnover)

一篇论文报告第一分钟内的 100 h⁻¹，另一篇报告全天平均 60 h⁻¹。排序模型把它们视为可以互换的标签。

**可复用记录还应包括什么？**

- **A**   只保留较大的值
- **B**   只保留催化剂名称
- **C**   时间窗口、单位与催化剂分母

<details>
<summary>展开答案与推理</summary>

**C**  活化与失活都会影响平均速率。统一单位仍无法统一时间窗口，也无法区分总金属量与活性位点数。

</details>

<a id="lab-cases"></a>

## 08 · 综合推断 × 保形预测

**标称 90% 的区间能覆盖新金属吗？**

[动手实验](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/cases) · tmQM · 独立校准集

选择 Fe，比较训练与校准中有铁和完全无铁时同一批 24 条记录的表现。提高目标覆盖率，再看区间宽度怎样变化。

`r = ceil[(ncal + 1) × target]     I(x) = ŷ ± error₍ᵣ₎`

先拟合近邻模型。在独立校准集上将绝对残差升序排列，第 r 小的误差作为统一半宽。最后才与所选金属的留出标签比对。校准池混合了不同金属。

分割保形预测在可交换性条件下提供边际覆盖保证，不能把它当作某种金属或单个分子的保证。应分组核对失效样本，模型选择后另留独立数据做最终评估。

> **适用范围**  整种金属留出会刻意改变数据分布。区间很窄或本次 24/24 均命中，都不能证明未来结构可靠。反复切换后的结果只作探索。

**试着复现**  预测 Fe 自然电荷，包含距离，k = 5，目标覆盖率 90%。切换是否排除 Fe。哪组区间漏掉更多样本？

<details>
<summary>核对结果与原因</summary>

保留 Fe 时区间半宽约 0.440 e，命中 17/24。排除 Fe 后半宽约 0.412 e，命中 13/24。校准群体发生变化。总体目标不能保证每个金属子组都有 90% 覆盖率，分布偏移时尤其如此。仅 24 条记录的估计也会有明显波动。

</details>

**读懂这个实验**

- **校准集**  先拟合预测器，再用另一批记录的绝对误差确定区间宽度。最后的测试行不参与这两个步骤。
- **边际覆盖率**  统计有多少参考值落在相应预测区间内。总体目标针对从目标群体抽取的未来样本，单独选出一种金属后表现可能很不同。
- **可交换性**  常用覆盖保证要求调换校准分数与新样本分数的次序后，其联合分布不变。整组留出一种金属可能破坏这一条件。

延伸阅读  [保形预测与覆盖率](https://arxiv.org/abs/2107.07511) · [按组划分与交叉验证](https://scikit-learn.org/stable/modules/cross_validation.html) · [tmQM 2024 数据与方法](https://github.com/uiocompcat/tmQM/tree/ece824419c9006fe66436daf233822b75533b82f) · [分类与回归评估指标](https://scikit-learn.org/stable/modules/model_evaluation.html)

<a id="case-redox-pairs"></a>

### 43 · 检验迁移时保留完整分子家族

[原课 · 两种夹心分子，氧化后磁性为何相反？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/redox-pairs) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/redox-pairs)

氧化还原数据中，中性茂金属全在训练集，对应阳离子全在测试集。预期应用却是全新的配体骨架。

**哪种划分真正对应应用目标？**

- **A**   只留出电荷符号
- **B**   重新随机打乱行
- **C**   整组留出配体骨架

<details>
<summary>展开答案与推理</summary>

**C**  熟悉骨架上的电荷态迁移与推广到全新骨架是两个问题。每个骨架的不同氧化还原态应留在同一组。

</details>

<a id="case-nonclassical"></a>

### 44 · 识别训练范围外的电荷

[原课 · 为什么峰会高于游离 CO？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/nonclassical) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/nonclassical)

学生想给 [Fe(CO)₆]²⁺ 估分。但此版 tmQM 中的总电荷仅有 −1、0 或 +1。

**怎样回答更可靠？**

- **A**   只要闭壳层就可靠
- **B**   把 +2 标为适用域外
- **C**   自动截断为 +1

<details>
<summary>展开答案与推理</summary>

**B**  未见过的电荷态可能同时改变电子结构与特征分布。来自原总体的常规校准区间无法保证在这里仍有同样覆盖率。

</details>

<a id="case-trans-effect"></a>

### 45 · 用正确的标签验证

[原课 · 键更长，还是取代更快？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/trans-effect) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/trans-effect)

模型声称能预测动力学反位效应，但只用一组晶体学 Pt–Cl 键长进行验证。

**缺少哪类测试数据？**

- **A**   更多晶体图片
- **B**   可比的配体取代速率常数
- **C**   更多键长

<details>
<summary>展开答案与推理</summary>

**B**  键长描述基态反位影响。要验证动力学主张需使用匹配的速率数据，结构信息则可以保留为输入。

</details>

<a id="case-aldehyde"></a>

### 46 · 先校准，再查看测试集

[原课 · 画出醛产物的碳来源](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/aldehyde) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/aldehyde)

醛选择性模型把 99 条独立校准记录的绝对残差排序，据此确定区间半宽。目标边际覆盖率为 90%。

**分割保形预测取从 1 开始的第几项？**

- **A**   90
- **B**   89
- **C**   99

<details>
<summary>展开答案与推理</summary>

**A**  修正后的排序位置为 ceil[(99 + 1) × 0.90] = 90。测试集残差留给后续覆盖率检查。

</details>

<a id="case-last-bond"></a>

### 47 · 相同产物背后的不同末步

[原课 · 释放产物前，最后形成哪条键？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/last-bond) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/last-bond)

经典与修正硅氢加成机理可以通向同一产物。模型只按最终产物连接关系评分。

**预测正确能说明什么？**

- **A**   恢复了产物连接图
- **B**   证明发生 Pt–H 插入
- **C**   已经确定控速步骤

<details>
<summary>展开答案与推理</summary>

**A**  产物层面的测试无法分辨 C–Si 与 C–H 键的形成顺序。机理标签还需中间体或同位素示踪等额外观测。

</details>

<a id="case-isomer-evidence"></a>

### 48 · 候选缺失时的高分

[原课 · 用两张谱推断未知构型](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/isomer-evidence) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/isomer-evidence)

分类器在八个理想骨架内归一化得分。样品实际是混合物，但标签集合没有混合物类别。一个类别几乎得到全部权重。

**哪项结论有依据？**

- **A**   样品必然纯净
- **B**   仪器没有误差
- **C**   得分以候选集合为条件

<details>
<summary>展开答案与推理</summary>

**C**  归一化只在给定候选之间分配权重。指认未知物前，应检查未解释的峰、考虑混合物并允许拒答。

</details>

<a id="lab-symmetry"></a>

## 09 · 轨道与对称性 × 对称性感知特征

**坐标平方后，模型丢失了什么？**

[动手实验](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai-lab/symmetry) · 96 个训练方向 · 240 个测试方向

先用 x²、y² 拟合 dxy，再加入交叉项。换成 dx²−y² 重做。仅用北半球训练时，比较沿大圆的带符号预测。

`dxy ∝ xy     dx²−y² ∝ x²−y²     dz² ∝ 3z²−1`

在指定基函数上用线性回归拟合实 d 轨道的带符号振幅。单位球满足 x²+y²+z² = 1，截距与两项坐标平方即可表示 z²。完整基组还含 xy、xz 和 yz。评分使用的球面测试方向与图示大圆截面不同。

刚性旋转整个结构时，预测的标量能量应保持不变。轨道分量与力矢量则按坐标系旋转规律变换。等变神经网络把这些变换规律写入特征与网络层。

> **适用范围**  这里是在统一相位约定下对已知角向函数做定轴回归，省略径向部分。没有训练等变神经网络或量子势能模型。

**试着复现**  用全球面训练，只给坐标平方项，比较 dxy 与 dx²−y²，再恢复交叉项。

<details>
<summary>核对结果与原因</summary>

只给 x² 和 y² 时，dxy 的测试 MAE 为 0.3677，dx²−y² 已在显示精度内拟合准确。单独反转 x，平方项不变，xy 却变号，原有输入无法分辨这对 dxy 标签。补上 xy 后可恢复缺失信息，误差接近零。

</details>

**读懂这个实验**

- **输入表示**  考虑 (x,y,z) 与 (−x,y,z)。若都编码成 (x²,y²)，确定性模型必然对两者给出同一结果，即使 dxy 已变号。
- **不变性**  无外场的孤立配合物刚性旋转后，标量能量不变。成对原子间距在同一旋转下也保持不变。
- **等变性**  旋转几何构型时，各原子受力矢量也应一起旋转。一般旋转下，五个 d 分量会按相应的线性变换彼此混合。

延伸阅读  [分子哈密顿量的等变表示](https://arxiv.org/abs/2109.12083) · [欧氏对称性与等变神经网络](https://arxiv.org/abs/2207.09453) · [最小二乘与线性模型](https://scikit-learn.org/stable/modules/linear_model.html)

<a id="case-phase"></a>

### 49 · 相位翻转算预测错误吗？

[原课 · 轨道的两种颜色表示什么？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/phase) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/phase)

两个电子结构程序给出同一条孤立非简并实轨道，整体符号却相反。直接逐点计算平方误差很大。

**怎样比较才能尊重相位自由度？**

- **A**   删除全部节点
- **B**   每个网格点各自选符号
- **C**   评分前统一一个整体符号

<details>
<summary>展开答案与推理</summary>

**C**  在同一坐标系中按与参考的重叠选择 ψ 或 −ψ。逐点翻转会破坏相对相位。遇到简并轨道还可能需要子空间对齐。

</details>

<a id="case-nodes"></a>

### 50 · 检查节点附近的误差

[原课 · 两个平面，还是两个圆锥面？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/nodes) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/nodes)

拟合得到的 dxy 沿 x 轴仍有非零振幅，但全空间球面平均误差很小。

**增加哪种评估能暴露这个错误？**

- **A**   只看全局平均
- **B**   转换能量单位
- **C**   已知节面上的残差

<details>
<summary>展开答案与推理</summary>

**C**  dxy 在 x = 0 和 y = 0 两个平面上振幅都为零。均匀随机采样几乎不会精确命中这类关键位置，因此需要定点测试。

</details>

<a id="case-salc"></a>

### 51 · 旋转简并基组后该保留什么？

[原课 · 六个配体轨道如何与金属匹配？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/salc) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/salc)

两个求解器对同一个简并 Eɡ 配体子空间给出不同的正交归一基，两个基向量在子空间内发生混合。

**在共同的正交归一坐标系中，基无关评分应比较什么？**

- **A**   子空间投影算符
- **B**   只比较第一条向量
- **C**   文件顺序

<details>
<summary>展开答案与推理</summary>

**A**  正交归一基 U 变为 UO 时，只要 O 正交，投影算符 UUᵀ 就保持不变。逐列比较会错误惩罚任意的内部旋转。

</details>

<a id="case-aom"></a>

### 52 · 已经含有答案的代理特征

[原课 · 推导八面体分裂能](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/aom) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/aom)

训练表含 eσ 和 eπ，目标 Δₒ 恰好由 3eσ − 4eπ 生成。线性模型恢复了这两个系数。

**支持哪种主张？**

- **A**   能普遍预测实测能隙
- **B**   恢复了生成标签的关系式
- **C**   解决了多电子问题

<details>
<summary>展开答案与推理</summary>

**B**  实验表明这些特征可以表达已知规则。若要从真实配合物预测分裂，仍需独立标签和无需预知拟合参数的输入。

</details>

<a id="case-tetra-ratio"></a>

### 53 · 把旋转当作一致性测试

[原课 · 从方向余弦推回九分之四](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/tetra-ratio) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/tetra-ratio)

把全部配体矢量刚性旋转，距离和内部角度均不变，模型给出的标量 Δₜ 却改变了。

**模型违反了什么性质？**

- **A**   电荷守恒
- **B**   标量的旋转不变性
- **C**   类别平衡

<details>
<summary>展开答案与推理</summary>

**B**  在无外场模型中，实验室坐标取向改变不应改变标量分裂能。旋转副本应按母体分组，并用于检验一致性。

</details>

<a id="case-pi-sign"></a>

### 54 · 哪些输入能恢复 dxy 的符号？

[原课 · π 受体为何增大八面体分裂？](https://felixjiashengfu.github.io/orbital-lab-organometallic/#lesson/pi-sign) · [在线答题](https://felixjiashengfu.github.io/orbital-lab-organometallic/#ai/pi-sign)

两个方向 (x,y,z) 和 (−x,y,z) 的坐标平方相同。按给定相位约定，二者非零的 dxy 振幅却符号相反。

**加哪一项可以区分这两个方向？**

- **A**   xy
- **B**   x² + y²
- **C**   z²

<details>
<summary>展开答案与推理</summary>

**A**  单独反转 x 时，xy 随之变号。坐标平方抹去了这种区别。包含交叉项的二次基可表达单位球上的全部五条实 d 函数。

</details>
