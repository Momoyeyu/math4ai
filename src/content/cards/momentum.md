---
title: "Heavy-ball 动量"
aliases: ["动量", "惯性梯度", "Heavy-ball"]
category: "optimization"
summary: "积累历史梯度，让一致方向增强、反复变号部分抵消；单步损失仍可能上升。"
source: "S3.1–3.2 · PDF 第 13 页"
formula: |-
  m_{t+1}=\beta m_t+g_t,\qquad x_{t+1}=x_t-\eta m_{t+1}
---

课件取 $m_0=0,0\le\beta<1$。展开得到 $m_{t+1}=\sum_{s=0}^t\beta^{t-s}g_s$。

二次函数特征方向上，由 $u_t-u_{t-1}=-\eta m_t$ 消去动量，得 $u_{t+1}=(1+\beta-\eta\lambda)u_t-\beta u_{t-1}$。

若改用 $m^+=\beta m+(1-\beta)g$，这是归一化平均，同一学习率不产生同一轨迹。主例 $x_0=(3,1.5),H=\operatorname{diag}(1,16),\eta=.16,\beta=.36$ 首步损失从22.5升至46.98。
