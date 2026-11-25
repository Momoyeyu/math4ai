---
title: 指数移动平均
aliases: [EMA, 指数滑动平均, 偏差修正]
---

递推 $m_t=\beta m_{t-1}+(1-\beta)x_t$。从 $m_0=0$ 展开，
$$
m_t=(1-\beta)\sum_{i=1}^t\beta^{t-i}x_i.
$$
越旧的值权重越小。当前权重总和为 $1-\beta^t$，所以启动阶段的归一化写成 $\widehat m_t=m_t/(1-\beta^t)$。
