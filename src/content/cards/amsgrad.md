---
title: "AMSGrad"
aliases: ["历史最大二阶矩"]
category: "optimization"
summary: "保留二阶矩统计量的逐坐标历史最大值，恢复分母统计量的单调性。"
source: "S3.3 · PDF 第 18、46 页"
formula: |-
  \widetilde v_t=\max(\widetilde v_{t-1},v_t)
---

取 $\rho=.9,v_0=0,g_1^2=10$，之后梯度为零，则 $v_t=.9^{t-1}$，历史最大值始终为1。后续梯度为零时，无动量版本参数本来就不动，不能仅看分母宣称仍在移动。

AdaGrad 的证明依赖度量单调增加，普通 EMA 不满足。AMSGrad 恢复其中一个关键性质，但完整收敛结论还要求特定步长、动量日程、投影和有界性条件。
