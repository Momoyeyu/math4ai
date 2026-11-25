---
title: 矩阵的迹
aliases: [矩阵迹, 迹运算, trace]
category: linear-algebra
summary: 迹是方阵的对角元素之和。乘积取迹时因子可以循环移动。
formula: |-
  \operatorname{tr}(A)=\sum_i a_{ii},\qquad \operatorname{tr}(AB)=\operatorname{tr}(BA)
source: S1 · PDF 第 52–54、120 页
---

$\operatorname{tr}(AB)=\sum_{i,j}A_{ij}B_{ji}$，交换求和下标就得到 $\operatorname{tr}(BA)$。多个因子时可将首项移到末尾，但不能任意对调中间两项。

因此 $\operatorname{tr}(P^{-1}AP)=\operatorname{tr}(APP^{-1})=\operatorname{tr}(A)$。在实对称矩阵中，迹等于特征值之和。平方误差也常写成 $\|A\|_F^2=\operatorname{tr}(A^\top A)$。
