---
title: '最小二乘：换一组标签，拟合直线变多少？'
chapter: '2'
order: 80
difficulty: 3
source: 'S2 · PDF 第 89–92 页'
summary: '样本按列放。先算 X 乘自身转置和 X 乘标签，把拟合化成二元方程。'
shortTitle: 标签扰动与最小二乘拟合
basics: [least-squares, linear-algebra]
---

## 题目

每列是一个样本。用线性模型 $f(x)=w^\top x$ 拟合下列数据。

$$
X=\begin{bmatrix}1&1&1\\1&1&0.9\end{bmatrix},\quad
y=\begin{bmatrix}1\\0\\-1\end{bmatrix}.
$$

1. 用最小二乘法求 $w$。
2. 保持 $X$ 不变，换成 $y'=(0.9,-0.1,-0.8)^\top$，重新拟合，比较标签和参数分别改变多少。
3. 用奇异值分解解释放大现象，并分析最坏的扰动方向。

## 解题过程

### 1. 列正规方程，求原来的直线

第一行全是 1，所以模型可写成 $w_1+w_2t$，前者是截距，后者是斜率。前两个样本的横坐标都是 1，要求的高度却分别是 1 和 0。一条直线不可能同时穿过它们。最小二乘选择三个残差平方和最小的直线。

把三个残差写成 $r=X^\top w-y$。平方和的一半对 $r$ 求导得 $r$。再按链式法则左乘 $\partial r/\partial w=X$。

$$
\begin{aligned}
L(w)&=\tfrac12\|X^\top w-y\|^2,\\
\nabla L&=Xr=X(X^\top w-y)=0\\
&\Longrightarrow XX^\top w=Xy.
\end{aligned}
$$

左边算两行之间的内积，右边把每一行与 $y$ 做内积：

$$
\begin{aligned}
XX^\top&=\begin{bmatrix}
1+1+1&1+1+0.9\\
1+1+0.9&1+1+0.9^2
\end{bmatrix}\\
&=\begin{bmatrix}3&2.9\\2.9&2.81\end{bmatrix},\\
Xy&=\begin{bmatrix}1+0-1\\1+0-0.9\end{bmatrix}
=\begin{bmatrix}0\\0.1\end{bmatrix}.
\end{aligned}
$$

行列式为 $3(2.81)-2.9^2=0.02$。按二阶求逆公式，

$$
\begin{aligned}
(XX^\top)^{-1}&=\frac1{0.02}\begin{bmatrix}2.81&-2.9\\-2.9&3\end{bmatrix}\\
&=\begin{bmatrix}140.5&-145\\-145&150\end{bmatrix},\\
w&=(XX^\top)^{-1}\begin{bmatrix}0\\0.1\end{bmatrix}\\
&=\begin{bmatrix}-145(0.1)\\150(0.1)\end{bmatrix}
=\boxed{\begin{bmatrix}-14.5\\15\end{bmatrix}}.
\end{aligned}
$$

模型在横坐标 $t$ 处给出 $-14.5+15t$。

### 2. 只换标签，沿用同一个逆矩阵

$$
\begin{aligned}
Xy'&=\begin{bmatrix}0.9-0.1-0.8\\0.9-0.1-0.9(0.8)\end{bmatrix}
=\begin{bmatrix}0\\0.08\end{bmatrix},\\
w'&=\begin{bmatrix}-145(0.08)\\150(0.08)\end{bmatrix}
=\boxed{(-11.6,12)^\top}.
\end{aligned}
$$

新直线为 $-11.6+12t$。分别量出两次变化：

$$
\begin{aligned}
\|\Delta y\|_2&=\sqrt{0.1^2+0.1^2+0.2^2}\approx0.245,\\
\|\Delta w\|_2&=\sqrt{2.9^2+(-3)^2}\approx4.173.
\end{aligned}
$$

两次绝对变化的比值约为 $4.173/0.245\approx17$。两条直线的斜率相差 3，但观测到的横坐标只相距 0.1，在这里预测值仍然很接近。

### 3. 为什么小奇异值会放大误差？

将行满秩的 $X=U\Sigma V^\top$ 代入。$U,V$ 正交，$U^\top U=I$。令 $P=(XX^\top)^{-1}X$，则

$$
\begin{aligned}
P&=(U\Sigma\Sigma^\top U^\top)^{-1}U\Sigma V^\top\\
 &=U(\Sigma\Sigma^\top)^{-1}U^\top U\Sigma V^\top\\
 &=U(\Sigma\Sigma^\top)^{-1}\Sigma V^\top\\
 &=\sum_{i=1}^d\frac1{\sigma_i}u_iv_i^\top.
\end{aligned}
$$

最后一步是因为第 $i$ 个非零对角元变成 $\sigma_i/\sigma_i^2=1/\sigma_i$。这就是 $X^\top$ 的伪逆。$w=Py$ 会把 $y$ 在 $v_i$ 方向的分量乘 $1/\sigma_i$，送到 $u_i$ 方向。

### 4. 按课件比较最坏方向

先单独构造一组便于看清方向的标签与扰动。只列正奇异值 $\sigma_1\ge\cdots\ge\sigma_d>0$，取 $y=\|y\|v_1$ 和 $\Delta y=\|\Delta y\|v_d$。右奇异向量两两正交，故各自只留一项：

$$
P(y+\Delta y)=
\frac{\|y\|}{\sigma_1}u_1+
\frac{\|\Delta y\|}{\sigma_d}u_d.
$$

原来的 $w$ 长度为 $\|y\|/\sigma_1$，变化量 $\Delta w$ 长度为 $\|\Delta y\|/\sigma_d$。所以这个方向把绝对扰动放大 $1/\sigma_d$ 倍。若比较相对变化，则

$$
\frac{\|\Delta w\|}{\|w\|}
=\frac{\sigma_1}{\sigma_d}
 \frac{\|\Delta y\|}{\|y\|}.
$$

回到本题的数字，用 $XX^\top$ 的较小特征值估算这个放大倍数。

$$
\begin{aligned}
0&=(3-\lambda)(2.81-\lambda)-2.9^2\\
&=\lambda^2-5.81\lambda+0.02,\\
\lambda_{\min}&=\frac{5.81-\sqrt{5.81^2-4(0.02)}}2
\approx0.00344.
\end{aligned}
$$

因此 $\sigma_2=\sqrt{\lambda_{\min}}\approx0.0587$，$1/\sigma_2\approx17.04$，与第 2 步实算的约 17 倍吻合。

> 课件第 92 页的方向名称有误。$y$ 有 3 个分量，必须与同为 3 维的右奇异向量 $v_i$ 做内积。课件公式中的 $v_i^\top y$ 是正确的。

## 考场自查

两次预测分别为 $(0.5,0.5,-1)^\top$ 和 $(0.4,0.4,-0.8)^\top$。各自减去标签，得到相同残差 $(-0.5,0.5,0)^\top$。左乘 $X$ 应得到零，残差平方和都为 $0.5$。
