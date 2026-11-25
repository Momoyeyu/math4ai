---
title: "AdaGrad regret 界与在线到批量转换"
chapter: "3.3"
order: 329
source: "S3.3 · PDF 第 8–9、30–38 页"
summary: 把每一步的损失差控制成距离平方差，再把这些差相加。
basics: ["derivatives", "gradient-descent"]
---

## 题目

闭凸有界域满足 $\sup_{x,y}\|x-y\|_\infty\le D$，损失凸、梯度有界。令 $s_{t,i}=\sqrt{\delta^2+\sum_{k\le t}g_{k,i}^2},A_t=\operatorname{diag}(s_{t,i})$，采用加权投影 AdaGrad。证明 regret 界，并推出平均点的随机凸优化误差界。

## 解题过程


设 $\mathcal X\subset\mathbb R^d$ 非空、闭、凸且有界，每步面对凸损失 $f_t$，算法先选择 $\boldsymbol x_t\in\mathcal X$，再获得次梯度 $\boldsymbol g_t\in\partial f_t(\boldsymbol x_t)$。可微时次梯度就是梯度；一般次梯度满足

$$
f_t(\boldsymbol u)\ge f_t(\boldsymbol x_t)+\boldsymbol g_t^\top(\boldsymbol u-\boldsymbol x_t).
$$

对一个始终固定、但可以事后挑选的 $\boldsymbol u\in\mathcal X$，定义累计遗憾

$$
R_T(\boldsymbol u)=\sum_{t=1}^T[f_t(\boldsymbol x_t)-f_t(\boldsymbol u)].
$$

它比较算法与同一个固定点的累计损失，不是与每步分别挑出的最优点比较。


定义加权范数 $\|\boldsymbol z\|_{\boldsymbol A}^2=\boldsymbol z^\top\boldsymbol A\boldsymbol z$，则理论中的 AdaGrad 一步为

$$
\boldsymbol x_{t+1}=\arg\min_{\boldsymbol x\in\mathcal X}\left\{\boldsymbol g_t^\top(\boldsymbol x-\boldsymbol x_t)+\frac1{2\eta}\|\boldsymbol x-\boldsymbol x_t\|_{\boldsymbol A_t}^2\right\}.
$$

配方可写成

$$
\boldsymbol x_{t+1}=\Pi_{\mathcal X}^{\boldsymbol A_t}(\boldsymbol x_t-\eta\boldsymbol A_t^{-1}\boldsymbol g_t),\qquad
\Pi_{\mathcal X}^{\boldsymbol A}(\boldsymbol z)=\arg\min_{\boldsymbol x\in\mathcal X}\|\boldsymbol x-\boldsymbol z\|_{\boldsymbol A}^2.
$$

$\mathcal X=\mathbb R^d$ 时便回到无约束更新；下面的有界域理论使用带投影版本。


由投影问题的一阶最优性，记 $\boldsymbol x^+=\boldsymbol x_{t+1}$，有

$$
\langle\eta\boldsymbol g_t+\boldsymbol A_t(\boldsymbol x^+-\boldsymbol x_t),\boldsymbol u-\boldsymbol x^+\rangle\ge0.
$$

用恒等式

$$
2(\boldsymbol x^+-\boldsymbol x_t)^\top\boldsymbol A_t(\boldsymbol u-\boldsymbol x^+)
=\|\boldsymbol x_t-\boldsymbol u\|_{\boldsymbol A_t}^2-\|\boldsymbol x^+-\boldsymbol u\|_{\boldsymbol A_t}^2-\|\boldsymbol x^+-\boldsymbol x_t\|_{\boldsymbol A_t}^2
$$

和加权 Young 不等式

$$
\eta\boldsymbol g_t^\top(\boldsymbol x_t-\boldsymbol x^+)\le\frac{\eta^2}2\|\boldsymbol g_t\|_{\boldsymbol A_t^{-1}}^2+\frac12\|\boldsymbol x_t-\boldsymbol x^+\|_{\boldsymbol A_t}^2,
$$

