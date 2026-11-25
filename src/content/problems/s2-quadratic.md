---
title: "二次型的梯度与 Hessian"
chapter: '2'
order: 70
source: 'S2 · PDF 第 57–59 页'
summary: "先确认矩阵对称，再用 2Ax 并逐项核对。"
basics: [derivatives, linear-algebra]
---

## 题目

**例** 求以下多元二次函数的梯度与 Hessian 矩阵：

$$
\begin{aligned}
y = \begin{bmatrix} x_1 & x_2 & x_3 \end{bmatrix}\begin{bmatrix} 1 & 2 & 1 \\ 2 & 2 & 4 \\ 1 & 4 & 3 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} \\
= x_1^2 + 2x_2^2 + 3x_3^2 + 4x_1x_2 + 2x_1x_3 + 8x_2x_3 .
\end{aligned}
$$

## 解题过程

**解：梯度。** 系数矩阵 $\boldsymbol{A} = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 2 & 4 \\ 1 & 4 & 3 \end{bmatrix}$ 为对称矩阵，展开式中交叉项系数 $4, 2, 8$ 恰为对应 $a_{ij} + a_{ji} = 2a_{ij}$ 的结果，故梯度为

$$
\begin{aligned}
\frac{\partial y}{\partial \boldsymbol{x}} = 2\boldsymbol{A}\boldsymbol{x} = \begin{bmatrix} 2 & 4 & 2 \\ 4 & 4 & 8 \\ 2 & 8 & 6 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} \\
= \begin{bmatrix} 2x_1 + 4x_2 + 2x_3 \\ 4x_1 + 4x_2 + 8x_3 \\ 2x_1 + 8x_2 + 6x_3 \end{bmatrix}.
\end{aligned}
$$

可与直接对展开式逐项求偏导核对：$\frac{\partial y}{\partial x_1} = 2x_1 + 4x_2 + 2x_3$，一致。

**解：Hessian。** 再对梯度逐项求偏导，得到 $H=2A=\begin{bmatrix}2&4&2\\4&4&8\\2&8&6\end{bmatrix}$。

## 考场自查

检查梯度是列向量；Hessian 对称。若题目要求分类，不能只写“梯度为零”。
