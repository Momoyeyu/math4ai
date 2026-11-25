---
title: Fisher 信息矩阵
aliases: [Fisher, 费舍尔信息, 费舍尔信息矩阵]
category: probability
summary: 用对数似然梯度的外积取期望，衡量模型分布对参数变化的敏感程度。
formula: |-
  s_\theta=\nabla_\theta\log p_\theta(Y),\qquad F=E_{Y\sim p_\theta}[s_\theta s_\theta^\top]
source: S3.4 · PDF 第 6–8 页
---

一维参数时，Fisher 信息就是对数似然导数的平方的期望。若 $Y$ 为成功概率 $\theta$ 的 Bernoulli，导数在 $Y=1$ 时为 $1/\theta$，在 $Y=0$ 时为 $-1/(1-\theta)$。因此
$$
F=\theta\cdot\theta^{-2}+(1-\theta)\cdot(1-\theta)^{-2}
=\frac{1}{\theta(1-\theta)}.
$$
Fisher 使用模型分布下的期望。K-FAC 近似其层内块，Shampoo 则累计训练梯度的行列 Gram 矩阵。两者的统计对象不同。
