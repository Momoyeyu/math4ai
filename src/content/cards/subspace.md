---
title: 子空间
aliases: [列空间, 行空间, 零空间, 核空间, 张成空间]
category: linear-algebra
summary: 能对加法和数乘封闭的一组向量。列空间由矩阵的列张成，零空间由所有被映成零的向量组成。
formula: |-
  \operatorname{col}(A)=\{Ax:x\in\mathbb R^n\},\qquad \ker A=\{x:Ax=0\}
source: 线代基础 · S1 第 19–30、45–47 页
---

以矩阵 $A=[1\ 1]$ 为例，列空间是整个实数轴，因为任意标量都能写成 $x_1+x_2$。零空间是 $\{(t,-t)^\top:t\in\mathbb R\}$，行空间则是 $\{(t,t)^\top:t\in\mathbb R\}$。

事实上 $Ax=0$ 等价于 $x$ 和每一行点积为零，所以零空间垂直于行空间。在最小二乘中，拟合值在列空间，残差则与列空间正交。
