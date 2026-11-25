---
title: "梯度下降"
aliases: ["GD", "学习率", "负梯度"]
category: "optimization"
summary: "沿当前负梯度移动，再重新计算方向。学习率控制位移，过大可能振荡或发散。"
source: "S3.1–3.2 · PDF 第 5–9 页"
formula: |-
  x_{t+1}=x_t-\eta_t\nabla f(x_t)
---

一阶近似为 $f(x+p)\approx f(x)+g^\top p$，其中 $g=\nabla f(x)$。固定 $\|p\|_2\le1$ 时，Cauchy–Schwarz 给出 $g^\top p\ge-\|g\|_2$，非零梯度下最优方向为 $-g/\|g\|_2$。

也可最小化 $g^\top p+\|p\|^2/(2\eta)$，求导得 $p=-\eta g$。这是局部模型：梯度给方向，学习率决定局部近似使用多远。

例如 $f(x)=\frac12(x_1^2+16x_2^2)$，从 $(3,1.5)$ 以 $\eta=0.1$ 更新得到 $(2.7,-0.9)$。负梯度通常不直接指向最优点。
