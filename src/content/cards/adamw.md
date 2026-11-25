---
title: "AdamW 与解耦权重衰减"
aliases: ["AdamW", "权重衰减", "L2正则"]
category: "optimization"
summary: "将参数收缩从自适应梯度中分离，避免衰减强度被各坐标历史分母改变。"
source: "S3.3 · PDF 第 19–21 页"
formula: |-
  x_{t+1}=(1-\eta_t\lambda)x_t-\eta_t\frac{\widehat m_t}{\sqrt{\widehat v_t}+\epsilon}
---

普通无动量 SGD 中，加 $\lambda\|x\|^2/2$ 等价于将参数乘 $1-\eta\lambda$。有预条件 $P$ 时，L2 项变成 $(I-\eta\lambda P)x$，各方向收缩不同。

$P=\operatorname{diag}(1,.1),\eta\lambda=.1$ 时 L2 两坐标乘 $.9,.99$，解耦衰减均乘 $.9$。AdamW 只用数据损失梯度更新两份矩，衰减项不进入历史统计。
