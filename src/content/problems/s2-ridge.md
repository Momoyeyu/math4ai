---
title: "岭回归：求解并解释稳定性"
chapter: '2'
order: 90
source: 'S2 · PDF 第 93–99 页'
summary: "给正规方程加上 λI，再检查各奇异值方向。"
basics: [least-squares, linear-algebra, derivatives]
---

## 题目

对 $\lambda>0$，求 $\min_w\frac12\|X^\top w-y\|^2+\frac\lambda2\|w\|^2$，说明唯一性与条件数变化。

## 解题过程

记残差 $r=X^\top w-y$。由 $dr=X^\top dw$，

$$
dL=r^\top X^\top dw+\lambda w^\top dw,
$$

故 $\nabla L=X(X^\top w-y)+\lambda w$。设零得到

$$
(XX^\top+\lambda I)w=Xy,\quad w_\lambda=(XX^\top+\lambda I)^{-1}Xy.
$$

任意 $v\ne0$ 满足 $v^\top(XX^\top+\lambda I)v=\|X^\top v\|^2+\lambda\|v\|^2>0$，因此严格凸且二次目标存在唯一极小点。

若 $X=U\Sigma V^\top$，在每个奇异方向上，

$$
w_\lambda=\sum_i\frac{\sigma_i}{\sigma_i^2+\lambda}(v_i^\top y)u_i.
$$

系数由 $1/\sigma_i$ 变成有界的 $\sigma_i/(\sigma_i^2+\lambda)$；秩亏方向系数为零。正规方程矩阵条件数为

$$
\kappa_2(XX^\top+\lambda I)=\frac{\sigma_{\max}^2+\lambda}{\sigma_{\min}^2+\lambda},
$$

其中将缺失的奇异方向计作零。增大 λ 改善条件数，但引入收缩偏差，不能据此保证预测一定更好。

## 考场自查

目标若不带半系数，全部项须一致；不要把 κ(X) 与 κ(XXᵀ) 混淆。
