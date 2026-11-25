---
title: "矩阵微分与矩阵梯度"
aliases: ["矩阵微分", "矩阵求导", "矩阵梯度", "分母布局"]
category: calculus
summary: "先写微分，再从迹内积中读出梯度，能避免矩阵转置和维度错误。"
source: "S2 · PDF 第 13–17、52–64 页"
formula: |-
  df=\operatorname{tr}((\nabla_Wf)^\top dW)
---

标量对矩阵 W 的梯度与 W 同形。向量参数时退化为 $df=(\nabla_xf)^\top dx$。

$$d(a^\top x)=a^\top dx,\quad d(x^\top Ax)=dx^\top Ax+x^\top A\,dx,$$

所以 $\nabla_x(a^\top x)=a$，$\nabla_x(x^\top Ax)=(A+A^\top)x$；只有 A 对称时才等于 2Ax。

例如 $f(W)=\frac12\|Wx-b\|^2$，令 $r=Wx-b$，$df=r^\top dW x=\operatorname{tr}(xr^\top dW)$，故 $\nabla_Wf=rx^\top$。若 W 为 m×n，r 为 m 维、x 为 n 维，梯度正好 m×n。

常用微分：$d(AB)=(dA)B+A(dB)$；由 $AA^{-1}=I$ 得 $d(A^{-1})=-A^{-1}(dA)A^{-1}$；可逆 A 满足 $d\log|\det A|=\operatorname{tr}(A^{-1}dA)$，相应梯度 $A^{-\top}$。正定 A 可直接写 $\log\det A$。
