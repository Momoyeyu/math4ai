---
title: '线性函数的梯度：三个偏导怎么排'
chapter: '2'
order: 60
difficulty: 1
source: 'S2 · PDF 第 54 页'
summary: '先对第一个变量求导。只看含它的项，其余各项都当常数。'
shortTitle: 线性函数的三个偏导
basics: [derivatives]
---

## 题目

求 $f(x)=2x_1-3x_2+4x_3$ 的梯度。

## 解题过程

### 1. 先只让一个数变

$x_1,x_2,x_3$ 是三个独立变量，下标给它们编号。让 $x_1$ 增加 1，另外两个数不动，函数值就增加 2。若改成只让 $x_2$ 增加 1，函数值反而减少 3。梯度把这三个方向上的变化率按顺序记了下来。

$\partial f/\partial x_1$ 读作“$f$ 对 $x_1$ 的偏导”。求它时，把其他变量都当常数。这里只用两条规则，$ax$ 对 $x$ 求导得 $a$，常数求导得 0。

$$
\begin{aligned}
\frac{\partial f}{\partial x_1}&=2+0+0=2,\\
\frac{\partial f}{\partial x_2}&=0-3+0=-3,\\
\frac{\partial f}{\partial x_3}&=0+0+4=4.
\end{aligned}
$$

### 2. 按题目的顺序排成一列

$$
\boxed{\nabla f=
\begin{bmatrix}
\partial f/\partial x_1\\
\partial f/\partial x_2\\
\partial f/\partial x_3
\end{bmatrix}
=\begin{bmatrix}2\\-3\\4\end{bmatrix}}
$$

符号 $\nabla f$ 表示梯度。三个结果都是常数，在哪个点求梯度都一样。再求一次导数会得到全零的 Hessian 矩阵。

## 考场自查

试把 $x_2$ 单独增加 $0.1$。函数值应减少 $0.3$。如果你的第二个分量是正的，回头检查负号。
