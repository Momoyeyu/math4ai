---
title: 正交投影
aliases: [投影, 投影系数, 正交投影定理, 投影定理]
category: linear-algebra
summary: 投影是直线或子空间中离原向量最近的点。原向量减去投影，得到与该空间垂直的残差。
formula: |-
  \operatorname{proj}_u x=\frac{u^\top x}{u^\top u}u
source: S1 · PDF 第 22–30 页
---

投影到非零向量 $u$ 所在的直线，结果要形如 $cu$，残差 $x-cu$ 要与 $u$ 垂直：
$$
u^\top(x-cu)=0
\ \Rightarrow\
c=\frac{u^\top x}{u^\top u},
\qquad \operatorname{proj}_u(x)=cu.
$$
如果 $u$ 已经是单位向量，分母为 $1$。施密特正交化就是从新向量依次减掉旧方向上的投影，再单位化。
