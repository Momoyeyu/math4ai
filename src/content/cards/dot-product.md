---
title: 内积
aliases: [点积, 点乘, 向量内积, 向量夹角]
category: linear-algebra
summary: 实向量点积是对应分量的乘积之和。两个非零向量的点积为零，说明它们正交。
formula: |-
  x^\top y=\sum_i x_i y_i=\|x\|_2\|y\|_2\cos\theta
source: S1 · PDF 第 13–14、18 页
---

对两个同维实向量逐项相乘再求和。内积给出方向信息，因为把 $y$ 在 $x$ 的单位方向上投影，会得到带符号的长度 $x^\top y/\|x\|_2$。

例如 $(1,2)^\top$ 与 $(2,-1)^\top$ 的内积是 $1\cdot2+2\cdot(-1)=0$。两者都非零，所以夹角为 $90^\circ$。夹角只对两个非零向量定义。
