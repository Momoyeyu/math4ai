---
title: '课后题 1：手算行列 Gram 矩阵'
chapter: '3.4'
order: 3
source: 'S3.4 · PDF 第 26、31 页'
summary: '行乘行得到左统计量，列乘列得到右统计量。'
basics: [linear-algebra, gradient-descent]
---

## 题目

给定 $G=\begin{bmatrix}1&-1\\2&0\end{bmatrix}$，手算 $GG^\top$ 和 $G^\top G$。哪个反映行与行的相关性，哪个反映列与列的相关性？

## 解题过程

两行是 $(1,-1),(2,0)$，故

$$
GG^\top=\begin{bmatrix}1^2+(-1)^2&1\cdot2+(-1)\cdot0\\2\cdot1+0\cdot(-1)&2^2+0^2\end{bmatrix}=\begin{bmatrix}2&2\\2&4\end{bmatrix}.
$$

两列是 $(1,2)^\top,(-1,0)^\top$，故

$$
G^\top G=\begin{bmatrix}1^2+2^2&1\cdot(-1)+2\cdot0\\(-1)\cdot1+0\cdot2&(-1)^2+0^2\end{bmatrix}=\begin{bmatrix}5&-1\\-1&1\end{bmatrix}.
$$

$GG^\top$ 反映行关系，$G^\top G$ 反映列关系。非对角项的符号保留了向量同向或反向的信息。

## 考场自查

两个矩阵迹均为 $\|G\|_F^2=6$，行列式均为4；不要因为都是 $2\times2$ 就交换它们。
