---
title: "梯度与方向导数"
aliases: ["梯度", "负梯度", "正梯度", "方向导数", "最速上升"]
category: calculus
summary: "按变量顺序把偏导排成一列，就是梯度。沿某个单位方向的变化率是梯度和该方向的内积。"
source: "S2 · PDF 第 13–22 页"
formula: |-
  \nabla f=(f_x,f_y)^\top,\quad D_u f=(\nabla f)^\top u
---

采用列梯度 $\nabla f=(f_{x_1},\ldots,f_{x_n})^\top$。可微时沿单位方向 u 的变化率由 $f(x+tu)$ 对 t 求导得到。

梯度非零时，由柯西不等式，$\nabla f^\top u\le\|\nabla f\|$，等号在 $u=\nabla f/\|\nabla f\|$ 取得；负梯度为欧氏度量下最快下降方向。梯度为零时一阶信息不能选方向。

例如 $f=x^2+2y^2$，在 $(1,1)$ 梯度为 $(2,4)^\top$，沿 $(1,0)$ 的变化率是 2，沿 $(1,1)/\sqrt2$ 是 $3\sqrt2$。
