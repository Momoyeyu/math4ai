---
title: 条件数
aliases: [谱条件数, 病态, 条件数大]
category: linear-algebra
summary: 最大伸长与最小伸长相差多少。条件数很大时，输入的一点扰动可能被解放大很多。
formula: |-
  \kappa_2(A)=\frac{\sigma_{\max}(A)}{\sigma_{\min}(A)}
source: S2 · PDF 第 89–98 页；S3.1–3.2 · PDF 第 26–29 页
---

对非奇异方阵，$\kappa_2(A)=\|A\|_2\|A^{-1}\|_2$。若 $Ax=b$，且 $b$ 变成 $b+\Delta b$，则 $\Delta x=A^{-1}\Delta b$。结合 $\|b\|\le\|A\|\|x\|$，可得相对扰动上界
$$
\frac{\|\Delta x\|}{\|x\|}\le \kappa_2(A)\frac{\|\Delta b\|}{\|b\|}.
$$
所以条件数大只是允许最坏放大，并非每个方向都放大。矩形矩阵满秩时也常用最大、最小奇异值之比；构造正规方程会把奇异值平方，因而条件数也平方。

对正定 Hessian，奇异值就是正特征值。$\kappa=L/\mu$ 大时，梯度下降的步长须照顾最陡方向，平坦方向可能很慢。
