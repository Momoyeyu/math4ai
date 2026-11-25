---
title: 外积
aliases: [向量外积, 秩一矩阵, 秩一外积]
category: linear-algebra
summary: 一个列向量乘一个行向量，得到每一列都跟左边向量同方向的矩阵。两个向量都非零时秩为一。
formula: |-
  (uv^\top)_{ij}=u_i v_j
source: S1 · PDF 第 103、123 页
---

第 $j$ 列是 $v_j u$。例如 $u=(1,2)^\top,\ v=(3,4)^\top$，
$$
uv^\top=\begin{bmatrix}3&4\\6&8\end{bmatrix}.
$$
它与内积 $u^\top v$ 不同，内积结果是一个数。SVD 将矩阵拆成多个秩一项相加，截断就是择最强的几个方向保留。
