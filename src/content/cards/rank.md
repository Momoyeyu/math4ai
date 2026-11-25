---
title: 矩阵的秩
aliases: [矩阵秩, 秩亏, 满秩, 线性无关, 线性相关]
category: linear-algebra
summary: 秩是独立列数，也等于消元后的主元数。列数减秩，就是齐次方程的自由变量个数。
formula: |-
  \dim\ker A=n-\operatorname{rank}(A)
source: S1 · PDF 第 19–20、36、45–47 页
---

把向量作为列摆进 $A$。若 $Ax=0$ 只有 $x=0$，这些列线性无关。只要存在非零的 $x$，这些列就线性相关。

对矩阵做高斯消元，数**主元**个数，就是秩 $r$。若 $A$ 有 $n$ 列，$Ax=0$ 有 $n-r$ 个自由变量。方阵列满秩时可逆。
