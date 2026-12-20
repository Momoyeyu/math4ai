---
title: "Jacobian 矩阵"
aliases: ["Jacobian", "雅可比矩阵", "Jacobian 矩阵"]
category: calculus
summary: "课件把输入排成行、输出排成列。每一列是一个输出的梯度。三项输入、两项输出就写三行两列。"
source: "S2 · PDF 第 44–50 页"
formula: |-
  J_{ij}=\frac{\partial y_j}{\partial x_i},\quad \nabla_x f=J\nabla_y f
---

## 先看行和列

设 $y=g(x)$，有 $n$ 个输入、$m$ 个输出。课件采用分母布局，$J=\partial y/\partial x$ 是 $n\times m$ 矩阵。对线性映射 $y=Ax$，每个输出的系数原本是 $A$ 的一行，抄成一列后得到 $J=A^\top$。

例如 $u=x+y,\ v=xy$。先对 $x$ 求两个偏导，再对 $y$ 求两个偏导。

$$
J=\begin{bmatrix}u_x&v_x\\u_y&v_y\end{bmatrix}
 =\begin{bmatrix}1&y\\1&x\end{bmatrix}.
$$

## 怎样用它算复合函数

若 $f=u^2+v^2$，外层梯度为 $(2u,2v)^\top$。矩阵的每一行把两条路径的贡献相加。

$$
\begin{bmatrix}f_x\\f_y\end{bmatrix}
=J\begin{bmatrix}2u\\2v\end{bmatrix}
=\begin{bmatrix}2u+2vy\\2u+2vx\end{bmatrix}.
$$

有些教材将输出排成行，写出的矩阵就是这里的 $J^\top$。按本课约定，输入发生微小变化 $h$ 时，输出变化近似为 $J^\top h$。

## 逆映射

若 $g$ 在某点附近连续可微，且该点的 $J$ 是可逆方阵，则 $g$ 在该点附近有局部逆。将 $g^{-1}(g(x))=x$ 代入链式法则得 $J_g(x)J_{g^{-1}}(g(x))=I$，所以逆映射在对应点的雅可比矩阵是 $J_g(x)^{-1}$。
