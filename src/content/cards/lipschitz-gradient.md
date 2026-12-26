---
title: "函数与梯度的 Lipschitz 常数"
aliases: ["Lipschitz", "梯度的 Lipschitz 连续性", "L光滑", "L-Lipschitz", "光滑性", "Lipschitz常数", "Lipschitz 常数", "梯度 Lipschitz"]
category: "optimization"
summary: "函数值的变化看梯度长度，梯度的变化看 Hessian 谱范数。要证常数最小，还要说明更小的数不够用。"
source: "S3.1–3.2 · PDF 第 10 页；S3.3 · PDF 第 54 页"
formula: |-
  \begin{aligned}|f(x)-f(y)|&\le L\|x-y\|_2\\\|\nabla f(x)-\nabla f(y)\|_2&\le M\|x-y\|_2\end{aligned}
---

## 先看要限制哪个量

对任意 $x,y$，若 $|f(x)-f(y)|\le L\|x-y\|_2$，就说 $f$ 是 Lipschitz 连续的。比如 $f(x)=3x+2$ 每走一格，函数值就改变 3，最小常数为 3。它的梯度恒为 3，梯度本身不会变化，所以梯度的最小常数是 0。

## 梯度的常数

若二阶连续可微，凸区域内 $\|\nabla^2f(x)\|_2\le M$ 可通过沿线积分推出梯度的 Lipschitz 常数可取 $M$。非凸时要控制特征值的绝对值，不能只控制最大正特征值。

$f(x)=(x+1)^2$ 的梯度差是 $2(x-y)$，最小全局常数为2。高斯函数 $e^{-\|x\|^2/2}$ 的 Hessian 为 $f(xx^\top-I)$，其谱范数至多1，在原点达到1，因此最小全局常数为1。
