---
title: 奇异值分解
aliases: [SVD, 奇异值, 奇异向量]
category: linear-algebra
summary: 用两组正交方向表达矩阵。正奇异值是各方向的伸长倍数，可从转置矩阵的乘积求出。
formula: |-
  A=U\Sigma V^\top,\quad \sigma_i=\sqrt{\lambda_i(A^\top A)}
source: S1 · PDF 第 92–116 页
---

$$
A=U\Sigma V^\top,\qquad \sigma_i=\sqrt{\lambda_i(A^\top A)}.
$$
取 $A^\top A$ 的单位特征向量作 $V$ 的列。正奇异值对应 $u_i=Av_i/\sigma_i$。零奇异值不能做除法，完整分解的剩余方向用正交补补齐。

保留最大的 $k$ 项得到截断 SVD：
$$
A_k=\sum_{i=1}^k \sigma_i u_iv_i^\top,\qquad
\|A-A_k\|_F^2=\sum_{i>k}\sigma_i^2.
$$

## 为什么先算转置乘积

从定义相乘得到
$$
A^\top A=V(\Sigma^\top\Sigma)V^\top,\qquad
AA^\top=U(\Sigma\Sigma^\top)U^\top.
$$
所以两边的非零谱都是同一组 $\sigma_i^2$。若已求出 $v_i$，把 $Av_i$ 除以 $\sigma_i$ 后长度正好是 1，因为
$$
\|Av_i\|_2^2=v_i^\top A^\top A v_i=\sigma_i^2.
$$
不同右奇异向量也会对应正交的左奇异向量，因为 $(Av_i)^\top(Av_j)=\sigma_j^2v_i^\top v_j$。若 $\sigma_i=0$，则 $Av_i=0$，这一步不能用除法。

例如 $A=\operatorname{diag}(3,-2)$，$A^\top A=\operatorname{diag}(9,4)$，于是 $\sigma_1=3,\sigma_2=2$。取 $v_i=e_i$ 时，$u_1=e_1,\ u_2=-e_2$。负号在方向向量里，奇异值保持非负。

**完整、紧凑、截断。** 完整形式保留 $U,V$ 的整组基。紧凑形式只留所有正奇异值，依然精确。截断形式可进一步丢掉较小的正奇异值，才是近似。
