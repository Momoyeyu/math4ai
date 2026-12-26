---
title: 'Kronecker 表达与严格下降方向证明'
chapter: '3.4'
order: 7
difficulty: 5
source: 'S3.4 · PDF 第 15、28 页（课件例解改编）'
summary: '先把矩阵按第一列、第二列的顺序抄成向量，再对应乘法系数。'
shortTitle: Kronecker 积与下降方向
basics: [linear-algebra, gradient-descent]
---

## 题目

证明 $\operatorname{vec}(AGB)=(B^\top\otimes A)\operatorname{vec}(G)$，推出 Shampoo 的完整预条件矩阵，并证明非零梯度下 $-U_t$ 为下降方向。

## 解题过程

### 1. 明确按列堆叠

$\operatorname{vec}$ 就是先抄第一列，再抄第二列。例如 $\begin{bmatrix}1&2\\3&4\end{bmatrix}$ 变成 $(1,3,2,4)^\top$。Kronecker 积 $B^\top\otimes A$ 则把 $B^\top$ 的每个元素替换成“该元素乘整块 $A$”。设 $A$ 为 $m\times m$，$G$ 为 $m\times n$，$B$ 为 $n\times n$，大矩阵大小是 $mn\times mn$。

按列堆叠时 $G_{k\ell}$ 位于 $k+(\ell-1)m$；

$$
(AGB)_{ij}=\sum_{k=1}^m\sum_{\ell=1}^n A_{ik}G_{k\ell}B_{\ell j}.
$$

### 2. 对应乘法中的每个系数

Kronecker 矩阵对应元素正是 $B_{\ell j}A_{ik}$，所以两侧每个输出分量相同。逆根对称，因此

$$
\operatorname{vec}(U_t)=(R_t^{-1/4}\otimes L_t^{-1/4})\operatorname{vec}(G_t).
$$

### 3. 证明负修正量是下降方向

两因子正定，Kronecker 特征值是正特征值的两两乘积，故完整矩阵正定。更直接地，

$$
\begin{aligned}
\langle G_t,U_t\rangle_F
&=\operatorname{tr}(G_t^\top L_t^{-1/4}G_tR_t^{-1/4})\\
&=\|L_t^{-1/8}G_tR_t^{-1/8}\|_F^2>0.
\end{aligned}
$$

这里 $\langle G,U\rangle_F=\sum_{ij}G_{ij}U_{ij}$，即对应元素相乘后求和；$\|X\|_F^2$ 是所有元素的平方和。正定逆根可逆，所以非零 $G$ 变换后仍非零，平方和严格为正。

因此沿 $-U_t$ 的方向导数为负。足够小步长才能据此保证损失下降，不能声称任意步长都下降。

## 考场自查

补充自测：$A=\operatorname{diag}(2,3),B=\operatorname{diag}(4,5),G=\begin{bmatrix}1&2\\3&4\end{bmatrix}$。直接算得 $AGB=\begin{bmatrix}8&20\\36&60\end{bmatrix}$；$B^\top\otimes A=\operatorname{diag}(8,12,10,15)$ 乘 $(1,3,2,4)^\top$ 得 $(8,36,20,60)^\top$，正好按列对应。
