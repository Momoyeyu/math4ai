---
title: "MAP 与 MMSE"
aliases: ["MAP", "MMSE", "最大后验", "最小均方误差"]
category: probability
summary: "MAP 取后验众数，MMSE 取后验均值；高斯后验下二者相同。"
source: "S2 · PDF 第 125–129 页"
formula: |-
  \hat w_{\rm MMSE}=E[w\mid y]
---

MAP 最大化 $p(w\mid y)$；MMSE 最小化 $E[\|w-a\|^2\mid y]$。令 m=E[w|y]，展开得到

$$E[\|w-a\|^2\mid y]=E[\|w-m\|^2\mid y]+\|m-a\|^2,$$

交叉项因条件均值为零消失，所以最优 a=m。需要后验二阶矩有限。

例：后验是 $\mathcal N(1,1/2)$ 时两者都为 1。非高斯例：参数取 0、2 的后验概率分别为 0.6、0.4，则 MAP=0，而 MMSE=0.8。

同方差高斯噪声、零均值各向同性高斯先验下，MAP 等价于岭回归，$\lambda=\sigma^2/\tau^2$。改为绝对参数误差时，标量最优决策是后验中位数；不要把观测残差和参数估计误差混为一谈。
