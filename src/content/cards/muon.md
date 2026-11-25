---
title: "Muon"
aliases: ["瞬时 Shampoo", "矩阵正交化更新"]
category: optimization
summary: "Muon 对当前矩阵动量进行近似正交化，推动非零奇异值接近一。它不维护 Shampoo 那样的历史左右 Gram 因子。"
source: "S3.4 · PDF 第 16、24 页"
formula: |-
  G=U_r\Sigma_rV_r^\top\quad\longmapsto\quad U_rV_r^\top
---

若不累计历史、也不加阻尼，瞬时 Shampoo 在非零谱上使用广义逆幂，则

$$(GG^\top)^{-1/4}G(G^\top G)^{-1/4}=U_r\Sigma_r^{-1/2}\Sigma_r\Sigma_r^{-1/2}V_r^\top=U_rV_r^\top.$$

每个非零奇异值经历 $\sigma^{-1/2}\sigma\sigma^{-1/2}=1$，课件以此连接到 Muon 的核心操作。Muon 对当前动量矩阵用多项式迭代近似执行此操作，并非直接照搬上述精确公式。

真实 Shampoo 有历史累计，其左右特征基未必与当前梯度的奇异向量相同，所以二者并不等价。矩形矩阵的结果是部分等距变换，不能无条件说两侧乘积都等于单位阵。
