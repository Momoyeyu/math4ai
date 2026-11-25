---
title: "Taylor 展开"
aliases: ["泰勒展开", "Taylor", "泰勒公式"]
category: calculus
summary: "用某点的函数值、斜率和曲率近似附近函数，是局部分析工具。"
source: "S2 · PDF 第 19–22 页"
formula: |-
  f(x+h)=f(x)+\nabla f^\top h+\tfrac12h^\top Hh+o(\|h\|^2)
---

一元函数的二阶式为 $f(a+h)=f(a)+f'(a)h+\frac12f''(a)h^2+o(h^2)$。多元式中的 $h^\top Hh$ 包括混合项，因此不能只保留各坐标平方。

例如 $f(x,y)=x^2+xy$ 在原点的梯度为零，$H=\begin{bmatrix}2&1\\1&0\end{bmatrix}$，故 $\frac12h^\top Hh=h_1^2+h_1h_2$，这里因原函数二次而精确相等。

一般光滑函数仅在 h 小时近似可靠。二阶连续可微足以给出所写 Peano 余项。
