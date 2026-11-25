---
title: 矩阵乘法
aliases: [矩阵相乘, 行乘列, 矩阵乘积]
category: linear-algebra
summary: 左矩阵取一行，右矩阵取一列，求内积得到乘积中对应位置的数。
formula: |-
  (AB)_{ij}=\sum_k a_{ik}b_{kj}
source: S1 · PDF 第 31–33 页
---

若 $A$ 为 $m\times n$，$B$ 必须有 $n$ 行。$B$ 有 $r$ 列时，$AB$ 为 $m\times r$。例如
$$
\begin{bmatrix}1&2\\0&3\end{bmatrix}
\begin{bmatrix}4\\5\end{bmatrix}
=\begin{bmatrix}1\cdot4+2\cdot5\\0\cdot4+3\cdot5\end{bmatrix}
=\begin{bmatrix}14\\15\end{bmatrix}.
$$
也可把右侧向量的分量视为权重，按权重把左矩阵的列加起来。矩阵乘法一般不可交换，分配律和结合律仍成立。
