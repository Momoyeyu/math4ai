---
title: 手算三阶矩阵的特征值分解
chapter: '1'
order: 40
source: S1 · PDF 第 88–89 页
summary: 先在 2×2 子块求根，再逐个解齐次方程，最后按同样顺序排矩阵。
basics: [linear-algebra]
---

## 题目

对 $A=\begin{bmatrix}-1&6&0\\2&3&0\\0&0&2\end{bmatrix}$ 求特征值分解。

## 解题过程

沿第三行展开，
$$
\det(A-\lambda I)=(2-\lambda)[(-1-\lambda)(3-\lambda)-12]
=(2-\lambda)(\lambda+3)(\lambda-5).
$$
所以 $\lambda=-3,5,2$。

- $\lambda=-3$ 时，第一行给 $2x+6y=0$，第三行给 $5z=0$，取 $(-3,1,0)^\top/\sqrt{10}$。
- $\lambda=5$ 时，第一行给 $-6x+6y=0$，第三行给 $-3z=0$，取 $(1,1,0)^\top/\sqrt2$。
- $\lambda=2$ 时，前两行组成的子块可逆，所以 $x=y=0$，取 $(0,0,1)^\top$。

把三个向量作为 $Q$ 的列。三根不同，三个向量线性无关，于是 $A=Q\Lambda Q^{-1}$：
$$
Q=\begin{bmatrix}-3/\sqrt{10}&1/\sqrt2&0\\1/\sqrt{10}&1/\sqrt2&0\\0&0&1\end{bmatrix},\qquad
\Lambda=\operatorname{diag}(-3,5,2).
$$
对 $Q$ 左上角用二阶求逆公式 $\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=(ad-bc)^{-1}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$，得
$$
Q^{-1}=\begin{bmatrix}-\sqrt{10}/4&\sqrt{10}/4&0\\\sqrt2/4&3\sqrt2/4&0\\0&0&1\end{bmatrix}.
$$

## 考场自查

单位化只说明每列长度是 1。前两列内积不为零，不能用 $Q^\top$ 代替 $Q^{-1}$。
