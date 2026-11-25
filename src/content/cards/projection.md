---
title: 正交投影
aliases: [施密特, Gram-Schmidt, 投影系数]
---

投影到非零向量 $u$ 所在的直线，结果要形如 $cu$，残差 $x-cu$ 要与 $u$ 垂直：
$$
u^\top(x-cu)=0
\ \Rightarrow\
c=\frac{u^\top x}{u^\top u},
\qquad \operatorname{proj}_u(x)=cu.
$$
如果 $u$ 已经是单位向量，分母为 $1$。施密特正交化就是从新向量依次减掉旧方向上的投影，再单位化。
