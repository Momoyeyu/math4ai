---
title: '欠定方程有无穷多解，怎样找最短的一个？'
chapter: '2'
order: 110
difficulty: 3
source: 'S2 · PDF 第 110–112 页'
summary: '每个方程配一个拉格朗日乘子。先对 w 求导，再把 w = Xλ 代回原方程。'
shortTitle: 欠定方程的最小范数解
basics: [linear-algebra, derivatives, least-squares]
---

## 题目

设 $X\in\mathbb R^{d\times n}$，$n<d$ 且 $X$ 列满秩，$y\in\mathbb R^n$。用拉格朗日乘数法求满足 $X^\top w=y$ 的最小欧氏范数解。

## 解题过程

### 1. 为什么还要最小化？

这里有 $d$ 个未知数，只有 $n$ 个独立方程。比如 $w_1+w_2=2$，$(2,0)$ 和 $(1,1)$ 都是解，但长度分别为 $2$ 和 $\sqrt2$。

长度非负，选最短的解等价于选长度平方最小的解。前面乘 $\tfrac12$ 方便求导。

$$
\min_{w\in\mathbb R^d}\ \tfrac12 w^\top w,
\qquad X^\top w=y.
$$

### 2. 每个方程配一个乘子

$n$ 个方程共需 $n$ 个乘子，合成 $\lambda\in\mathbb R^n$。用 $\lambda^\top X^\top=(X\lambda)^\top$ 把含 $w$ 的项单独写出。

$$
\begin{aligned}
\mathcal L&=\tfrac12 w^\top w-\lambda^\top(X^\top w-y)\\
&=\tfrac12 w^\top w-(X\lambda)^\top w+\lambda^\top y,\\
\nabla_w\mathcal L&=w-X\lambda=0,\\
\nabla_\lambda\mathcal L&=y-X^\top w=0.
\end{aligned}
$$

第一式给出 $w=X\lambda$，第二式给出原约束。

### 3. 解出乘子，再代回去

$$
\begin{aligned}
X^\top(X\lambda)&=y,\\
\lambda&=(X^\top X)^{-1}y,\\
w^\star&=\boxed{X(X^\top X)^{-1}y}.
\end{aligned}
$$

这里能求逆，是因为 $X$ 列满秩。任取 $v\ne0$，有 $Xv\ne0$，从而 $v^\top X^\top Xv=\|Xv\|^2>0$。目标的 Hessian 是单位阵，目标严格凸，线性约束下这个解就是唯一最优解。

> 第 111–112 页有两处记号笔误。按维度检查，$X$ 是 $d\times n$，所以必须用 $X$ 乘 $n$ 维的 $\lambda$ 才能得到 $d$ 维的 $w$。课件最后的答案与上式一致。

### 4. 区分两种伪逆公式

这里求解的是 $X^\top w=y$。记 $P=(X^\top)^\dagger$，则 $w=Py$。记不清转置放哪边时，先看哪一个小方阵可逆。

| 条件 | 要尽量小的量 | $P$ |
| --- | --- | --- |
| $X$ 列满秩，$n<d$ | 满足等式时的解长度 | $X(X^\top X)^{-1}$ |
| $X$ 行满秩，$n\ge d$ | 拟合的残差长度 | $(XX^\top)^{-1}X$ |

## 考场自查

回到 $w_1+w_2=2$。取 $X=(1,1)^\top$，有 $X^\top X=2$，所以 $w^\star=X\cdot\tfrac12\cdot2=(1,1)^\top$。任意解都能写成 $(1+t,1-t)^\top$，长度平方为 $2+2t^2$，最小值确实在 $t=0$ 取得。
