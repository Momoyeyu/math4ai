---
title: "正定矩阵是否保证全步下降"
chapter: "3.1–3.2"
order: 303
difficulty: 2
source: "S3.1–3.2 · PDF 第 18–19 页"
summary: 保留题设二次函数，取单位预条件矩阵算出一个反例。
basics: ["derivatives", "gradient-descent"]
---

## 题目

对 $f(x)=\frac12(x_1^2+16x_2^2)$，记 $g=\nabla f(x)$。若 $P\succ0$，是否一定有 $f(x-Pg)<f(x)$？说明正定性到底保证什么。

## 解题过程

### 1. 用课件原函数构造反例

取 $x=(0,1)^\top$、$P=I$（单位矩阵是正定的）。梯度 $g=(0,16)^\top$，全步更新得到 $x-Pg=(0,-15)^\top$。
$$
\begin{aligned}
f(0,1)&=\tfrac12\times16=8,\\
f(0,-15)&=\tfrac12\times16\times225=1800.
\end{aligned}
$$

从 8 增到 1800，一组反例已足以推翻命题。

### 2. 区分方向和走多远

令 $p=-Pg$。当 $g\ne0$，正定性给出 $g^\top p=-g^\top Pg<0$。这是沿该方向在起点处的变化率为负，说明足够小的步长能下降，不代表步长1也可以。

### 3. 本题把步长限制算出来

对 $P=I,x=(0,1)$，带步长的点是 $(0,1-16\eta)$，函数值为 $8(1-16\eta)^2$。它小于原值8恰当且仅当 $|1-16\eta|<1$，即 $0<\eta<1/8$。

**补充推导**。一般的充分条件也可由下降引理得到。若梯度为 $L$-Lipschitz，令 $\lambda_{\max}(P)$ 为 $P$ 最大特征值，则
$$
f(x-\eta Pg)\le f(x)-\eta g^\top Pg+\tfrac L2\eta^2g^\top P^2g.
$$

对特征值逐个比较可得 $P^2\preceq\lambda_{\max}(P)P$，于是 $0<\eta<2/[L\lambda_{\max}(P)]$ 且 $g\ne0$ 足以保证严格下降。

## 考场自查

本反例取 $\eta=1/16$ 会直接到原点；取 $\eta=1/8$ 到 $(0,-1)$，函数值仍为8。边界不满足“严格下降”。
