---
title: "AdaGrad"
aliases: ["累计平方梯度", "自适应梯度"]
category: "optimization"
summary: "按每个坐标的累计梯度能量缩小更新系数，稀疏坐标按自身激活次数衰减。"
source: "S3.3 · PDF 第 4–10、52 页"
formula: |-
  x_{t+1,i}=x_{t,i}-\eta\frac{g_{t,i}}{\sqrt{\delta^2+\sum_{s\le t}g_{s,i}^2}}
---

取 $\delta>0$ 避免分母为零。坐标系数只减不增，但实际位移还乘当前梯度。若每步梯度分别为1和4，忽略稳定项，则分母为 $\sqrt t$ 与 $4\sqrt t$，两个实际位移一样大。

二值稀疏梯度在第 $n$ 次激活时步幅为 $\eta/\sqrt n$。早期大梯度永久保留，可能令后期太慢。若平方梯度可和，系数趋正数，但梯度趋零，位移仍趋零。

每步额外存储与计算为 $O(d)$。
