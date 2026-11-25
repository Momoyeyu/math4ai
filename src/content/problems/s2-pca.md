---
title: "拉格朗日乘数法推导总体 PCA"
chapter: '2'
order: 120
source: 'S2 · PDF 第 113–117 页'
summary: "用约束驻点方程化成线性方程或特征方程。"
basics: [linear-algebra, derivatives]
---

## 题目

随机向量均值为 $\mu$，协方差为 $\Sigma$。求单位方向 $a$ 使投影方差最大，再加入正交约束推导后续主成分。

## 解题过程

主成分分析的目标是找到一个低维空间，即由所有主成分张成的线性空间，来近似原始数据的分布，在保留尽可能多信息的同时降低维度。

设数据 $\boldsymbol{X} \in \mathbb{R}^d$ 是服从均值向量 $\boldsymbol{\mu} \in \mathbb{R}^d$、协方差矩阵 $\boldsymbol{\Sigma} \in \mathbb{R}^{d\times d}$ 分布的随机向量。注意本节的 $\boldsymbol{X}$ 指随机向量、$\boldsymbol{\Sigma}$ 指协方差矩阵，与前文数据矩阵 $\boldsymbol{X}$、SVD 奇异值矩阵 $\boldsymbol{\Sigma}$ 只是沿用习惯的同名记号，含义不同。**总体主成分分析（population PCA）**要寻找一组正交单位向量 $\boldsymbol{w}_1, \boldsymbol{w}_2, \dots, \boldsymbol{w}_k \in \mathbb{R}^d$，使数据在方向 $\boldsymbol{w}_i$ 上的坐标 $\boldsymbol{w}_i^{\top}\boldsymbol{X}$ 的方差对 $i=1,\dots,k$ 依次最大化。这些方向依次称为第 $1, 2, \dots, k$ **主成分**。

**为什么是"方差最大化"？** 方差衡量数据在该方向上的分散程度——方差大的方向携带更多区分数据的信息，投影后点散得开，重建误差也小。由概率论知识，随机向量 $\boldsymbol{X}$ 在方向 $\boldsymbol{w}_1$ 上投影的方差为

$$
\operatorname{Var}\big(\boldsymbol{w}_1^{\top}\boldsymbol{X}\big) = \boldsymbol{w}_1^{\top}\boldsymbol{\Sigma}\boldsymbol{w}_1.
$$

### 第一主成分

第 1 主成分的优化问题：

$$
\begin{aligned}
\max_{\boldsymbol{w}_1} \; \boldsymbol{w}_1^{\top}\boldsymbol{\Sigma}\boldsymbol{w}_1 \\
\text{s.t.}\quad \boldsymbol{w}_1^{\top}\boldsymbol{w}_1 = 1,
\end{aligned}
$$

归一化约束 $\|\boldsymbol{w}_1\|_2=1$ 必不可少——否则把 $\boldsymbol{w}_1$ 放大 $t$ 倍方差就变 $t^2$ 倍，问题无界。构造拉格朗日函数：

$$
\mathcal{L}(\boldsymbol{w}_1, \lambda_1) = \boldsymbol{w}_1^{\top}\boldsymbol{\Sigma}\boldsymbol{w}_1 + \lambda_1\big(1 - \boldsymbol{w}_1^{\top}\boldsymbol{w}_1\big).
$$

对 $\boldsymbol{w}_1$ 求偏导，因 $\boldsymbol{\Sigma}$ 对称，有 $\nabla(\boldsymbol{w}^{\top}\boldsymbol{\Sigma}\boldsymbol{w}) = 2\boldsymbol{\Sigma}\boldsymbol{w}$：

$$
\frac{\partial \mathcal{L}}{\partial \boldsymbol{w}_1} = 2\boldsymbol{\Sigma}\boldsymbol{w}_1 - 2\lambda_1\boldsymbol{w}_1.
$$

令其为零：

$$
\boldsymbol{\Sigma}\boldsymbol{w}_1 = \lambda_1 \boldsymbol{w}_1.
$$

**$\boldsymbol{w}_1$ 必须是 $\boldsymbol{\Sigma}$ 的特征向量，$\lambda_1$ 是对应特征值。** 代入目标函数看该选哪个特征向量：

$$
\boldsymbol{w}_1^{\top}\boldsymbol{\Sigma}\boldsymbol{w}_1 = \lambda_1 \boldsymbol{w}_1^{\top}\boldsymbol{w}_1 = \lambda_1.
$$

方差恰等于特征值！要最大化方差，**$\boldsymbol{w}_1$ 应取 $\boldsymbol{\Sigma}$ 最大特征值对应的单位特征向量**。

### 第二主成分

第 2 主成分要求与 $\boldsymbol{w}_1$ 正交且自身归一：

$$
\begin{aligned}
\max_{\boldsymbol{w}_2} \; \boldsymbol{w}_2^{\top}\boldsymbol{\Sigma}\boldsymbol{w}_2 \\
\text{s.t.}\quad \boldsymbol{w}_2^{\top}\boldsymbol{w}_2 = 1,\;\; \boldsymbol{w}_1^{\top}\boldsymbol{w}_2 = 0.
\end{aligned}
$$

两个等式约束，配两个乘子 $\lambda_2, \nu$：

