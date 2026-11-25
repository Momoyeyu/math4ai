---
title: "曲率、条件数与最优固定学习率"
chapter: "3.1–3.2"
order: 307
source: "S3.1–3.2 · PDF 第 24–29、42 页"
summary: 分别计算最陡和最平的特征方向，让两个最坏收缩因子一样大。
basics: ["derivatives", "gradient-descent"]
---

## 题目

$H=\operatorname{diag}(1,16)$。求方向曲率、条件数、等高线半轴比、最优固定步长；求 $\eta=0.1$ 时误差范数与函数差的收缩因子。

## 解题过程

采用初值 $x_0=(3,1.5)^\top$。在一般正定情形记 $H=Q\Lambda Q^\top$，$\mu=\lambda_{\min}(H)$，$L=\lambda_{\max}(H)$。


固定单位向量 $\boldsymbol v$，沿直线定义 $\phi(t)=f(\boldsymbol x+t\boldsymbol v)$。链式法则给出

$$
\phi'(0)=\boldsymbol g^\top\boldsymbol v,\qquad
\boxed{\phi''(0)=\boldsymbol v^\top\boldsymbol H\boldsymbol v}.
$$

因此 $\boldsymbol v^\top\boldsymbol H\boldsymbol v$ 就是这个方向上的曲率。必须指定 $\|\boldsymbol v\|_2=1$，才能公平比较不同方向；否则把向量放大两倍，二次型会放大四倍。

对二次函数 $f(x)=\frac12(x_1^2+16x_2^2)$

$$
f(\boldsymbol x)=\frac12(x_1^2+16x_2^2),\qquad\boldsymbol H=\operatorname{diag}(1,16),
$$

取 $\boldsymbol v=(\cos\theta,\sin\theta)^\top$，得到

$$
\boldsymbol v^\top\boldsymbol H\boldsymbol v=\cos^2\theta+16\sin^2\theta.
$$

最平缓方向的曲率为 1，最陡方向为 16。


记

$$
\mu=\lambda_{\min}(\boldsymbol H)>0,\qquad L=\lambda_{\max}(\boldsymbol H),\qquad
\boxed{\kappa(\boldsymbol H)=\frac L\mu}.
$$

这是正定 Hessian 的谱条件数。大特征值限制可用步长，小特征值对应移动缓慢的方向；两者相差越大，普通 GD 越难兼顾。

等高线 $\sum_i\lambda_i z_i^2=2c$ 的第 $i$ 条半轴长为 $\sqrt{2c/\lambda_i}$，所以最长与最短半轴之比是 $\sqrt\kappa$。二次函数 $f(x)=\frac12(x_1^2+16x_2^2)$ $\kappa=16$，半轴比为 4。

> **❓ 非凸 Hessian 有负特征值时，也能直接用 $L/\mu$ 吗？**
>
> 本节把 $\mu$ 当作正的最小曲率，用它讨论收缩速度；这要求 $\boldsymbol H\succ0$。非凸问题的负曲率和零曲率要另行分析，不能沿用这个收敛解释。


误差范数满足

$$
\|\boldsymbol x_{t+1}-\boldsymbol x_\star\|_2\le\rho(\eta)\|\boldsymbol x_t-\boldsymbol x_\star\|_2,\qquad
\rho(\eta)=\max_i|1-\eta\lambda_i|.
$$

在稳定区间 $0<\eta<2/L$ 中，最坏方向来自曲率区间的两个端点。最佳平衡是

$$
1-\eta\mu=\eta L-1.
$$

解得

$$
\boxed{\eta_\star=\frac2{L+\mu},\qquad\rho_\star=\frac{\kappa-1}{\kappa+1}}.
$$

误差范数的最坏收缩因子是 $\rho$；由于函数差是各方向误差的平方加权和，其最坏收缩因子是 $\rho^2$。这两个量要分清。

二次函数 $f(x)=\frac12(x_1^2+16x_2^2)$中 $\eta_\star=2/17$、$\rho_\star=15/17$。若采用课件的 $\eta=0.1$，则

$$
\boldsymbol x_t=\begin{bmatrix}3(0.9)^t\\1.5(-0.6)^t\end{bmatrix}.
$$

第 10 步 $x_{10,1}\approx1.0460$，$x_{10,2}\approx0.00907$。误差范数的最坏收缩因子为 $0.9$，函数差的最坏收缩因子为 $0.81$。

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
