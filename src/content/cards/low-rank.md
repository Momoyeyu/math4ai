---
title: 低秩近似
aliases: [最佳低秩近似, 最优低秩近似, 截断 SVD, 截断奇异值分解, Eckart–Young–Mirsky, Eckart-Young-Mirsky]
category: linear-algebra
summary: 用秩不超过指定值的矩阵近似原矩阵。保留最大的奇异值及对应向量，得到最小的 Frobenius 误差。
formula: |-
  A_k=\sum_{i=1}^k\sigma_i u_i v_i^\top,\quad \|A-A_k\|_F^2=\sum_{i>k}\sigma_i^2
source: S1 · PDF 第 118–130 页
---

**如何算。** 将奇异值降序排列，保留前 $k$ 项。每一项的外积与其他项在 Frobenius 内积下正交，原因是左右奇异向量各自正交。因此舍去的项对应的平方误差直接相加。例 $A=\operatorname{diag}(4,3,1)$，秩一近似是 $\operatorname{diag}(4,0,0)$，平方误差为 $3^2+1^2=10$。

**为何最优。** 对任意秩不超过 $k$ 的候选矩阵，固定它的列空间时，逐列正交投影是到该空间的最短距离。设这个空间的投影矩阵为 $P$，保留下来的能量是 $\|PA\|_F^2=\sum_i\sigma_i^2\|Pu_i\|^2$。其中各权重介于 0 与 1，总和不超过 $k$。把权重全部给前 $k$ 个最大的 $\sigma_i^2$ 能取到最大值，对应的正是截断 SVD。
