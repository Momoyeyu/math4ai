---
title: "高斯分布"
aliases: ["高斯分布", "正态分布", "高斯噪声"]
category: probability
summary: "高斯密度由均值和协方差决定；负对数密度是距离均值的加权二次型。"
source: "S2 · PDF 第 119–124 页"
formula: |-
  p(x)=\frac{e^{-\frac12(x-\mu)^\top\Sigma^{-1}(x-\mu)}}{(2\pi)^{d/2}|\Sigma|^{1/2}}
---

这里 $X\sim\mathcal N(\mu,\Sigma)$，Σ 正定，d 为维度。均值控制中心，协方差控制波动大小与相关性。一维时退化为 $p(x)=\exp[-(x-\mu)^2/(2\sigma^2)]/(\sqrt{2\pi}\sigma)$。

例如均值 0、方差 4 的密度为 $e^{-x^2/8}/\sqrt{8\pi}$。标准化 Z=X/2 后为标准正态。

密度值不是单点概率；连续分布的单点概率为零，区间概率通过积分获得。Σ 奇异的高斯可以定义，但不具有上述全维普通密度。
