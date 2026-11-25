---
title: '旋转窄谷：为什么对角缩放不够'
chapter: '3.4'
order: 10
source: 'S3.4 · PDF 第 3 页'
summary: '找出两个单位特征方向，再检查对角近似保留了什么。'
basics: [linear-algebra, gradient-descent]
---

## 题目

$f(x)=\frac12x^\top Hx$，$H=\begin{bmatrix}8.5&-7.5\\-7.5&8.5\end{bmatrix}$。求两主方向曲率，解释只用对角预条件为何不能识别斜谷。

## 解题过程

$$
H\frac{(1,1)^\top}{\sqrt2}=\frac{(1,1)^\top}{\sqrt2},\qquad H\frac{(1,-1)^\top}{\sqrt2}=16\frac{(1,-1)^\top}{\sqrt2}.
$$

单位特征方向曲率分别为1和16，条件数16。对角矩阵只有 $8.5I$，若用其逆预条件，相当于所有方向一起缩放 $1/8.5$，特征值变为 $1/8.5,16/8.5$，条件数仍16。它看不见非对角元素表达的坐标耦合。

Shampoo 用历史梯度 Gram 捕捉行列结构；这个例子解释动机，并不表示 Shampoo 直接求 Hessian。

## 考场自查

曲率以单位方向计算；不能把 Shampoo 等同于 Hessian 逆或 Newton 法。
