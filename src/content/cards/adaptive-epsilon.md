---
title: "自适应方法的稳定项"
aliases: ["epsilon", "稳定项", "根号内外"]
category: "optimization"
summary: "稳定项防止除零并控制极小梯度区间；放在根号内外时量纲和转折尺度不同。"
source: "S3.3 · PDF 第 45 页"
formula: |-
  \frac{g}{|g|+\epsilon}\quad\text{与}\quad\frac{g}{\sqrt{g^2+\epsilon}}
---

根号外稳定项与梯度同量纲，转折在 $|g|\approx\epsilon$；根号内与平方梯度同量纲，转折在 $|g|\approx\sqrt\epsilon$。

两处都写 $10^{-4}$ 时，转折分别为 $10^{-4}$ 与 $10^{-2}$，不能认为实现等价。比较优化器还要对齐梯度求和/平均、步数、矩状态、偏差修正和权重衰减。
