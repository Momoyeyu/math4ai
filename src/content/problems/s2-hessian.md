---
title: '对梯度再求一次导，写出 Hessian'
chapter: '2'
order: 20
difficulty: 2
source: 'S2 · PDF 第 24 页'
summary: '先对 x、y、z 各求一次偏导，得到的三个式子分别负责矩阵的一行。'
shortTitle: 从梯度到 Hessian 矩阵
basics: [derivatives, linear-algebra]
---

## 题目

求下列函数的 Hessian 矩阵，变量按 $x,y,z$ 排列。

$$
f(x,y,z)=2x^2-xy-6xz-3z^2.
$$

## 解题过程

沿 $x$ 方向的斜率是 $f_x$。如果你往 $y$ 方向挪一点，这个斜率会改变多少？记录这件事的就是 Hessian 第 1 行第 2 列的数。

### 1. 先求出三个一阶偏导

记 $f_x=\partial f/\partial x$。对 $x$ 求导时，$y,z$ 都当常数。四项依次变成 $4x$、$-y$、$-6z$、$0$。其中 $-6xz$ 含 $x$，而 $-3z^2$ 对 $x$ 来说是常数。

$$
\begin{aligned}
f_x&=4x-y-6z,\\
f_y&=-x,\\
f_z&=-6x-6z.
\end{aligned}
$$

### 2. 每个偏导负责一行

把 $f_x$ 对 $x,y,z$ 各求一次导，得到第一行 $(4,-1,-6)$。第二行来自 $-x$，第三行来自 $-6x-6z$。

$$
H=\begin{bmatrix}
f_{xx}&f_{xy}&f_{xz}\\
f_{yx}&f_{yy}&f_{yz}\\
f_{zx}&f_{zy}&f_{zz}
\end{bmatrix}
=\boxed{\begin{bmatrix}4&-1&-6\\-1&0&0\\-6&0&-6\end{bmatrix}}.
$$

其中 $H_{12}=H_{21}=-1$，因为 $-xy$ 先对哪个变量求导，接着再对另一个求导，最后都得到 $-1$。

## 考场自查

先检查矩阵是否对称。再看 $y$ 只出现在 $-xy$ 里，所以 $f_y=-x$ 对 $y$ 求导为 0，矩阵中心必须填 0。把 $-3z^2$ 改为 $+3z^2$ 时，只有右下角会从 $-6$ 变成 $6$。
