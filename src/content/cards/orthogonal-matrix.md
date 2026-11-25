---
title: 正交矩阵
aliases: [正交变换, 正交阵]
category: linear-algebra
summary: 方阵的列组成标准正交基时，转置就是逆。乘它会保持向量长度和夹角。
formula: |-
  Q^{-1}=Q^\top,\qquad \|Qx\|_2=\|x\|_2
source: S1 · PDF 第 37–38、44 页
---

$(Q^\top Q)_{ij}$ 是第 $i,j$ 列的内积，所以列标准正交等价于 $Q^\top Q=I$。对方阵 $Q$，由此有 $QQ^\top=I$。长度保持来自
$$
\|Qx\|_2^2=x^\top Q^\top Qx=x^\top x.
$$
同理 $(Qx)^\top(Qy)=x^\top y$，夹角随之保持。非方阵虽可能满足 $Q^\top Q=I$，但通常 $QQ^\top$ 是投影矩阵。
