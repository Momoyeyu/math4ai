---
title: 'Kronecker 表达与严格下降方向证明'
chapter: '3.4'
order: 7
source: 'S3.4 · PDF 第 15、28 页'
summary: '先按列 vec，再用正定性证明梯度与预条件方向内积为正。'
basics: [linear-algebra, gradient-descent]
---

## 题目

证明 $\operatorname{vec}(AGB)=(B^\top\otimes A)\operatorname{vec}(G)$，推出 Shampoo 的完整预条件矩阵，并证明非零梯度下 $-U_t$ 为下降方向。

## 解题过程

按列堆叠时 $G_{k\ell}$ 位于 $k+(\ell-1)m$；

$$
(AGB)_{ij}=\sum_{k=1}^m\sum_{\ell=1}^n A_{ik}G_{k\ell}B_{\ell j}.
$$

Kronecker 矩阵对应元素正是 $B_{\ell j}A_{ik}$，所以两侧每个输出分量相同。逆根对称，因此

$$
\operatorname{vec}(U_t)=(R_t^{-1/4}\otimes L_t^{-1/4})\operatorname{vec}(G_t).
$$

两因子正定，Kronecker 特征值是正特征值的两两乘积，故完整矩阵正定。更直接地，

$$
\langle G_t,U_t\rangle_F=\operatorname{tr}(G_t^\top L_t^{-1/4}G_tR_t^{-1/4})=\|L_t^{-1/8}G_tR_t^{-1/8}\|_F^2>0.
$$

因此沿 $-U_t$ 的方向导数为负。足够小步长才能据此保证损失下降，不能声称任意步长都下降。

## 考场自查

按列 vec 时右因子在 Kronecker 左侧；$G_t\ne0$、左右因子正定是严格不等式的条件。
