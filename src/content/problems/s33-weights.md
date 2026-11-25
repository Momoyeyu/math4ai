---
title: "平方根权重的最优分配"
chapter: "3.3"
order: 317
source: "S3.3 · PDF 第 7、36 页"
summary: 先列出权重和为 1 的约束，再用内积不等式找到分配比例。
basics: ["derivatives", "gradient-descent"]
---

## 题目

给定 $q_i>0$，求 $\min_{h_i>0,\sum_i h_i=1}\sum_i q_i/h_i$。总能量固定时比较集中与均匀分布。

## 解题过程


事后记 $q_i=\sum_{t=1}^Tg_{t,i}^2>0$。若有一份总量为 1 的正权重 $h_i$ 可分配，考虑

$$
\min_{h_i>0,\ \sum_i h_i=1}\sum_i\frac{q_i}{h_i}.
$$

Cauchy–Schwarz 给出

$$
\left(\sum_i\sqrt{q_i}\right)^2\le\left(\sum_i\frac{q_i}{h_i}\right)\left(\sum_i h_i\right).
$$

等号要求 $\sqrt{q_i/h_i}$ 与 $\sqrt{h_i}$ 成比例，即

$$
h_i^\star=\frac{\sqrt{q_i}}{\sum_j\sqrt{q_j}}.
$$

于是最优权重正比于梯度总能量的平方根。AdaGrad 无法预知未来，便使用截至当前的累计能量在线构造类似权重；这里解释的是平方根结构，不是说算法预先知道事后最优分配。


忽略稳定项，固定总梯度能量 $Q=\sum_iq_i$。若能量均匀分布在 $k$ 个坐标，$\sum_i\sqrt{q_i}=\sqrt{kQ}$；越集中在少数坐标，界中的这一项越小。这里比较的是界的能量项，不同算法产生的梯度历史本身也可能不同。

若 $\|\boldsymbol g_t\|_2\le G$，Cauchy–Schwarz 给出

$$
\sum_i s_{T,i}\le\sqrt{d\left(d\delta^2+\sum_t\|\boldsymbol g_t\|_2^2\right)}\le\sqrt{d(d\delta^2+TG^2)},
$$

因而 regret 为 $O(\sqrt T)$，平均每步 regret 为 $O(T^{-1/2})$。

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
