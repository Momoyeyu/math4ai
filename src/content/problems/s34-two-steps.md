---
title: 'Shampoo 两步手算与逆四次根'
chapter: '3.4'
order: 2
difficulty: 5
source: 'S3.4 · PDF 第 13–14、29 页（课件例解改编）'
summary: '先算第一步的行、列内积矩阵，分别加上单位阵。'
shortTitle: Shampoo 两步手算
basics: [linear-algebra, gradient-descent]
---

## 题目

给定 $G_1=\begin{bmatrix}2&0\\0&1\end{bmatrix}$、$G_2=\begin{bmatrix}1&1\\0&1\end{bmatrix}$，$\epsilon=1,\eta=0.1,W_1=0$。按原始 Shampoo 求两步统计量、方向和参数，并验证第二步的实际更新方向是下降方向。

## 解题过程

### 1. 从单位阵开始累计第一步

$I$ 是对角线为1、其他位置为0的单位矩阵。$U_t$ 是修正后的梯度，真正的参数位移是 $-\eta U_t$。本题求 $W_2,W_3$ 是根据课件所给初值补充的计算。

从 $L_0=R_0=I$ 开始，用 $L_t=L_{t-1}+G_tG_t^\top$、$R_t=R_{t-1}+G_t^\top G_t$，得到

$$
\begin{aligned}
L_1&=R_1=\operatorname{diag}(5,2),\\
U_1&=L_1^{-1/4}G_1R_1^{-1/4}\\
&=\operatorname{diag}(2/\sqrt5,1/\sqrt2).
\end{aligned}
$$

具体地，$G_1G_1^\top=G_1^\top G_1=\operatorname{diag}(4,1)$，加上 $I$ 得 $\operatorname{diag}(5,2)$。第一坐标的修正为 $5^{-1/4}\cdot2\cdot5^{-1/4}=2/\sqrt5$，第二坐标同理为 $1/\sqrt2$。

所以 $W_2\approx\operatorname{diag}(-0.089443,-0.070711)$。

### 2. 把新 Gram 加在旧统计上

第二步两侧 Gram 分别是 $\begin{bmatrix}2&1\\1&1\end{bmatrix}$ 和 $\begin{bmatrix}1&1\\1&2\end{bmatrix}$，故

$$
L_2=\begin{bmatrix}7&1\\1&3\end{bmatrix},\quad R_2=\begin{bmatrix}6&1\\1&4\end{bmatrix}.
$$

### 3. 求两矩阵的特征值

例如 $\det(\lambda I-L_2)=(\lambda-7)(\lambda-3)-1=\lambda^2-10\lambda+20$。令它为零，配方得 $(\lambda-5)^2=5$。右矩阵同样给出 $(\lambda-6)(\lambda-4)-1=0$。

特征多项式分别为 $\lambda^2-10\lambda+20$ 与 $\lambda^2-10\lambda+23$，根为 $5\pm\sqrt5$、$5\pm\sqrt2$。

### 4. 用附录 A2 求逆四次根

无需显式求特征向量：对不同特征值 $\lambda_+>\lambda_-$，投影矩阵为 $(B-\lambda_-I)/(\lambda_+-\lambda_-)$ 与 $(\lambda_+I-B)/(\lambda_+-\lambda_-)$。因此

$$
h(B)=\frac{h(\lambda_+)(B-\lambda_-I)+h(\lambda_-)(\lambda_+I-B)}{\lambda_+-\lambda_-}.
$$

取 $h(\lambda)=\lambda^{-1/4}$：

$$
\begin{gathered}
L_2^{-1/4}\approx\begin{bmatrix}0.61847&-0.03709\\-0.03709&0.76681\end{bmatrix},\\[3pt]
R_2^{-1/4}\approx\begin{bmatrix}0.64277&-0.03476\\-0.03476&0.71230\end{bmatrix}.
\end{gathered}
$$

### 5. 左右相乘并更新参数

以左逆根的非对角项为例，令 $\lambda_+=5+\sqrt5\approx7.23607,\lambda_-=5-\sqrt5\approx2.76393$，则该项为

$$
\frac{7.23607^{-1/4}-2.76393^{-1/4}}{2\sqrt5}\approx-0.03709.
$$

先左乘得 $\begin{bmatrix}0.61847&0.58138\\-0.03709&0.72972\end{bmatrix}$，再右乘：

$$
\begin{aligned}
U_2&\approx\begin{bmatrix}0.37732&0.39262\\-0.04921&0.52107\end{bmatrix},\\
W_3&=W_2-0.1U_2\\
&\approx\begin{bmatrix}-0.127175&-0.039262\\0.004921&-0.122818\end{bmatrix}.
\end{aligned}
$$

### 6. 检查是不是下降方向

$\langle G_2,U_2\rangle_F=0.37732+0.39262+0.52107=1.29101>0$，所以实际更新方向 $-U_2$ 是下降方向。原梯度的左下角是 0，修正方向 $U_2$ 的左下角是 $-0.04921$。更新时再乘 $-0.1$，所以参数 $W_3$ 的左下角变成正值 $0.004921$。

若对称矩阵的两个特征值重合为 $\lambda$，则 $B=\lambda I$，直接用 $h(B)=h(\lambda)I$，不能套分母为零的插值式。

## 考场自查

把 $U_2$ 三个对应非零梯度的位置相加：$0.37732+0.39262+0.52107=1.29101>0$。下降的是 $-U_2$，其方向导数为 $-1.29101$；这只保证足够小步长下降，不是已知损失减少了1.29101。更新后 $W_{3,21}=0-0.1(-0.04921)=0.004921$，正负号可单独检查。
