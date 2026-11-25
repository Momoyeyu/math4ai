---
title: "预条件"
aliases: ["预条件梯度下降", "度量矩阵"]
category: "optimization"
summary: "先用矩阵改变梯度方向与尺度；正定性保证下降方向，步长仍决定实际下降。"
source: "S3.1–3.2 · PDF 第 14–18 页"
formula: |-
  x^+=x-\eta Pg,\qquad P=M^{-1}\succ0
---

位移代价 $\|p\|_M^2=p^\top Mp$。最小化 $g^\top p+p^\top Mp/(2\eta)$ 得 $p=-\eta M^{-1}g$。度量矩阵 $M$ 越大，相应方向移动越贵。

换参数 $x=Az$ 后，链式法则给出 $g_z=A^\top g_x$，在 $z$ 中普通 GD 映回得到 $P=AA^\top$。

对正定二次 Hessian $H$，有效曲率是 $P^{1/2}HP^{1/2}$；稳定步长由它的最大特征值决定。仅有 $P\succ0$ 不保证全步下降。
