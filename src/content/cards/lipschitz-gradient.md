---
title: "梯度的 Lipschitz 连续性"
aliases: ["L光滑", "L-Lipschitz", "光滑性", "Lipschitz常数", "Lipschitz 常数", "梯度 Lipschitz"]
category: "optimization"
summary: "限制梯度随位置变化的速度，用来控制一阶近似误差和可用步长。"
source: "S3.1–3.2 · PDF 第 10 页；S3.3 · PDF 第 54 页"
formula: |-
  \|\nabla f(x)-\nabla f(y)\|\le L\|x-y\|
---

若二阶连续可微，凸区域内 $\|\nabla^2f(x)\|_2\le L$ 可通过沿线积分推出梯度 Lipschitz。非凸时要控制特征值的绝对值，不能只控制最大正特征值。

$f(x)=(x+1)^2$ 的梯度差是 $2(x-y)$，最小全局常数为2。高斯函数 $e^{-\|x\|^2/2}$ 的 Hessian 为 $f(xx^\top-I)$，其谱范数至多1，在原点达到1，因此最小全局常数为1。
