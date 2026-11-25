---
title: "RMSProp"
aliases: ["均方根传播", "非居中RMSProp"]
category: "optimization"
summary: "用梯度平方的指数平均替代永久累加，让更新尺度适应近期梯度。"
source: "S3.3 · PDF 第 11–12、40 页"
formula: |-
  v_t=\rho v_{t-1}+(1-\rho)g_t^{\odot2},\quad x_{t+1}=x_t-\eta\frac{g_t}{\sqrt{v_t}+\epsilon}
---

全部运算逐坐标进行，课件取 $v_0=0,0<\rho<1$，稳定项在根号外。$v_t$ 可增可减，因此能遗忘早期大尺度。

平方平均估计非中心二阶矩，其平方根是均方根，不是标准差；更不是一般的 Hessian 估计。

无动量全批量版本在精确驻点梯度为零时不会自行移动。历史分母非零并不能产生新的更新方向。
