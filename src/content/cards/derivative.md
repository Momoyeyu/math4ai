---
title: "偏导数"
aliases: ["偏导", "求导公式", "一元求导"]
category: calculus
summary: "只改变一个变量，冻结其余变量，求函数对该变量的变化率。"
source: "高数基础"
formula: |-
  \frac{\partial f}{\partial x_i}=\lim_{h\to0}\frac{f(x+he_i)-f(x)}h
---

一元求导公式可直接用在被选中的变量上：

$$(x^n)'=nx^{n-1},\quad(e^x)'=e^x,\quad(\ln x)'=1/x\ (x>0),\quad(\sin x)'=\cos x.$$

乘积法则为 $(uv)'=u'v+uv'$，商法则为 $(u/v)'=(u'v-uv')/v^2$（$v\ne0$）。

例如 $f(x,y)=x^2y+xy^2$，对 x 求导时 y 为常数，故 $f_x=2xy+y^2$；同理 $f_y=x^2+2xy$。在 $(1,2)$ 得 $f_x=8,f_y=5$。偏导存在只说明沿坐标轴有变化率，不保证函数连续或可微。