抵消最后的距离项，再结合凸性，得到

$$
f_t(\boldsymbol x_t)-f_t(\boldsymbol u)\le
\frac{\|\boldsymbol x_t-\boldsymbol u\|_{\boldsymbol A_t}^2-\|\boldsymbol x_{t+1}-\boldsymbol u\|_{\boldsymbol A_t}^2}{2\eta}
+\frac\eta2\|\boldsymbol g_t\|_{\boldsymbol A_t^{-1}}^2.
$$


设 $\sup_{\boldsymbol x,\boldsymbol y\in\mathcal X}\|\boldsymbol x-\boldsymbol y\|_\infty\le D$，即任一坐标的差不超过 $D$。记 $\boldsymbol z_t=\boldsymbol x_t-\boldsymbol u$，则

$$
\begin{aligned}
S_T&=\sum_{t=1}^T(\|\boldsymbol z_t\|_{\boldsymbol A_t}^2-\|\boldsymbol z_{t+1}\|_{\boldsymbol A_t}^2)\\
&=\|\boldsymbol z_1\|_{\boldsymbol A_1}^2-\|\boldsymbol z_{T+1}\|_{\boldsymbol A_T}^2
+\sum_{t=2}^T\boldsymbol z_t^\top(\boldsymbol A_t-\boldsymbol A_{t-1})\boldsymbol z_t\\
&\le D^2\sum_i s_{T,i}.
\end{aligned}
$$

最后一行使用 $s_{t,i}$ 只增不减以及 $|z_{t,i}|\le D$。**度量在变，距离差不能直接逐项相消；额外变化项要靠单调性控制。**


由于 $s_{t,i}^2-s_{t-1,i}^2=g_{t,i}^2$，

$$
\frac{g_{t,i}^2}{s_{t,i}}=(s_{t,i}-s_{t-1,i})\frac{s_{t,i}+s_{t-1,i}}{s_{t,i}}
\le2(s_{t,i}-s_{t-1,i}).
$$

于是

$$
\sum_{t=1}^T\|\boldsymbol g_t\|_{\boldsymbol A_t^{-1}}^2\le2\sum_i(s_{T,i}-\delta).
$$

三步合并得

$$
R_T(\boldsymbol u)\le\frac{D^2}{2\eta}\sum_i s_{T,i}+\eta\sum_i(s_{T,i}-\delta).
$$

取 $D>0$、$\eta=D/\sqrt2$，得到课件的界

$$
\boxed{R_T(\boldsymbol u)\le\sqrt2D\sum_{i=1}^d\sqrt{\delta^2+\sum_{t=1}^Tg_{t,i}^2}}.
$$


设 $f_t(\boldsymbol x)=\ell(\boldsymbol x;\xi_t)$，样本独立同分布，$\boldsymbol x_t$ 只依赖过去，$F(\boldsymbol x)=\mathbb E\ell(\boldsymbol x;\xi)$ 为凸函数，各项可积。则

$$
\mathbb E[f_t(\boldsymbol x_t)\mid\xi_1,\ldots,\xi_{t-1}]=F(\boldsymbol x_t).
$$

对固定 $\boldsymbol u$，$\mathbb E R_T(\boldsymbol u)=\sum_t\mathbb E[F(\boldsymbol x_t)-F(\boldsymbol u)]$。令平均点 $\overline{\boldsymbol x}_T=T^{-1}\sum_t\boldsymbol x_t$，再用 Jensen 不等式：

$$
\mathbb E[F(\overline{\boldsymbol x}_T)-F(\boldsymbol u)]\le\frac{\mathbb E R_T(\boldsymbol u)}T=O(T^{-1/2}).
$$

这保证的是平均点。它依赖凸性、有界域、投影和采样条件，不能作为一般深度网络中 Adam 的收敛定理。

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
