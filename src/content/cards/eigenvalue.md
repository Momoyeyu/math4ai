---
title: 特征值
aliases: [特征向量, 特征方程, 特征多项式, 特征根, 特征空间, 特征子空间]
category: linear-algebra
summary: 特征向量经过矩阵作用后仍在原方向的直线上。先解特征方程求特征值，再代回求向量。
formula: |-
  \det(A-\lambda I)=0
source: S1 · PDF 第 49–62 页
---

若 $Av=\lambda v$ 且 $v\ne0$，$\lambda$ 是特征值，$v$ 是它的特征向量。

先把等式移项。齐次方程有非零解，当且仅当系数矩阵不可逆：
$$
Av=\lambda v
\iff (A-\lambda I)v=0,\qquad
\det(A-\lambda I)=0.
$$
先解行列式方程找 $\lambda$，再代回线性方程求 $v$。有重根时，要单独数能解出几个线性无关的向量。

## 为什么可以把行列式设成零

移项得到 $(A-\lambda I)v=0$。如果矩阵可逆，左乘逆矩阵必得 $v=0$，违反了定义。反过来，方阵不可逆时其列线性相关，所以存在不全为零的系数 $v$，使 $(A-\lambda I)v=0$。这样就把找非零向量变成了一个关于 $\lambda$ 的方程。

例 $A=\begin{bmatrix}2&1\\0&3\end{bmatrix}$。特征方程是 $(2-\lambda)(3-\lambda)=0$。代入 $\lambda=2$，得到 $v_2=0$，可取 $(1,0)^\top$。代入 $\lambda=3$，得到 $v_2=v_1$，可取 $(1,1)^\top$。

代数重数是特征多项式里一个根重复的次数，几何重数是对应解空间的维数。它们可以不同。例如 $\begin{bmatrix}2&1\\0&2\end{bmatrix}$ 的特征值 2 重复两次，但仍只有一个独立的特征向量方向。
