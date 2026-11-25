---
title: 二次型
aliases: [二次齐次式, 二次型矩阵, 混合项]
category: linear-algebra
summary: 二次型可写为转置向量乘对称矩阵再乘向量。混合项系数由两个对称位置平分。
formula: |-
  ax^2+2bxy+cy^2=[x\ y]\begin{bmatrix}a&b\\b&c\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}
source: S1 · PDF 第 76–81 页
---

将 $x^\top Ax$ 展开，有 $a_{ij}x_ix_j$ 与 $a_{ji}x_jx_i$ 两项。所以给定 $-3xy$，在对称矩阵的 $(1,2)$ 和 $(2,1)$ 处各填 $-3/2$。

实对称 $A=Q\Lambda Q^\top$，令 $z=Q^\top x$，则 $x^\top Ax=\sum_i\lambda_i z_i^2$。这也是为什么可以靠特征值判断二次型的正负。
