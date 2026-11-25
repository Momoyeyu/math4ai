---
title: "Armijo 回溯线搜索"
aliases: ["Armijo条件", "回溯线搜索", "线搜索"]
category: "optimization"
summary: "逐渐缩短下降方向上的步长，直到实际下降达到一阶预测的一定比例。"
source: "S3.1–3.2 · PDF 第 38–39 页"
formula: |-
  f(x+\alpha p)\le f(x)+c\alpha g^\top p
---

给定 $g^\top p<0$、$0<c<1$，从 $\alpha=1$ 开始，失败时乘 $0<\beta<1$。可微性保证余项 $o(\alpha)$，充分小的正步长必满足条件。

双阱例 $x=.2,p=1.6,c=10^{-4},\beta=.5$：全步到1.8、损失1.2544，拒绝；半步到1、损失0，接受。线搜索检查原函数，而不是只相信二次模型。
