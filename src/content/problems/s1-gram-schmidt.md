---
title: 三个向量怎样变成标准正交基
chapter: '1'
order: 10
source: S1 · PDF 第 27–29 页
summary: 每次先减掉旧方向上的投影，三个残差都算完再单位化。
basics: [linear-algebra]
---

## 题目

把列向量 $x_1=(1,0,1)^\top$、$x_2=(1,1,0)^\top$、$x_3=(0,1,1)^\top$ 标准正交化。

## 解题过程

用施密特正交化，先取 $u_1=x_1$，再减去 $x_2$ 沿 $u_1$ 的正交投影：
$$
\begin{aligned}
c&=\frac{u_1^\top x_2}{u_1^\top u_1}=\frac{1}{2},\\
u_2&=x_2-cu_1
=(1,1,0)^\top-\tfrac12(1,0,1)^\top
=\tfrac12(1,2,-1)^\top.
\end{aligned}
$$
再算 $x_3$ 在两个方向的投影系数：
$$
\frac{u_1^\top x_3}{u_1^\top u_1}=\frac12,\qquad
\frac{u_2^\top x_3}{u_2^\top u_2}=\frac{1/2}{6/4}=\frac13.
$$
于是 $u_3=x_3-u_1/2-u_2/3=(-2,2,2)^\top/3$。

最后分别除以各自长度。把正的公因子消掉，得到
$$
e_1=\frac{(1,0,1)^\top}{\sqrt2},\quad
e_2=\frac{(1,2,-1)^\top}{\sqrt6},\quad
e_3=\frac{(-1,1,1)^\top}{\sqrt3}.
$$

## 考场自查

$u_i$ 还没有单位化时，投影系数分母有 $u_i^\top u_i$。验算三组内积都为 0，长度都为 1。
