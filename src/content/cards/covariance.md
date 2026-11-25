---
title: "协方差与白化"
aliases: ["协方差", "协方差矩阵", "白化"]
category: probability
summary: "协方差记录各分量共同波动；白化用线性变换把协方差变成单位阵。"
source: "S2 · PDF 第 113–117、119–122 页"
formula: |-
  \Sigma=E[(X-\mu)(X-\mu)^\top]
---

对角元为各变量方差，非对角元 $\Sigma_{ij}=E[(X_i-\mu_i)(X_j-\mu_j)]$。固定线性变换满足 $\operatorname{Cov}(AX)=A\Sigma A^\top$，故投影 $a^\top X$ 的方差为 $a^\top\Sigma a$，PCA 正是最大化这一量。

若 Σ 正定，$Z=\Sigma^{-1/2}(X-\mu)$ 的协方差为 I。例：Σ=diag(4,9)，分别除以 2、3 后方差都为 1。

白化只保证不相关且单位方差；一般不保证各分量独立。联合高斯时不相关才可推出独立。Σ 奇异时不能直接使用普通逆平方根。
