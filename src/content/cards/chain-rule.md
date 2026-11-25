---
title: "多元链式法则"
aliases: ["链式法则", "复合函数求导"]
category: calculus
summary: "一条依赖路径上的导数相乘，不同路径的贡献相加。"
source: "S2 · PDF 第 7–11 页"
formula: |-
  \frac{\partial f}{\partial x_j}=\sum_i\frac{\partial f}{\partial u_i}\frac{\partial u_i}{\partial x_j}
---

若 $u=g(x)$、$f=h(u)$，底层变量改变时可能同时改变多个中间变量，所以必须把所有路径都算上，外层偏导在 $u=g(x)$ 处取值。

例如 $f=u^2+v^2,u=x+y,v=x-y$：

$$f_x=2u\cdot1+2v\cdot1=4x,\qquad f_y=2u\cdot1+2v\cdot(-1)=4y.$$

直接展开得 $f=2x^2+2y^2$，可用于核对。不能只沿 u 一条路径求导。
