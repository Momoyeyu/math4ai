---
title: "Adam"
aliases: ["自适应矩估计"]
category: "optimization"
summary: "分别平均梯度方向和平方尺度，修正零初始化后相除；仍需学习率且未必逐步下降。"
source: "S3.3 · PDF 第 13–18、44 页"
formula: |-
  x_{t+1}=x_t-\eta_t\frac{\widehat m_t}{\sqrt{\widehat v_t}+\epsilon}
---

先更新 $m_t=\beta_1m_{t-1}+(1-\beta_1)g_t$、$v_t=\beta_2v_{t-1}+(1-\beta_2)g_t^{\odot2}$，再除以 $1-\beta_1^t,1-\beta_2^t$。零初值，常用 $.9,.999$ 对应不同记忆尺度。

首步修正后 $\hat m=g,\hat v=g^2$，大于稳定项的坐标约各走 $\eta$。因此自适应不消除总体学习率。

历史动量可能与当前梯度反向。如 $f=x^2/2,x=-.1,m_{t-1}=1,\beta_1=.9$ 得 $m_t=.89>0$，位移为负而损失上升。
