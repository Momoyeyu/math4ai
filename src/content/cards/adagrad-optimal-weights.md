---
title: "AdaGrad 的平方根权重"
aliases: ["梯度能量", "最优对角权重"]
category: "optimization"
summary: "给定各坐标总能量时，按能量平方根分配权重可最小化加权误差项。"
source: "S3.3 · PDF 第 7、36 页"
formula: |-
  h_i^\star=\frac{\sqrt{q_i}}{\sum_j\sqrt{q_j}}
---

令 $q_i>0$，求 $\min_{h_i>0,\sum h_i=1}\sum_iq_i/h_i$。Cauchy–Schwarz 给出 $(\sum_i\sqrt{q_i})^2\le(\sum_iq_i/h_i)(\sum_i h_i)$；等号要求 $h_i\propto\sqrt{q_i}$。

若总能量 $Q$ 均匀分布在 $k$ 个坐标，$\sum_i\sqrt{q_i}=\sqrt{kQ}$。能量越集中，这项越小。算法不能预知未来，只能用当前累计能量近似这种事后分配。
