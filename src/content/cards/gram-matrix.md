---
title: "Gram 矩阵"
aliases: ["Gram", "行列 Gram", "行 Gram", "列 Gram", "梯度 Gram"]
category: linear-algebra
summary: "Gram 矩阵记录一组向量之间的内积。对矩阵梯度，左 Gram 看行关系，右 Gram 看列关系，非对角项保留耦合。"
source: "S3.4 · PDF 第 10、26、31 页"
formula: |-
  L=GG^\top,\qquad R=G^\top G
---

若 $G\in\mathbb R^{m\times n}$，$GG^\top$ 为 $m\times m$，第 $(i,k)$ 项是第 $i,k$ 行的内积；$G^\top G$ 为 $n\times n$，记录列的内积。

例如

$$G=\begin{bmatrix}1&-1\\2&0\end{bmatrix}\Rightarrow GG^\top=\begin{bmatrix}2&2\\2&4\end{bmatrix},\quad G^\top G=\begin{bmatrix}5&-1\\-1&1\end{bmatrix}.$$

两者都对称半正定，因为 $v^\top GG^\top v=\|G^\top v\|^2\ge0$。迹都等于 $\|G\|_F^2$，可用于验算。未减均值的 Gram 不是中心化协方差。
