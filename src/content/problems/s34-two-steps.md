---
title: 'Shampoo 两步手算与逆四次根'
chapter: '3.4'
order: 2
source: 'S3.4 · PDF 第 13–14、29 页'
summary: '先累计两个 Gram 矩阵，再用特征值求矩阵函数。'
basics: [linear-algebra, gradient-descent]
---

## 题目

给定 $G_1=\begin{bmatrix}2&0\\0&1\end{bmatrix}$、$G_2=\begin{bmatrix}1&1\\0&1\end{bmatrix}$，$\epsilon=1,\eta=0.1,W_1=0$。按原始 Shampoo 求两步统计量、方向和参数，并验证第二步下降。

## 解题过程

从 $L_0=R_0=I$ 开始，用 $L_t=L_{t-1}+G_tG_t^\top$、$R_t=R_{t-1}+G_t^\top G_t$，得到

$$
L_1=R_1=\operatorname{diag}(5,2),\quad U_1=L_1^{-1/4}G_1R_1^{-1/4}=\operatorname{diag}(2/\sqrt5,1/\sqrt2).
$$

所以 $W_2\approx\operatorname{diag}(-0.089443,-0.070711)$。

第二步两侧 Gram 分别是 $\begin{bmatrix}2&1\\1&1\end{bmatrix}$ 和 $\begin{bmatrix}1&1\\1&2\end{bmatrix}$，故

$$
L_2=\begin{bmatrix}7&1\\1&3\end{bmatrix},\quad R_2=\begin{bmatrix}6&1\\1&4\end{bmatrix}.
$$

特征多项式分别为 $\lambda^2-10\lambda+20$ 与 $\lambda^2-10\lambda+23$，根为 $5\pm\sqrt5$、$5\pm\sqrt2$。

无需显式求特征向量：对不同特征值 $\lambda_+>\lambda_-$，投影矩阵为 $(B-\lambda_-I)/(\lambda_+-\lambda_-)$ 与 $(\lambda_+I-B)/(\lambda_+-\lambda_-)$。因此

$$
h(B)=\frac{h(\lambda_+)(B-\lambda_-I)+h(\lambda_-)(\lambda_+I-B)}{\lambda_+-\lambda_-}.
$$

取 $h(\lambda)=\lambda^{-1/4}$：

$$
L_2^{-1/4}\approx\begin{bmatrix}.61847&-.03709\\-.03709&.76681\end{bmatrix},\quad R_2^{-1/4}\approx\begin{bmatrix}.64277&-.03476\\-.03476&.71230\end{bmatrix}.
$$

先左乘得 $\begin{bmatrix}.61847&.58138\\-.03709&.72972\end{bmatrix}$，再右乘：

$$
U_2\approx\begin{bmatrix}.37732&.39262\\-.04921&.52107\end{bmatrix},\quad W_3=W_2-.1U_2\approx\begin{bmatrix}-.127175&-.039262\\.004921&-.122818\end{bmatrix}.
$$

$\langle G_2,U_2\rangle_F=.37732+.39262+.52107=1.29101>0$，所以实际更新方向 $-U_2$ 是下降方向。左下角从零变为负值，是跨行列耦合的结果。

若对称矩阵的两个特征值重合为 $\lambda$，则 $B=\lambda I$，直接用 $h(B)=h(\lambda)I$，不能套分母为零的插值式。

## 考场自查

先累计当前梯度再求逆根；矩阵幂不是逐元素幂。$U$ 与真正下降方向 $-U$ 要分清。
