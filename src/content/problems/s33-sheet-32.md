---
title: "习题 3.2：高斯 Hessian 与全局光滑性"
chapter: "3.3"
order: 312
difficulty: 4
source: "S3.3 · PDF 第 54 页"
summary: 先逐分量求两次导数，再按平行和垂直于 x 的方向控制 Hessian。
shortTitle: 3.2　高斯函数的光滑性
basics: ["derivatives", "linear-algebra"]
---

## 题目

设 $f(x)=\exp(-x^\top x/2)$，$x\in\mathbb R^d$。

1. 求 Hessian 矩阵。
2. 证明梯度在全空间 Lipschitz 连续，并求常数。

## 解题过程

### 1. 对指数用链式法则

$x^\top x=\sum_i x_i^2$，所以 $\partial_i(-x^\top x/2)=-x_i$。因此 $\partial_i f=-fx_i$，即 $\nabla f=-fx$。
再用乘积法则：
$$
\begin{aligned}
H_{ij}&=\partial_j(-fx_i)\\
&=-(\partial_jf)x_i-f\partial_jx_i\\
&=f x_jx_i-f\delta_{ij}.
\end{aligned}
$$

这里 $\delta_{ij}$ 在 $i=j$ 时为1，否则为0。故
$$
H(x)=e^{-\|x\|^2/2}(xx^\top-I).
$$

### 2. 分方向读出 Hessian 的特征值

记 $r=\|x\|$。$x\ne0$ 时 $xx^\top x=r^2x$，所以沿 $x$ 的特征值为 $(r^2-1)e^{-r^2/2}$。
若 $v\perp x$，则 $xx^\top v=0$，相应特征值为 $-e^{-r^2/2}$。$d=1$ 时没有垂直方向。在 $x=0$ 处直接有 $H=-I$。

### 3. 证明所有特征值绝对值至多1

令 $s=r^2\ge0$。$0\le s\le1$ 时 $|(s-1)e^{-s/2}|=(1-s)e^{-s/2}\le1$。
$s\ge1$ 时，对 $h(s)=(s-1)e^{-s/2}$ 求导：$h'(s)=(3-s)e^{-s/2}/2$。它在3处取最大值 $2e^{-3/2}\approx0.44626<1$。垂直特征值绝对值 $e^{-s/2}$ 也至多1。
对称矩阵的谱范数等于最大特征值绝对值，因此 $\|H(x)\|_2\le1$。

### 4. 沿线积分得到梯度差上界

任取 $x,y$，令 $h=y-x$。沿从 $x$ 到 $y$ 的线段 $x+th$ 对梯度积分。
$$
\begin{aligned}
\nabla f(y)-\nabla f(x)
&=\int_0^1H(x+th)\,h\,dt.
\end{aligned}
$$

取范数并用上一步：
$$
\begin{aligned}
\|\nabla f(y)-\nabla f(x)\|_2
&\le\int_0^1\|H\|_2\|h\|_2\,dt\\
&\le\|h\|_2=\|y-x\|_2.
\end{aligned}
$$

所以 $L=1$ 是全局常数。还可验证它最小：取任意单位向量 $v$，$\|\nabla f(tv)-\nabla f(0)\|/|t|=e^{-t^2/2}\to1$，任何更小常数都会在足够小的 $t$ 处失败。

## 考场自查

$H(0)=-I$，不是 $I$。一维时结果应退化为 $f''(x)=(x^2-1)e^{-x^2/2}$；负特征值的绝对值也要计入谱范数。
