---
title: "方差与二阶矩"
aliases: ["方差", "二阶矩", "均方", "Var"]
category: probability
summary: "方差测量围绕均值的平方波动，二阶矩则测量围绕零的平方大小。"
source: "S2 · PDF 第 113–117 页"
formula: |-
  \operatorname{Var}(X)=E[X^2]-(E[X])^2
---

展开 $E[(X-\mu)^2]$ 得 $E[X^2]-2\mu E[X]+\mu^2=E[X^2]-\mu^2$，其中 μ=E[X]，要求二阶矩有限。

若 X 等概率取 1、3，均值 2，二阶矩 5，方差 1。加常数不改变方差，乘 a 后方差变成 $a^2\operatorname{Var}(X)$。

一般 $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)+2\operatorname{Cov}(X,Y)$；只有协方差为零时才能直接相加。
