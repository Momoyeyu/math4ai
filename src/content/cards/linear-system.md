---
title: 线性方程组
aliases: [齐次方程, 齐次线性方程组, 高斯消元, 自由变量]
category: linear-algebra
summary: 用行变换消元求解。齐次方程的自由变量个数等于未知数个数减去秩。
formula: |-
  Ax=0,\qquad \dim\ker A=n-\operatorname{rank}(A)
source: S1 · PDF 第 45–47 页
---

把系数和右侧合成增广矩阵 $[A\mid b]$，用交换行、非零数乘一行、给一行加另一行的倍数消元。操作改变方程写法，保留解集。若出现一行「所有系数为零、右侧非零」，方程无解。

如 $x+2y-z=0$，主元在 $x$ 处。取 $y,z$ 为自由变量，由 $x=-2y+z$ 得
$$
(x,y,z)^\top=y(-2,1,0)^\top+z(1,0,1)^\top.
$$
求特征向量时也用这个方法对 $A-\lambda I$ 消元，再选非零向量。
