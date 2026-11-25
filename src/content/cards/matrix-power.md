---
title: 矩阵幂
aliases: [矩阵的幂, 逆四次根, 逆平方根, 矩阵平方根]
---

对实对称正定矩阵，先对角化再对每个特征值求幂：
$$
A=Q\operatorname{diag}(\lambda_i)Q^\top
\ \Rightarrow\
A^p=Q\operatorname{diag}(\lambda_i^p)Q^\top.
$$
例如 $A=\operatorname{diag}(16,81)$ 时，$A^{-1/4}=\operatorname{diag}(1/2,1/3)$。负次幂需要特征值非零。
