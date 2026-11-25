---
title: 转置
aliases: [矩阵转置, 转置矩阵]
category: linear-algebra
summary: 交换矩阵的行与列。乘积转置时，每个因子转置，同时把乘法顺序反过来。
formula: |-
  (A^\top)_{ij}=A_{ji},\qquad (AB)^\top=B^\top A^\top
source: S1 · PDF 第 31–33 页
---

$A$ 的第 $i$ 行就是 $A^\top$ 的第 $i$ 列，尺寸由 $m\times n$ 变为 $n\times m$。乘积中，
$$
[(AB)^\top]_{ij}=(AB)_{ji}=\sum_k A_{jk}B_{ki}=[B^\top A^\top]_{ij}.
$$
若 $A^\top=A$，称 $A$ 为对称矩阵。如果 $Q$ 是方阵且列标准正交，则 $Q^\top=Q^{-1}$。
