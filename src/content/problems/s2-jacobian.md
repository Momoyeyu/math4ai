---
title: "用 Jacobian 求复合函数梯度"
chapter: '2'
order: 50
source: 'S2 · PDF 第 50 页'
summary: "明确 Jacobian 的行列含义后使用链式乘法。"
basics: [derivatives, linear-algebra]
---

## 题目

**例** 对于如下复合函数，借助雅可比矩阵计算 $f$ 对 $x, y, z$ 的偏导数：

$$
f(u, v) = u^2 + v^2, \qquad u = 2x + 3y + z, \qquad v = -4x - 5y + 2z.
$$

## 解题过程

**解** 外层梯度：$\dfrac{\partial f}{\partial u} = 2u$，$\dfrac{\partial f}{\partial v} = 2v$。内层是两个线性函数，按分母布局，其雅可比矩阵的行对应 $x, y, z$、列对应 $u, v$，为

$$
\begin{aligned}
\frac{\partial (u, v)}{\partial (x, y, z)} = \begin{bmatrix} \dfrac{\partial u}{\partial x} & \dfrac{\partial v}{\partial x} \\[6pt] \dfrac{\partial u}{\partial y} & \dfrac{\partial v}{\partial y} \\[6pt] \dfrac{\partial u}{\partial z} & \dfrac{\partial v}{\partial z} \end{bmatrix} \\
= \begin{bmatrix} 2 & -4 \\ 3 & -5 \\ 1 & 2 \end{bmatrix}.
\end{aligned}
$$

将链式法则写成矩阵形式：

$$
\begin{aligned}
\begin{bmatrix} \dfrac{\partial f}{\partial x} \\[6pt] \dfrac{\partial f}{\partial y} \\[6pt] \dfrac{\partial f}{\partial z} \end{bmatrix} = \begin{bmatrix} \dfrac{\partial u}{\partial x} & \dfrac{\partial v}{\partial x} \\[6pt] \dfrac{\partial u}{\partial y} & \dfrac{\partial v}{\partial y} \\[6pt] \dfrac{\partial u}{\partial z} & \dfrac{\partial v}{\partial z} \end{bmatrix}\begin{bmatrix} \dfrac{\partial f}{\partial u} \\[6pt] \dfrac{\partial f}{\partial v} \end{bmatrix} \\
= \begin{bmatrix} 2 & -4 \\ 3 & -5 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} 2u \\ 2v \end{bmatrix} \\
= \begin{bmatrix} 4u - 8v \\ 6u - 10v \\ 2u + 4v \end{bmatrix}.
\end{aligned}
$$

若把 $u = 2x + 3y + z$、$v = -4x - 5y + 2z$ 代回并整理，可得显式结果：

$$
\begin{aligned}
\frac{\partial f}{\partial x} = 40x + 52y - 12z, \\
\frac{\partial f}{\partial y} = 52x + 68y - 14z, \\
\frac{\partial f}{\partial z} = -12x - 14y + 10z.
\end{aligned}
$$

读者也可以直接把 $f = (2x+3y+z)^2 + (-4x-5y+2z)^2$ 展开求导验证，结果一致。

---

## 考场自查

检查梯度是列向量；Hessian 对称。若题目要求分类，不能只写“梯度为零”。
