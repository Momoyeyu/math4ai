---
title: "期望"
aliases: ["期望", "均值", "数学期望", "一阶矩"]
category: probability
summary: "期望是按概率加权的平均；线性性不要求随机变量独立。"
source: "S2 · PDF 第 113–117 页"
formula: |-
  \mathbb E[aX+bY]=a\mathbb E[X]+b\mathbb E[Y]
---

离散型 $\mathbb E[X]=\sum_x xp(x)$；连续型为 $\int xp(x)dx$，需相应可积条件。更一般 $\mathbb E[g(X)]=\sum_xg(x)p(x)$ 或对应积分。

例如 X 等概率取 1、3，$E[X]=2$，但 $E[X^2]=5\ne(E[X])^2=4$。非线性函数一般不能直接穿过期望。

向量期望逐分量计算；固定矩阵 A 满足 $E[AX+b]=AE[X]+b$。独立且可积时 $E[XY]=E[X]E[Y]$，不独立时不能直接拆开。
