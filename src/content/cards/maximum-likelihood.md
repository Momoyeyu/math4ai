---
title: "最大似然估计"
aliases: ["最大似然", "最大似然估计", "MLE", "ML", "似然", "加权最小二乘"]
category: probability
summary: "固定已观测的数据，把似然看成参数的函数，选择使数据密度最大的参数。"
source: "S2 · PDF 第 119–122 页"
formula: |-
  \hat w_{\rm ML}\in\arg\max_w p(y\mid w)
---

线性模型 $Y=X^\top w+N$，$N\sim\mathcal N(0,\Sigma)$，Σ 已知且不随 w 变化。取负对数并删除与 w 无关的项，等价于最小化

$$J=\tfrac12(y-X^\top w)^\top\Sigma^{-1}(y-X^\top w).$$

梯度为 $X\Sigma^{-1}(X^\top w-y)$。X 行满秩时解为 $(X\Sigma^{-1}X^\top)^{-1}X\Sigma^{-1}y$。

例：同一常数 w 的观测为 0、2，独立噪声方差 1、4。$J=\frac12[w^2+(w-2)^2/4]$，求导 $w+(w-2)/4=0$，得 w=0.4。噪声小的观测权重更大。同方差高斯噪声给出普通最小二乘。
