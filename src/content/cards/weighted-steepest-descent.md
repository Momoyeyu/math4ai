---
title: "加权最速下降"
aliases: ["度量最速方向", "加权单位球"]
category: "optimization"
summary: "最速方向取决于怎样量距离；改变单位球就会改变给定梯度的最优位移方向。"
source: "S3.1–3.2 · PDF 第 16 页"
formula: |-
  p_\star=-\frac{M^{-1}g}{\sqrt{g^\top M^{-1}g}}
---

求 $\min_{p^\top Mp\le1}g^\top p$，假设 $M\succ0,g\ne0$。令 $q=M^{1/2}p$，目标成为 $(M^{-1/2}g)^\top q$，约束为欧氏单位球。Cauchy–Schwarz 给出归一化负方向，再映回即得公式。

分母保证的是 $M$-范数为1，通常不是欧氏范数为1。$g=0$ 时任意可行位移都给出相同一阶变化，不能直接使用含零分母的公式。
