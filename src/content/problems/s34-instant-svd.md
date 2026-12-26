---
title: '只用当前梯度时：奇异值为什么都变成一'
chapter: '3.4'
order: 8
difficulty: 4
source: 'S3.4 · PDF 第 16 页（课件例解改编）'
summary: '两个 Gram 矩阵的非零特征值都是原奇异值的平方。先用这一点算左右逆根。'
shortTitle: 瞬时 Shampoo 与奇异值
basics: [linear-algebra, gradient-descent]
---

## 题目

不累计历史且不加阻尼，令当前梯度紧致 SVD 为 $G=U_r\Sigma_rV_r^\top$。证明瞬时 Shampoo 输出 $U_rV_r^\top$，说明其与真实历史累计方法的区别。

## 解题过程

### 1. 把两个 Gram 写成 SVD 的形式

紧致 SVD 只保留 $r$ 个非零奇异值：$U_r,V_r$ 的列互相正交且长度为1，所以 $U_r^\top U_r=V_r^\top V_r=I_r$；$\Sigma_r$ 对角线上是正数。求 Gram 时中间的 $V_r^\top V_r$ 或 $U_r^\top U_r$ 消成单位阵。

$$
GG^\top=U_r\Sigma_r^2U_r^\top,\qquad G^\top G=V_r\Sigma_r^2V_r^\top.
$$

### 2. 左右各消掉半个奇异值

在非零谱上定义逆根（零谱取零），得到

$$
\begin{aligned}
&(GG^\top)^{-1/4}G(G^\top G)^{-1/4}\\
&=U_r\Sigma_r^{-1/2}\Sigma_r\Sigma_r^{-1/2}V_r^\top\\
&=U_rV_r^\top.
\end{aligned}
$$

### 3. 说明这个结论的适用范围

每个非零奇异值的变化为 $\sigma^{-1/2}\sigma\sigma^{-1/2}=1$。真实 Shampoo 累计历史后，其左右特征基一般不再与当前 $G$ 的奇异向量重合，因而不能把它简化成当前梯度的正交化。

## 考场自查

课件图的非零奇异值为4与1，输出都变成1。补充取具体矩阵 $G=\operatorname{diag}(4,1)$：两 Gram 都是 $\operatorname{diag}(16,1)$，左右逆根都是 $\operatorname{diag}(1/2,1)$，相乘得到 $I$。若 $G=\operatorname{diag}(4,0)$，广义逆幂下结果是 $\operatorname{diag}(1,0)$，不能将零奇异值也变成1。
