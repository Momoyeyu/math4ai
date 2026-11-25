---
title: "Hessian 矩阵"
aliases: ["Hessian", "海森矩阵", "二阶偏导", "混合偏导"]
category: calculus
summary: "Hessian 记录各方向的二阶弯曲；驻点处可用它分类极值。"
source: "S2 · PDF 第 23–40 页"
formula: |-
  H_{ij}=\frac{\partial^2 f}{\partial x_i\partial x_j}
---

二阶偏导连续时可交换求导次序，H 对称。沿方向 v 的二阶变化率为 $v^\top Hv$。在梯度为零的内点：H 正定足以严格局部极小，负定足以严格局部极大，有正负特征值则为鞍点；半正定只满足极小的必要条件，不能单独下结论。

二元函数记 $H=\begin{bmatrix}A&B\\B&C\end{bmatrix}$、$D=AC-B^2$。$D>0,A>0$ 为极小；$D>0,A<0$ 为极大；$D<0$ 为鞍点；$D=0$ 需高阶分析。

例如 $x^2-y^2$ 在原点 H 为 diag(2,-2)，沿 x 上升、沿 y 下降。$x^4$ 与 $-x^4$ 在原点 H 都为零，极值却相反。
