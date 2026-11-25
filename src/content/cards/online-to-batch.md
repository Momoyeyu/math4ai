---
title: "在线到批量转换"
aliases: ["平均迭代点", "online-to-batch"]
category: "optimization"
summary: "独立同分布抽样与凸性把在线遗憾界变成平均参数的期望优化误差界。"
source: "S3.3 · PDF 第 37–38 页"
formula: |-
  E[F(\bar x_T)-F(u)]\le\frac{E[R_T(u)]}{T}
---

设 $f_t(x)=\ell(x;\xi_t)$，$\xi_t$ 独立同分布，$x_t$ 仅依赖过去，$F(x)=E\ell(x;\xi)$。条件期望给出 $E[f_t(x_t)\mid\text{过去}]=F(x_t)$。

因此 $ER_T(u)=\sum_t E[F(x_t)-F(u)]$。对 $\bar x_T=T^{-1}\sum_t x_t$ 使用凸性（Jensen 不等式），即得上界。

梯度有界等条件下 AdaGrad 遗憾为 $O(\sqrt T)$，所以平均点误差 $O(T^{-1/2})$；结论不自动适用于最后一个迭代点。
