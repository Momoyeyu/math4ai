---
title: '从单层外积到 K-FAC：为什么不是 Shampoo'
chapter: '3.4'
order: 12
source: 'S3.4 · PDF 第 6–8 页'
summary: '先展开单样本梯度外积，再区分期望分解与 Gram 累计。'
basics: [linear-algebra, gradient-descent]
---

## 题目

线性层 $z=Wa$，$a\in\mathbb R^n,\delta=\nabla_z\ell\in\mathbb R^m$。推导单样本梯度、K-FAC 层块与双侧求解，并比较 Shampoo 的左右统计量。

## 解题过程

链式法则给出 $\partial\ell/\partial W_{ij}=\delta_i a_j$，故 $G=\delta a^\top$。按列堆叠时 $\operatorname{vec}(G)=a\otimes\delta$，层 Fisher 块为

$$
F_{\rm layer}=E[aa^\top\otimes\delta\delta^\top]\approx E[aa^\top]\otimes E[\delta\delta^\top]=A\otimes S.
$$

Fisher 的标签期望按模型输出分布取。这里近似将联合二阶矩拆成两个期望的乘积，独立性是充分条件，而非恒等式。利用 vec 恒等式，

$$
(A\otimes S)\operatorname{vec}(U)=\operatorname{vec}(G)\iff SUA=G.
$$

若 $S,A$ 正定，则 $U=S^{-1}GA^{-1}$，更新为 $W^+=W-\eta U$。

另一方面，同一个单样本梯度的 Gram 为

$$
GG^\top=\delta a^\top a\delta^\top=\|a\|_2^2\delta\delta^\top,
$$

$$
G^\top G=a\delta^\top\delta a^\top=\|\delta\|_2^2aa^\top.
$$

Shampoo 累计的是这两个带额外范数权重的梯度 Gram，使用逆四次根；K-FAC 估计激活与反传信号的因子，并使用逆矩阵。二者都双侧变换，但统计对象与幂次不同。

## 考场自查

不要把 $E[aa^\top\otimes\delta\delta^\top]$ 的分解当作永远精确；也不要把历史梯度 Gram 当作 Fisher 的直接分解。
