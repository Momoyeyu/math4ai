---
title: '课后题 1：手算行、列 Gram 矩阵'
chapter: '3.4'
order: 3
difficulty: 1
source: 'S3.4 · PDF 第 26、31 页'
summary: '先写出转置。原矩阵乘转置时，看原矩阵的两行分别与谁做内积。'
shortTitle: 手算行、列 Gram 矩阵
basics: [linear-algebra, gradient-descent]
---

## 题目

给定 $G=\begin{bmatrix}1&-1\\2&0\end{bmatrix}$，手算 $GG^\top$ 和 $G^\top G$。哪个反映行与行的相关性，哪个反映列与列的相关性？

## 解题过程

### 1. 先认清转置和内积

$G$ 有两行两列。$G^\top$ 表示把行与列交换，所以 $G^\top=\begin{bmatrix}1&2\\-1&0\end{bmatrix}$。两个向量的内积就是“对应位置相乘，再相加”，例如 $(1,-1)\cdot(2,0)=1\times2+(-1)\times0=2$。

矩阵乘法的第 $(i,j)$ 项，是左矩阵第 $i$ 行与右矩阵第 $j$ 列的内积。因为右边是转置，$GG^\top$ 恰好是在两两比较 $G$ 的行。

### 2. 算行与行的四个内积

两行是 $(1,-1),(2,0)$，故

$$
\begin{aligned}
GG^\top&=\begin{bmatrix}1^2+(-1)^2&1\cdot2+(-1)\cdot0\\2\cdot1+0\cdot(-1)&2^2+0^2\end{bmatrix}\\[4pt]
&=\begin{bmatrix}2&2\\2&4\end{bmatrix}.
\end{aligned}
$$

### 3. 算列与列的四个内积

两列是 $(1,2)^\top,(-1,0)^\top$，故

$$
\begin{aligned}
G^\top G&=\begin{bmatrix}1^2+2^2&1\cdot(-1)+2\cdot0\\(-1)\cdot1+0\cdot2&(-1)^2+0^2\end{bmatrix}\\[4pt]
&=\begin{bmatrix}5&-1\\-1&1\end{bmatrix}.
\end{aligned}
$$

$GG^\top$ 反映行关系，$G^\top G$ 反映列关系。对两个非零向量，内积为正表示夹角小于 $90^\circ$，为负表示夹角大于 $90^\circ$。

## 考场自查

先看两结果是否对称，再把对角线相加：$2+4=5+1=6$，恰好等于原矩阵所有元素平方和 $1+1+4+0=6$。两矩阵都半正定，非对角项仍可为负。

换数检查时，若 $G=\begin{bmatrix}1&0\\0&2\end{bmatrix}$，两种 Gram 都应为 $\operatorname{diag}(1,4)$。这里的相关性指未中心化内积，不是相关系数。
