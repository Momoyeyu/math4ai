---
title: '用 Jacobian 把三条偏导一起算出来'
chapter: '2'
order: 50
difficulty: 2
source: 'S2 · PDF 第 50 页'
summary: '先算外层对 u、v 的偏导，再把内层的系数排成三行两列。'
shortTitle: 用 Jacobian 求复合函数偏导
basics: [derivatives, linear-algebra]
---

## 题目

用雅可比矩阵求 $f$ 对 $x,y,z$ 的偏导数。

$$
\begin{aligned}
f(u,v)&=u^2+v^2,\\
u&=2x+3y+z,\\
v&=-4x-5y+2z.
\end{aligned}
$$

## 解题过程

### 1. 先只看 x 这一行

$x$ 会通过 $u$ 和 $v$ 两条路径改变 $f$。每条路径上的导数相乘，再把两条路径相加。

$$
\begin{aligned}
f_u&=2u,\quad f_v=2v,\\
u_x&=2,\quad v_x=-4,\\
f_x&=u_x f_u+v_x f_v\\
   &=2(2u)-4(2v)=4u-8v.
\end{aligned}
$$

这里 $u_x$ 是 $\partial u/\partial x$ 的简写。把系数 $(2,-4)$ 放在第一行，就可以用矩阵乘法做同一件事。

### 2. 把三个输入排成三行

按课件的分母布局，行对应输入 $x,y,z$，列对应中间量 $u,v$。每一列都是一个中间量的梯度。

$$
J=\begin{bmatrix}
u_x&v_x\\u_y&v_y\\u_z&v_z
\end{bmatrix}
=\begin{bmatrix}2&-4\\3&-5\\1&2\end{bmatrix}.
$$

用这个 $3\times2$ 矩阵乘外层的 $2\times1$ 梯度，正好得到三个偏导。

$$
\begin{aligned}
\begin{bmatrix} f_x\\ f_y\\ f_z\end{bmatrix}
&=J\begin{bmatrix}2u\\2v\end{bmatrix}\\
&=\begin{bmatrix}
2(2u)-4(2v)\\3(2u)-5(2v)\\1(2u)+2(2v)
\end{bmatrix}
=\begin{bmatrix}4u-8v\\6u-10v\\2u+4v\end{bmatrix}.
\end{aligned}
$$

### 3. 代回原变量

$$
\begin{aligned}
f_x&=(8x+12y+4z)+(32x+40y-16z)\\
   &=40x+52y-12z,\\[3pt]
f_y&=(12x+18y+6z)+(40x+50y-20z)\\
   &=52x+68y-14z,\\[3pt]
f_z&=(4x+6y+2z)+(-16x-20y+8z)\\
   &=-12x-14y+10z.
\end{aligned}
$$

## 考场自查

取 $(x,y,z)=(1,0,0)$，得到 $u=2,v=-4$。用第 2 步的矩阵乘 $(4,-8)^\top$，应和第 3 步代数值一样，都是 $(40,52,-12)^\top$。
