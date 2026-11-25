---
title: 施密特正交化
aliases: [施密特标准正交化, 施密特, Gram-Schmidt, Gram–Schmidt, 格拉姆-施密特]
category: linear-algebra
summary: 依次从新向量减去它在已得到的正交方向上的投影，再将残差归一化。
formula: |-
  u_k=x_k-\sum_{j<k}(q_j^\top x_k)q_j,\quad q_k=u_k/\|u_k\|_2
source: S1 · PDF 第 22–29 页
---

假设 $q_1,\ldots,q_{k-1}$ 已经是单位正交向量。由于 $q_i^\top q_j=0$（$i\ne j$），上式中的 $q_i^\top u_k$ 恰好等于 $q_i^\top x_k-q_i^\top x_k=0$。所以剩余方向垂直于已有的每个方向。若 $u_k=0$，说明新向量在已有方向的张成空间内，应跳过这一步。

例如 $x_1=(1,1)^\top,\ x_2=(1,0)^\top$。取 $q_1=(1,1)^\top/\sqrt2$，则
$$
u_2=(1,0)^\top-\tfrac12(1,1)^\top=\tfrac12(1,-1)^\top,\quad q_2=(1,-1)^\top/\sqrt2.
$$
