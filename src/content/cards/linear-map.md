---
title: 线性变换
aliases: [线性映射, 线性算子]
category: linear-algebra
summary: 线性变换保加法和数乘。矩阵第几列，就是第几个标准基向量经过变换后的结果。
formula: |-
  T(ax+by)=aT(x)+bT(y)
source: S1 · PDF 第 43–44 页
---

写 $x=\sum_i x_i e_i$，由线性性有 $T(x)=\sum_i x_iT(e_i)$。因此知道每一个基向量的像，就能推知所有向量的像。若输入输出使用同一套坐标，矩阵 $A$ 的第 $i$ 列就是 $T(e_i)$ 的坐标。换一组基底时，同一个线性变换可用另一张矩阵表示。
