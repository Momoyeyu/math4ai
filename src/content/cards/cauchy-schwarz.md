---
title: 柯西–施瓦茨不等式
aliases: [柯西不等式, Cauchy–Schwarz, Cauchy-Schwarz, 柯西-施瓦茨不等式]
category: linear-algebra
summary: 内积的绝对值不超过两个向量长度的乘积。向量线性相关时取等。
formula: |-
  |x^\top y|\le\|x\|_2\|y\|_2
source: S1 · PDF 第 18 页
---

当 $y\ne0$，选使 $\|x-ty\|_2^2$ 最小的 $t=x^\top y/\|y\|_2^2$：
$$
0\le \|x-ty\|_2^2
=\|x\|_2^2-\frac{(x^\top y)^2}{\|y\|_2^2}.
$$
乘 $\|y\|_2^2$ 再开平方即得结论。$y=0$ 时两边都为零。

要在 $\|v\|_2=1$ 下最小化 $g^\top v$，下界是 $-\|g\|_2$。若 $g\ne0$，取 $v=-g/\|g\|_2$ 就能达到。
