---
title: "习题 3.2：高斯 Hessian 与全局光滑性"
chapter: "3.3"
order: 312
source: "S3.3 · PDF 第 54 页"
summary: 从指数的链式法则得到 Hessian，再用谱范数界推出光滑常数。
basics: ["derivatives", "gradient-descent"]
---

## 题目

$f(x)=\exp(-x^\top x/2)$，求 Hessian，并证明梯度全局 Lipschitz，求常数。

## 解题过程

链式法则给出 $\nabla f=-fx$；再对各分量求导，

$$
H_{ij}=-\partial_j(fx_i)=f(x_ix_j-\delta_{ij}),\qquad H=f(xx^\top-I).
$$

令 $r=\|x\|$。$r>0$ 时，沿 $x$ 方向 $xx^\top$ 的特征值为 $r^2$，垂直方向为 0，因此 Hessian 的特征值为 $(r^2-1)e^{-r^2/2}$ 与 $-e^{-r^2/2}$（垂直方向在 $d=1$ 时不存在）。

写 $s=r^2$。当 $0\le s\le1$，$|s-1|e^{-s/2}\le1$；当 $s\ge1$，$(s-1)e^{-s/2}$ 的导数为 $(3-s)e^{-s/2}/2$，最大值在 $s=3$，等于 $2e^{-3/2}<1$。垂直特征值绝对值也不超过 1，所以全局 $\|H(x)\|_2\le1$。

沿线积分，

$$
\nabla f(y)-\nabla f(x)=\int_0^1H(x+t(y-x))(y-x)\,dt,
$$

取范数得 $\|\nabla f(y)-\nabla f(x)\|\le\|y-x\|$。因此 $L=1$ 可用；又 $H(0)=-I$，任何全局 Lipschitz 常数都至少为 1，所以最小常数恰为 1。

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
