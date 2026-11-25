---
title: "从高斯观测推导 ML、MAP 与 MMSE"
chapter: '2'
order: 130
source: 'S2 · PDF 第 119–129 页'
summary: "先取负对数，把概率密度变成可求导的二次型。"
basics: [probability, least-squares, derivatives]
---

## 题目

设 $Y=X^\top w+N$，$N\sim\mathcal N(0,\Sigma)$，$\Sigma\succ0$ 已知。推导 ML；再给定独立高斯先验 $w\sim\mathcal N(\mu_0,\Sigma_0)$，推导后验、MAP、MMSE，并说明与岭回归的关系。

## 解题过程

固定已观测的 $y$，高斯密度为

$$
p(y\mid w)=\frac{\exp[-\frac12(y-X^\top w)^\top\Sigma^{-1}(y-X^\top w)]}{(2\pi)^{n/2}|\Sigma|^{1/2}}.
$$

取负对数并丢弃与 $w$ 无关的常数，得到加权平方损失 $J$。因此

$$
\nabla J=X\Sigma^{-1}(X^\top w-y),\quad
w_{\rm ML}=(X\Sigma^{-1}X^\top)^{-1}X\Sigma^{-1}y,
$$

逆矩阵式要求 X 行满秩。若 $\Sigma=\sigma^2I$，正常数缩放不改变最优点，恢复普通最小二乘。

贝叶斯公式 $p(w\mid y)\propto p(y\mid w)p(w)$ 将负对数变成

$$
Q=J+\tfrac12(w-\mu_0)^\top\Sigma_0^{-1}(w-\mu_0).
$$

展开为 $Q=\frac12w^\top Aw-b^\top w+c$，其中

$$
A=X\Sigma^{-1}X^\top+\Sigma_0^{-1},\quad b=X\Sigma^{-1}y+\Sigma_0^{-1}\mu_0.
$$

令 $C=A^{-1}$、$m=Cb$，配方得 $Q=\frac12(w-m)^\top C^{-1}(w-m)+c\prime$。故后验为 $\mathcal N(m,C)$，MAP 为众数 $m$。

对任意估计 $a$，展开平方并利用 $\mathbb E[w-m\mid y]=0$：

$$
\mathbb E[\|w-a\|^2\mid y]=\mathbb E[\|w-m\|^2\mid y]+\|m-a\|^2.
$$

于是 MMSE 为后验均值 $m$；这次等于 MAP 是因为后验高斯。

若 $\mu_0=0,\Sigma_0=\tau^2I,\Sigma=\sigma^2I$，$\sigma^2Q$ 正是岭回归，$\lambda=\sigma^2/\tau^2$。先验方差趋无穷且 X 行满秩时回到 ML；秩亏时零均值各向同性先验极限选择最小范数解。

第129页的变式：独立拉普拉斯噪声的负对数密度是 $\sum_i|y_i-x_i^\top w|/b+\text{常数}$，故 ML 对应最小绝对偏差；高斯噪声配独立拉普拉斯先验产生 $L_1$ 正则。将参数决策损失改为绝对值，标量最优决策为后验中位数，而不是均值。

## 考场自查

Σ 是观测噪声协方差，Σ₀ 是参数先验协方差；MMSE 的参数估计误差不同于最小二乘的观测残差。
