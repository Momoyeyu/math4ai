---
title: "二次型的梯度与 Hessian"
chapter: '2'
order: 70
difficulty: 2
source: 'S2 · PDF 第 57–59 页'
summary: "先确认矩阵对称，再用 2Ax 并逐项核对。"
basics: [derivatives, linear-algebra]
---

## 题目

求 $y=x^\top Ax$ 的梯度和 Hessian，其中

$$
A=\begin{bmatrix}1&2&1\\2&2&4\\1&4&3\end{bmatrix},
\qquad x=(x_1,x_2,x_3)^\top.
$$

## 解题过程

### 1. 先看交叉项

$A$ 是对称矩阵。比如 $x_1x_2$ 在乘积中出现两次，系数是 $a_{12}+a_{21}=2+2=4$。全式为

$$
\begin{aligned}
y={}&x_1^2+2x_2^2+3x_3^2\\
&+4x_1x_2+2x_1x_3+8x_2x_3.
\end{aligned}
$$

### 2. 确认对称后用 2Ax

对 $x_1$ 求偏导，保留的三项给出 $2x_1+4x_2+2x_3$。这恰好是 $A$ 的第一行乘 $x$ 再乘 2。其余两行同理。

$$
\begin{aligned}
\nabla y&=(A+A^\top)x=2Ax\\
&=\begin{bmatrix}
2x_1+4x_2+2x_3\\
4x_1+4x_2+8x_3\\
2x_1+8x_2+6x_3
\end{bmatrix}.
\end{aligned}
$$

### 3. 再求一次导

上面每一行都是线性函数。把每行中 $x_1,x_2,x_3$ 的系数依次抄下来，就得到

$$
\boxed{H=2A=\begin{bmatrix}2&4&2\\4&4&8\\2&8&6\end{bmatrix}}.
$$

## 考场自查

代 $x=(1,1,1)^\top$，梯度为 $(8,16,16)^\top$。若题面给的是 $\tfrac12 x^\top Ax$，梯度和 Hessian 也都要乘 $\tfrac12$。
