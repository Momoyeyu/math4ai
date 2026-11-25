---
title: "最小二乘与正规方程"
aliases: ["最小二乘", "正规方程", "残差"]
category: optimization
summary: "用预测残差的平方和选参数；最优残差与模型能产生的预测空间正交。"
source: "S2 · PDF 第 81–92 页"
formula: |-
  XX^\top w=Xy
---

课件每列一个样本：$X\in\mathbb R^{d\times n}$，$y\in\mathbb R^n$，预测为 $X^\top w$。

$$L=\tfrac12\|X^\top w-y\|^2,\quad\nabla L=X(X^\top w-y),\quad H=XX^\top.$$

因为 $v^\top Hv=\|X^\top v\|^2\ge0$，目标凸。令梯度为零得到正规方程；X 行满秩时唯一解 $w=(XX^\top)^{-1}Xy$。秩亏时参数可不唯一，但最优预测唯一。

例：常数模型拟合 1、3，有 $X=[1,1]$，故 $2w=4,w=2$，残差为 $(1,-1)$，与预测方向 $(1,1)$ 垂直。

解的稳定性依赖最小奇异值；正规方程会平方条件数，实际数值计算常用 QR 或 SVD，而不显式求逆。
