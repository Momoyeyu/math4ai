---
title: "小批量随机梯度下降"
aliases: ["SGD", "mini-batch", "小批量"]
category: "optimization"
summary: "用抽样梯度减少每步计算成本；扩大批量降低噪声，却增加每步样本开销。"
source: "S3.1–3.2 · PDF 第 11–12、42 页"
formula: |-
  g_t=\frac1B\sum_{j=1}^B\nabla\ell_{i_j}(x_t)
---

经验风险 $f=n^{-1}\sum_i\ell_i$。固定当前参数，独立均匀有放回抽样时，$E[g_t\mid x_t]=\nabla f(x_t)$，协方差为单样本协方差除以 $B$。批量扩大16倍，标准差缩为四分之一。

固定步长下持续噪声会形成误差邻域。例如 $u^+=(1-\eta\lambda)u-\eta\xi$、$E\xi^2=\sigma^2/B$，稳态二阶矩为 $\eta\sigma^2/[B\lambda(2-\eta\lambda)]$，要求 $0<\eta\lambda<2$ 且噪声独立零均值。

公平比较批量时，应固定总样本梯度数；相同迭代次数不等于相同计算量。
