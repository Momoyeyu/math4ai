---
title: "指数移动平均"
aliases: ["EMA", "指数滑动平均"]
category: "optimization"
summary: "让旧数据权重按指数衰减；记忆越长越平滑，但追随新尺度越慢。"
source: "S3.3 · PDF 第 11–14、39 页"
formula: |-
  v_t=\rho v_{t-1}+(1-\rho)x_t
---

零初始化展开为 $v_t=(1-\rho)\sum_{s=1}^t\rho^{t-s}x_s$。长期权重 $(1-\rho)\rho^k$ 的平均滞后为 $\rho/(1-\rho)$，半衰期为 $\log(1/2)/\log\rho$。常说的窗口 $1/(1-\rho)$ 不是硬截止。

从 $v_0=1$ 开始，后续输入恒为9，则 $v_k-9=\rho(v_{k-1}-9)$，所以 $v_k=9-8\rho^k$。EMA 可以下降，不具累计和的单调性。
