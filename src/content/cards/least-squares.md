---
title: 最小二乘
aliases: [正规方程, 残差平方和, 岭回归]
---

若样本放在 $X$ 的列里，预测为 $X^\top w$，令残差 $r=X^\top w-y$：
$$
f(w)=\tfrac12\|r\|^2,\quad
\nabla f=Xr,\quad
\nabla f=0\iff XX^\top w=Xy.
$$
$XX^\top$ 可逆时可以求唯一的 $w$。加上惩罚 $\tfrac{\lambda}{2}\|w\|^2$，正规方程左侧的矩阵变成 $XX^\top+\lambda I$。
