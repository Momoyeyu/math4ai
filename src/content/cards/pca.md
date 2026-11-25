---
title: 主成分分析
aliases: [样本主成分分析, 总体主成分分析, PCA, 主成分, 中心化]
category: linear-algebra
summary: 先减均值，再沿方差最大的单位方向投影。样本协方差的头几个特征向量就是主方向。
formula: |-
  C=\tfrac1{n-1}X_cX_c^\top,\qquad z=U_k^\top(x-\bar x)
source: S1 · PDF 第 132–137 页；S2 · 总体 PCA
---

样本按列排，先减去 $\bar x=\frac1n\sum_i x_i$ 得到 $X_c$。在任意单位方向 $u$ 上，投影后的样本方差是 $u^\top Cu$，其中 $C=X_cX_c^\top/(n-1)$ 且 $n>1$。

将 $C$ 对角化，$u^\top Cu$ 变成各特征值以新坐标的平方为权重的平均，最大值只能是最大特征值。因此选择前 $k$ 个正交特征方向，与对 $X_c$ 做 SVD 后保留前 $k$ 个左奇异向量等价。主成分坐标为 $z$，重建是 $\bar x+U_k z$。

例如 $C=\operatorname{diag}(9,4)$，第一主方向是 $(1,0)^\top$，第一主成分保留的方差为 $9$，占总方差 $9/13$。
