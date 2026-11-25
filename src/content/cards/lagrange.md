---
title: 拉格朗日乘数法
aliases: [拉格朗日函数, 拉格朗日乘子, 拉格朗日乘数]
---

求 $f(x)$ 在 $h(x)=0$ 上的极值，先列
$$
\mathcal L(x,\lambda)=f(x)+\lambda h(x),
\qquad
\nabla_x\mathcal L=0,\quad h(x)=0.
$$
例如 $\min x^2+y^2$ 且 $x+y=2$。前两式给 $2x+\lambda=2y+\lambda=0$，所以 $x=y$，代回约束得 $x=y=1$。联立方程给的是候选点，还要确认最优性。
