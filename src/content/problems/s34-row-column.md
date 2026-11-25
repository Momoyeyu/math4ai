---
title: '左乘混行与两个 Gram 矩阵'
chapter: '3.4'
order: 1
source: 'S3.4 · PDF 第 4、10 页'
summary: '先把矩阵的行列写成向量，再计算内积。'
basics: [linear-algebra, gradient-descent]
---

## 题目

给定 $G=\begin{bmatrix}1&1\\0&1\end{bmatrix}$、$P_L=\begin{bmatrix}1&-1/2\\-1/2&1\end{bmatrix}$，计算 $P_LG,GG^\top,G^\top G$，说明左右乘和非对角元素的含义。

## 解题过程

左乘的每一行都是原各行的线性组合：

$$
P_LG=\begin{bmatrix}1&1/2\\-1/2&1/2\end{bmatrix}.
$$

第二行是 $(0,1)-\frac12(1,1)=(-1/2,1/2)$，因此非对角项让不同行交换信息，而非只分别缩放。

$$
GG^\top=\begin{bmatrix}2&1\\1&1\end{bmatrix},\qquad G^\top G=\begin{bmatrix}1&1\\1&2\end{bmatrix}.
$$

逐项是 $(GG^\top)_{ik}=\sum_jG_{ij}G_{kj}$：行之间内积；$G^\top G$ 则记录列之间内积。对一般 $m\times n$ 梯度，左右因子分别为 $m\times m,n\times n$，右乘会混合列。

## 考场自查

Gram 矩阵对称半正定；这里没有减均值，不应直接称为中心化协方差。
