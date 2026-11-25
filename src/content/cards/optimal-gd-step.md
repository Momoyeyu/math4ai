---
title: "二次目标的最优固定步长"
aliases: ["最优学习率", "最坏收缩因子"]
category: "optimization"
summary: "平衡最平缓与最陡方向的误差，使最坏方向收缩得尽可能快。"
source: "S3.1–3.2 · PDF 第 28–29 页"
formula: |-
  \eta_\star=\frac2{L+\mu},\qquad \rho_\star=\frac{L-\mu}{L+\mu}
---

正定二次目标的曲率在 $[\mu,L]$，误差收缩因子为 $\rho(\eta)=\max_i|1-\eta\lambda_i|$。最优点让端点幅度相同：$1-\eta\mu=\eta L-1$，解得展示公式。

曲率1和16时，步长为 $2/17$，误差范数最坏因子为 $15/17$。函数误差是坐标误差平方的加权和，因子要再平方。此结果针对固定步长、精确正定二次目标。
