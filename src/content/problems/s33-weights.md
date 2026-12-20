---
title: "平方根权重的最优分配"
chapter: "3.3"
order: 317
difficulty: 3
source: "S3.3 · PDF 第 7、36 页"
summary: 把 √q 写成 √(q/h) × √h，再写出 Cauchy–Schwarz 取等条件。
basics: ["derivatives", "gradient-descent"]
---

## 题目

设 $q_i=\sum_{t=1}^Tg_{t,i}^2$ 表示坐标总梯度能量。

1. 先假设所有 $q_i>0$，求 $\min_{h_i>0,\sum_i h_i=1}\sum_iq_i/h_i$ 的最优权重与最小值。
2. 忽略稳定项，固定总能量 $Q>0$，比较能量均摊到 $k$ 个坐标和全部 $d$ 个坐标的上界能量项；解释课件 $d=16$ 图。

## 解题过程

### 1. 写出带约束的下界

$$
\sum_i\sqrt{q_i}=\sum_i\sqrt{q_i/h_i}\sqrt{h_i}.
$$
Cauchy–Schwarz 得
$$
\begin{aligned}
\left(\sum_i\sqrt{q_i}\right)^2
&\le\left(\sum_i\frac{q_i}{h_i}\right)\left(\sum_i h_i\right)\\
&=\sum_i\frac{q_i}{h_i}.
\end{aligned}
$$

### 2. 解出取等条件并给最小值

等号要求存在同一个 $c>0$，使 $\sqrt{q_i/h_i}=c\sqrt{h_i}$，即 $h_i=\sqrt{q_i}/c$。
由总和为1，$c=\sum_j\sqrt{q_j}$。因此
$$
h_i^\star=\frac{\sqrt{q_i}}{\sum_j\sqrt{q_j}},\quad\min\sum_iq_i/h_i=\left(\sum_i\sqrt{q_i}\right)^2.
$$

所有 $q_i>0$ 保证这些权重确实可行。该计算事后使用完整梯度历史；AdaGrad 实际只能使用当前已收到的梯度。

### 3. 固定总能量比较集中程度

第二问单独比较能量项，允许未激活坐标能量为0。若前 $k$ 个坐标各有 $Q/k$，则
$$
\sum_i\sqrt{q_i}=k\sqrt{Q/k}=\sqrt{kQ},\quad\frac{\sum_i\sqrt{q_i}}{\sqrt Q}=\sqrt k.
$$

所以课件 $d=16$ 时，$k=1,4,16$ 对应归一化值1、2、4。对任意分配，Cauchy–Schwarz 给 $\sum_i\sqrt{q_i}\le\sqrt{dQ}$，均摊到全部坐标时取到最坏值。

第一问若允许某些 $q_i=0$，严格要求 $h_i>0$ 时不能直接套出零权重作为可行最优点；那通常只给可逼近的下确界。这不影响第二问对能量项的比较。

## 考场自查

补充换数：$q=(1,9)$，应得 $h=(1/4,3/4)$，目标值 $1/(1/4)+9/(3/4)=16$。若写成按 $q_i$ 本身分配，会得到错误权重。
