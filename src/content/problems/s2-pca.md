---
title: '拉格朗日乘数法推导总体 PCA'
chapter: '2'
order: 120
difficulty: 4
source: 'S2 · PDF 第 113–117 页'
summary: '先把投影方差写成 wᵀΣw，给单位长度与正交条件各配一个乘子。'
shortTitle: 用拉格朗日乘数法推导 PCA
basics: [linear-algebra, derivatives, svd, probability]
---

## 题目

随机向量 $X\in\mathbb R^d$ 的均值为 $\mu$，协方差矩阵为 $\Sigma$。用拉格朗日乘数法推导总体 PCA。

1. 找单位方向 $w_1$，使投影 $w_1^\top X$ 的方差最大。
2. 在与 $w_1$ 正交的方向中找 $w_2$，再推广到 $k$ 个方向。
3. 写出降维和重构公式，说明与样本 PCA 的关系。

## 解题过程

### 1. 一条轴能保留多少变化？

把数据点投到一条轴上，用一个数 $w^\top X$ 记录位置。投影方差越大，点在这条轴上分得越开。比较方向时固定 $w^\top w=1$，否则把 $w$ 放大两倍就能让方差变成四倍。

$$
\begin{aligned}
\operatorname{Var}(w^\top X)
&=E[(w^\top(X-\mu))^2]\\
&=w^\top E[(X-\mu)(X-\mu)^\top]w\\
&=w^\top\Sigma w.
\end{aligned}
$$

### 2. 求第一条轴

把单位长度约束乘上 $\lambda_1$ 加进目标。$\Sigma$ 对称，二次型求导得到 $2\Sigma w_1$。

$$
\begin{aligned}
\mathcal L_1&=w_1^\top\Sigma w_1+\lambda_1(1-w_1^\top w_1),\\
\nabla_{w_1}\mathcal L_1&=2\Sigma w_1-2\lambda_1w_1=0,\\
\Sigma w_1&=\lambda_1w_1.
\end{aligned}
$$

这是特征向量方程。代回目标看该选哪个特征值。

$$
w_1^\top\Sigma w_1
=w_1^\top(\lambda_1 w_1)
=\lambda_1\underbrace{w_1^\top w_1}_{1}
=\lambda_1.
$$

投影方差恰等于特征值，所以取**最大特征值对应的单位特征向量**。

### 3. 求第二条轴，排除已经选过的方向

要求 $w_2^\top w_2=1$ 且 $w_1^\top w_2=0$。把 $w_1$ 当已知量，第二个约束再配一个乘子 $\nu$。

$$
\begin{aligned}
\mathcal L_2&=w_2^\top\Sigma w_2+\lambda_2(1-w_2^\top w_2)\\
&\quad+\nu w_1^\top w_2,\\
\nabla_{w_2}\mathcal L_2&=2\Sigma w_2-2\lambda_2 w_2+\nu w_1=0,\\
\Sigma w_2&=\lambda_2 w_2-\tfrac{\nu}{2}w_1.
\end{aligned}
$$

左乘 $w_1^\top$，利用两个方向正交、$w_1$ 长度为 1，得到

$$
w_1^\top\Sigma w_2=\lambda_2\cdot 0-\tfrac{\nu}{2}\cdot 1=-\tfrac{\nu}{2}.
$$

再用 $\Sigma^\top=\Sigma$ 和第 2 步的结果计算同一个数。

$$
\begin{aligned}
w_1^\top\Sigma w_2
&=(\Sigma w_1)^\top w_2\\
&=\lambda_1 w_1^\top w_2=0.
\end{aligned}
$$

所以 $\nu=0$，仍有 $\Sigma w_2=\lambda_2w_2$。在与 $w_1$ 正交的单位特征向量里取方差最大的一个，即按重数排序后的第二个方向。

> 第 115 页的单位长度约束应写 $w_2^\top w_2=1$。课件多写了 $\Sigma$，会把待求的方差固定为 1。这里按该页后续求导式更正。

### 4. 降维、重构与样本 PCA

找第 $k$ 条轴时，对前面每个 $w_j$ 各加一个正交约束。分别左乘 $w_j^\top$，对应乘子都为零。因此按特征值从大到小选 $k$ 个正交单位特征向量，拼成 $W=[w_1,\ldots,w_k]$。重根对应的子空间内可任选正交单位基。

先减均值再投影，重构时把均值加回去。

$$
\begin{aligned}
z&=W^\top(x-\mu),\\
\hat x&=Wz+\mu=WW^\top(x-\mu)+\mu.
\end{aligned}
$$

样本 PCA 用样本均值和样本协方差代替 $\mu,\Sigma$。记中心化后按列排好的样本为 $D$，按 S1 第 133 页取 $D=U S V^\top$，则

$$
\hat\Sigma=\frac{DD^\top}{n-1}
=U\frac{SS^\top}{n-1}U^\top.
$$

所以主方向就是 $D$ 的前 $k$ 个左奇异向量。总方差非零时，保留的方差比例是 $\sum_{i=1}^k\lambda_i/\sum_{i=1}^d\lambda_i$。

## 考场自查

取 $\Sigma=\operatorname{diag}(4,1)$，沿水平方向方差为 4，沿竖直方向为 1。只保留第一条轴就保留了 $4/(4+1)=80\%$ 的方差。方向整体翻号不会改变方差。