$$
\mathcal{L}(\boldsymbol{w}_2, \lambda_2, \nu) = \boldsymbol{w}_2^{\top}\boldsymbol{\Sigma}\boldsymbol{w}_2 + \lambda_2\big(1 - \boldsymbol{w}_2^{\top}\boldsymbol{w}_2\big) + \nu\,\boldsymbol{w}_1^{\top}\boldsymbol{w}_2.
$$

对 $\boldsymbol{w}_2$ 求偏导并令为零：

$$
\begin{aligned}
\frac{\partial \mathcal{L}}{\partial \boldsymbol{w}_2} = 2\boldsymbol{\Sigma}\boldsymbol{w}_2 - 2\lambda_2\boldsymbol{w}_2 + \nu\boldsymbol{w}_1 = \boldsymbol{0} \\
\quad\Longrightarrow\quad \boldsymbol{\Sigma}\boldsymbol{w}_2 = \lambda_2\boldsymbol{w}_2 - \frac{\nu}{2}\boldsymbol{w}_1.
\end{aligned}
$$

两边左乘 $\boldsymbol{w}_1^{\top}$：

$$
\boldsymbol{w}_1^{\top}\boldsymbol{\Sigma}\boldsymbol{w}_2 = \lambda_2\underbrace{\boldsymbol{w}_1^{\top}\boldsymbol{w}_2}_{=0} - \frac{\nu}{2}\underbrace{\boldsymbol{w}_1^{\top}\boldsymbol{w}_1}_{=1} = -\frac{\nu}{2}.
$$

另一方面，利用 $\boldsymbol{\Sigma}$ 对称和 $\boldsymbol{\Sigma}\boldsymbol{w}_1 = \lambda_1\boldsymbol{w}_1$：

$$
\boldsymbol{w}_1^{\top}\boldsymbol{\Sigma}\boldsymbol{w}_2 = \big(\boldsymbol{\Sigma}\boldsymbol{w}_1\big)^{\top}\boldsymbol{w}_2 = \lambda_1\boldsymbol{w}_1^{\top}\boldsymbol{w}_2 = 0.
$$

两式对照得 $\nu = 0$。于是

$$
\boldsymbol{\Sigma}\boldsymbol{w}_2 = \lambda_2\boldsymbol{w}_2,
$$

**$\boldsymbol{w}_2$ 也是 $\boldsymbol{\Sigma}$ 的特征向量**。要最大化方差且与 $\boldsymbol{w}_1$ 正交——对称矩阵不同特征值的特征向量天然正交——**$\boldsymbol{w}_2$ 应取 $\boldsymbol{\Sigma}$ 第二大特征值对应的单位特征向量**。

### 第 $k$ 主成分与降维公式

依次类推，用数学归纳法，正交约束迫使每个乘子 $\nu_j$ 为零：**$\boldsymbol{w}_k$ 是协方差矩阵 $\boldsymbol{\Sigma}$ 第 $k$ 大特征值对应的单位特征向量**。第 $i$ 主成分方向上的方差恰为特征值 $\lambda_i$，"保留信息比例"就是 $\sum_{i=1}^k\lambda_i \big/ \sum_{i=1}^d \lambda_i$。

**实际降维时先做中心化**：把数据样本减去均值向量 $\boldsymbol{\mu}$。记 $\boldsymbol{W} = [\boldsymbol{w}_1\;\boldsymbol{w}_2\;\cdots\;\boldsymbol{w}_k] \in \mathbb{R}^{d\times k}$，则降维操作为

$$
\boldsymbol{z} = \boldsymbol{W}^{\top}(\boldsymbol{x} - \boldsymbol{\mu}),
$$

其中 $\boldsymbol{z} \in \mathbb{R}^k$ 是降维后的表示。重构即升维还原的操作为

$$
\hat{\boldsymbol{x}} = \boldsymbol{W}\boldsymbol{z} + \boldsymbol{\mu} = \boldsymbol{W}\boldsymbol{W}^{\top}(\boldsymbol{x}-\boldsymbol{\mu}) + \boldsymbol{\mu},
$$

其中 $\boldsymbol{W}\boldsymbol{W}^{\top}$ 正是投影到主成分子空间的正交投影矩阵——**PCA 重构与最小二乘投影共享同一个数学骨架**。

> **📝 思考题**
>
> 这里推导的是"总体 PCA"，即已知真实分布 $\boldsymbol{\Sigma}$ 的情形。实际我们只有样本，用样本协方差 $\hat{\boldsymbol{\Sigma}} = \frac{1}{n}\boldsymbol{X}\boldsymbol{X}^{\top}$ 代替 $\boldsymbol{\Sigma}$，这里的 $\boldsymbol{X}$ 又回到数据矩阵的含义且已中心化，得到的"样本 PCA"与上一模块"最小重构误差"视角下的字典矩阵 $\boldsymbol{W}$ 完全一致，$\boldsymbol{W}$ 正是 $\boldsymbol{X}$ 的前 $k$ 个左奇异向量——因为 $\boldsymbol{X}\boldsymbol{X}^{\top}$ 的特征向量正是 $\boldsymbol{X}$ 的左奇异向量。**"方差最大化"与"重构误差最小化"是 PCA 的一体两面**，其桥梁正是正交投影与勾股定理。

---

## 考场自查

最小范数公式要求列满秩；PCA 取最大特征值方向，单位球面不是凸集。
