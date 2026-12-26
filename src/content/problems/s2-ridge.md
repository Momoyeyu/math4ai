---
title: '岭回归：求解并解释为什么能减小扰动'
chapter: '2'
order: 90
difficulty: 4
source: 'S2 · PDF 第 94–98 页'
summary: '先写普通最小二乘的梯度，再加 λw。比较扰动时，看从标签 y 到参数 w 的矩阵。'
shortTitle: 岭回归为什么能减小扰动
basics: [least-squares, linear-algebra, derivatives]
---

## 题目

设 $X\in\mathbb R^{d\times n}$，每列一个样本，$n\ge d$，$y\in\mathbb R^n$，$\lambda>0$。考虑

$$
\min_w L(w)=\tfrac12\|X^\top w-y\|^2
+\tfrac\lambda2\|w\|^2.
$$

1. 求最优解并说明唯一性。
2. 记 $w_\lambda=P_\lambda y$。求 $P_\lambda$ 的奇异值。若 $X$ 行满秩，证明 $P_\lambda$ 的条件数不超过普通最小二乘的 $P_0$。
3. 求各方向放大倍数的统一上界。

## 解题过程

### 1. 梯度里多出哪一项？

如果两条直线对样本拟合得差不多，岭回归会更偏向参数较小的那条。第一项仍是残差平方和的一半，第二项给大参数增加代价。

$$
\begin{aligned}
\nabla L&=X(X^\top w-y)+\lambda w\\
&=(XX^\top+\lambda I)w-Xy.
\end{aligned}
$$

令梯度为零，解正规方程。

$$
\begin{aligned}
(XX^\top+\lambda I)w&=Xy,\\
w_\lambda&=(XX^\top+\lambda I)^{-1}Xy.
\end{aligned}
$$

任取 $v\ne0$，有

$$
\begin{aligned}
v^\top(XX^\top+\lambda I)v
&=\|X^\top v\|^2+\lambda\|v\|^2>0.
\end{aligned}
$$

所以 Hessian 正定，正规方程的系数矩阵可逆，得到唯一的全局极小点。即使 $X$ 秩亏，这一步仍成立。

### 2. 求从标签到参数的放大倍数

令 $X=U\Sigma V^\top$。用 $I=UIU^\top$ 把 $\lambda I$ 放进括号里。

$$
\begin{aligned}
P_\lambda&=(XX^\top+\lambda I)^{-1}X\\
&=U(\Sigma\Sigma^\top+\lambda I)^{-1}U^\top X\\
&=U(\Sigma\Sigma^\top+\lambda I)^{-1}\Sigma V^\top\\
&=\sum_{i=1}^d\frac{\sigma_i}{\sigma_i^2+\lambda}u_iv_i^\top.
\end{aligned}
$$

中间矩阵的第 $i$ 个对角元是 $1/(\sigma_i^2+\lambda)$，右乘 $\Sigma$ 后再乘上 $\sigma_i$。因此 $P_\lambda$ 的奇异值为

$$
a_i=\frac{\sigma_i}{\sigma_i^2+\lambda}.
$$

例如 $\sigma_i=0.1$。不加正则时该方向放大 $1/0.1=10$ 倍，取 $\lambda=0.09$ 后只放大 $0.1/(0.01+0.09)=1$ 倍。

### 3. 按课件第 97 页比较条件数

以下设 $X$ 行满秩，所有 $\sigma_i>0$。条件数是最大与最小奇异值之比。$a_i$ 未必按原来的顺序排列，所以比较任意两项。

$$
\frac{a_i}{a_j}=\frac{\sigma_i}{\sigma_j}
\frac{\sigma_j^2+\lambda}{\sigma_i^2+\lambda}.
$$

- 若 $\sigma_i\ge\sigma_j$，第二个分数至多为 1，因此 $a_i/a_j\le\sigma_i/\sigma_j$。
- 若 $\sigma_i<\sigma_j$，把等式改写为下式。此时第二个分数也至多为 1。

$$
\frac{a_i}{a_j}
=\frac{\sigma_j}{\sigma_i}
\frac{1+\lambda/\sigma_j^2}{1+\lambda/\sigma_i^2}
\le\frac{\sigma_j}{\sigma_i}.
$$

两种情况都不超过 $\sigma_{\max}/\sigma_{\min}$。普通最小二乘的 $P_0$ 的奇异值为 $1/\sigma_i$，因此

$$
\begin{aligned}
\kappa(P_\lambda)
&=\max_{i,j}\frac{a_i}{a_j}\\
&\le\frac{\sigma_{\max}}{\sigma_{\min}}
=\kappa(P_0).
\end{aligned}
$$

注意区分两个矩阵。若另问正规方程左边的 $XX^\top+\lambda I$，其特征值才是 $\sigma_i^2+\lambda$，条件数为 $(\sigma_{\max}^2+\lambda)/(\sigma_{\min}^2+\lambda)$。

### 4. 放大倍数最多能有多大？

利用平方非负。

$$
\begin{aligned}
(\sigma_i-\sqrt\lambda)^2&\ge0,\\
\sigma_i^2+\lambda&\ge2\sigma_i\sqrt\lambda,\\
0\le a_i&\le\boxed{\frac1{2\sqrt\lambda}}.
\end{aligned}
$$

当 $\sigma_i=\sqrt\lambda$ 取等号。普通最小二乘在很小的正奇异值方向上可能把扰动放得很大，岭回归给它加了上限，代价是参数会向零收缩。

## 考场自查

取 $X=[1,1],y=(1,3)^\top$。普通最小二乘解为 $4/2=2$。取 $\lambda=2$，正规方程变成 $(2+2)w=4$，解为 1。若 $\lambda=0.5$，则 $w=4/2.5=1.6$。
