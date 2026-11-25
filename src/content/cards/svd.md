---
title: 奇异值分解
aliases: [SVD, 奇异值, 奇异向量]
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
