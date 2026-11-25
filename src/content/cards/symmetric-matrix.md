---
title: 对称矩阵
aliases: [实对称矩阵, 谱定理, 正交对角化]
category: linear-algebra
summary: 转置后等于自身的实方阵可用标准正交基对角化，全部特征值为实数。
formula: |-
  A=A^\top\ \Longrightarrow\ A=Q\Lambda Q^\top,\quad Q^\top Q=I
source: S1 · PDF 第 62、74、84–90 页
---

若 $Au=\lambda u,\ Av=\mu v$，对称性给出 $u^\top Av=(Au)^\top v$，所以 $(\mu-\lambda)u^\top v=0$。不同特征值对应的向量互相正交。相同特征值的子空间内部可以做施密特正交化。谱定理保证有足够的向量拼成整组基。

例如 $\begin{bmatrix}2&1\\1&2\end{bmatrix}$ 的两条单位特征方向为 $(1,1)^\top/\sqrt2$ 和 $(1,-1)^\top/\sqrt2$，对应特征值 $3,1$，可以同时用于算矩阵幂和判断二次型。
