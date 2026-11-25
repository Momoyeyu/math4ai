---
title: 特征值
aliases: [特征向量, 特征方程, 特征多项式, 特征根]
---

若 $Av=\lambda v$ 且 $v\ne0$，$\lambda$ 是特征值，$v$ 是它的特征向量。

先把等式移项。齐次方程有非零解，当且仅当系数矩阵不可逆：
$$
Av=\lambda v
\iff (A-\lambda I)v=0,\qquad
\det(A-\lambda I)=0.
$$
先解行列式方程找 $\lambda$，再代回线性方程求 $v$。有重根时，要单独数能解出几个线性无关的向量。
