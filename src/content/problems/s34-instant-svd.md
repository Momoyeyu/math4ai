---
title: '只用当前梯度时：奇异值为什么都变成一'
chapter: '3.4'
order: 8
source: 'S3.4 · PDF 第 16 页'
summary: '用紧致 SVD 写出两个 Gram 矩阵，逐个抵消奇异值。'
basics: [linear-algebra, gradient-descent]
---

## 题目

不累计历史且不加阻尼，令当前梯度紧致 SVD 为 $G=U_r\Sigma_rV_r^\top$。证明瞬时 Shampoo 输出 $U_rV_r^\top$，说明其与真实历史累计方法的区别。

## 解题过程

$$
GG^\top=U_r\Sigma_r^2U_r^\top,\qquad G^\top G=V_r\Sigma_r^2V_r^\top.
$$

在非零谱上定义逆根（零谱取零），得到

$$
(GG^\top)^{-1/4}G(G^\top G)^{-1/4}=U_r\Sigma_r^{-1/2}\Sigma_r\Sigma_r^{-1/2}V_r^\top=U_rV_r^\top.
$$

每个非零奇异值的变化为 $\sigma^{-1/2}\sigma\sigma^{-1/2}=1$。真实 Shampoo 累计历史后，其左右特征基一般不再与当前 $G$ 的奇异向量重合，因而不能把它简化成当前梯度的正交化。

## 考场自查

矩形或秩亏时普通逆幂未必存在，必须说明广义逆幂；结论只将非零奇异值变成1。
