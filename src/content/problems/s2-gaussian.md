---
title: '从高斯观测推导 ML、MAP 与 MMSE'
chapter: '2'
order: 130
difficulty: 5
source: 'S2 · PDF 第 119–129 页（合并推导与思考题）'
summary: '先取负对数，把高斯密度变成平方误差。有先验时，再加一项偏离先验均值的代价。'
shortTitle: 高斯观测的三种估计方法
basics: [probability, least-squares, derivatives]
---

## 题目

每列一个样本，$X\in\mathbb R^{d\times n}$，$w\in\mathbb R^d$。线性观测模型为

$$
Y=X^\top w+N,\quad N\sim\mathcal N(0,\Sigma).
$$

$y$ 是实际观测到的 $n$ 维向量。$\Sigma\succ0$ 已知，且不依赖 $w$。

1. 将 $w$ 视为未知常量，求最大似然估计（ML）。
2. 再设 $w\sim\mathcal N(\mu_0,\Sigma_0)$，$\Sigma_0\succ0$，与噪声独立。求后验分布、最大后验估计（MAP）和最小均方误差估计（MMSE）。
3. 说明与岭回归的关系，讨论先验减弱、改变噪声、先验或决策损失的影响。

## 解题过程

### 1. ML 选最能解释观测值的参数

固定 $y$，比较不同 $w$ 下的概率密度。记残差 $r=X^\top w-y$，高斯密度和负对数分别为

$$
\begin{aligned}
p(y\mid w)&=\frac{\exp(-\tfrac12 r^\top\Sigma^{-1}r)}
 {(2\pi)^{n/2}|\Sigma|^{1/2}},\\
-\log p(y\mid w)&=\tfrac n2\log(2\pi)+\tfrac12\log|\Sigma|\\
&\quad+\tfrac12r^\top\Sigma^{-1}r.
\end{aligned}
$$

概率密度越大，负对数越小。前两项与 $w$ 无关，只需最小化末项 $J$。先对 $r$ 求导，再乘 $\partial r/\partial w=X$。

$$
\begin{aligned}
\nabla_r J&=\Sigma^{-1}r,\\
\nabla_w J&=X\Sigma^{-1}(X^\top w-y),\\
\nabla_w^2 J&=X\Sigma^{-1}X^\top\succeq0.
\end{aligned}
$$

令梯度为零。若 $X$ 行满秩，Hessian 正定，故有唯一解。

$$
\begin{aligned}
X\Sigma^{-1}X^\top w&=X\Sigma^{-1}y,\\
\hat w_{\rm ML}&=(X\Sigma^{-1}X^\top)^{-1}X\Sigma^{-1}y.
\end{aligned}
$$

若 $\Sigma=\operatorname{diag}(\sigma_i^2)$，则 $J=\tfrac12\sum_i r_i^2/\sigma_i^2$。噪声方差越小，权重越大。若各方差相同，就是普通最小二乘。

### 2. MAP 把先验也乘进去

现在 $w$ 是随机变量。给定 $y$ 后，贝叶斯公式给出 $p(w\mid y)\propto p(y\mid w)p(w)$。取负对数把乘法变成加法，略去常数。

$$
\begin{aligned}
Q(w)&=J(w)+\tfrac12(w-\mu_0)^\top\Sigma_0^{-1}(w-\mu_0),\\
\nabla Q&=X\Sigma^{-1}(X^\top w-y)+\Sigma_0^{-1}(w-\mu_0)\\
&=Aw-b,
\end{aligned}
$$

其中 $A=X\Sigma^{-1}X^\top+\Sigma_0^{-1}$，$b=X\Sigma^{-1}y+\Sigma_0^{-1}\mu_0$。由 $Aw=b$ 得 $m=A^{-1}b$。令 $C=A^{-1}$，用 $Am=b$ 配方。

$$
\begin{aligned}
Q(w)&=\tfrac12 w^\top Aw-b^\top w+c\\
&=\tfrac12(w-m)^\top A(w-m)+c-\tfrac12m^\top Am.
\end{aligned}
$$

这正是均值 $m$、协方差 $C$ 的高斯分布的负对数形式。故 $w\mid y\sim\mathcal N(m,C)$，密度最大处为 $\hat w_{\rm MAP}=m$。

### 3. MMSE 选使平均平方误差最小的数

把估计值记为 $a$，拆成 $w-a=(w-m)+(m-a)$。条件期望下，交叉项为零。

$$
\begin{aligned}
E[\|w-a\|^2\mid y]
&=E[\|w-m\|^2\mid y]\\
&\quad+2\underbrace{E[w-m\mid y]}_{0}^\top(m-a)\\
&\quad+\|m-a\|^2.
\end{aligned}
$$

只有最后一项含 $a$，取 $a=m$ 时最小。因此 $\hat w_{\rm MMSE}=m$。这里 MAP 和 MMSE 相同，因为高斯后验的众数和均值重合。

### 4. 什么时候变成岭回归？

令 $\Sigma=\sigma^2 I,\ \mu_0=0,\ \Sigma_0=\tau^2I$。把目标乘正数 $\sigma^2$，最优点不变。

$$
\begin{aligned}
\sigma^2 Q(w)&=\tfrac12\|X^\top w-y\|^2
 +\tfrac{\sigma^2}{2\tau^2}\|w\|^2,\\
\lambda&=\sigma^2/\tau^2,\\
\hat w_{\rm MAP}=\hat w_{\rm MMSE}
&=(XX^\top+\lambda I)^{-1}Xy.
\end{aligned}
$$

先验方差 $\tau^2\to\infty$ 时，$\lambda\to0^+$。若 $X$ 行满秩，回到普通最小二乘。若秩亏，不能直接令 $\lambda=0$ 求逆，这个极限会选出最小范数的最小二乘解。

### 5. 改一项假设，哪一项会跟着变？

- **改噪声**。独立同尺度拉普拉斯噪声给 $p(N_i)\propto e^{-|N_i|/b}$。取负对数相加得到 $\sum_i |r_i|/b$，ML 变为最小绝对偏差。
- **改先验**。保留高斯噪声，改用 $p(w_j)\propto e^{-\alpha|w_j|}$ 的独立先验，MAP 的惩罚项变为 $\alpha\sum_j|w_j|$。
- **改决策损失**。后验固定时，标量平方损失选后验均值，绝对损失选后验中位数。

## 考场自查

取标量模型 $Y=w+N$，$y=2$，噪声与先验都是标准正态。ML 只最小化 $(w-2)^2$，得 2。加入先验后，$(w-2)^2+w^2=2(w-1)^2+2$，后验均值为 1，方差为 $1/2$，故 MAP 和 MMSE 都是 1。
