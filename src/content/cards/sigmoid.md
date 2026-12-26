---
title: Sigmoid 函数
aliases: [Sigmoid, 逻辑函数]
category: calculus
summary: 把实数压到 0 和 1 之间。求导只需用函数值乘以「1 减函数值」，导数在原点最大，为 1/4。
formula: |-
  \sigma(t)=\frac1{1+e^{-t}},\quad \sigma'(t)=\sigma(t)(1-\sigma(t))
source: 微积分基础 · 复合函数求导
---

## 先看一次求导

令 $h(t)=\ln(1+e^t)$。先求对数的导数，再乘里面的导数。

$$
h'(t)=\frac{1}{1+e^t}\cdot e^t
=\frac1{1+e^{-t}}=\sigma(t).
$$

当 $t=0$ 时，$\sigma(t)=1/2$。当 $t$ 越来越大，$e^{-t}$ 越来越接近 0，所以 $\sigma(t)$ 越来越接近 1。

## 再求一次导

先写成负一次幂，求导时两个负号抵消。

$$
\begin{aligned}
\sigma'(t)
&=-(1+e^{-t})^{-2}(-e^{-t})\\
&=\frac1{1+e^{-t}}\frac{e^{-t}}{1+e^{-t}}\\
&=\sigma(t)(1-\sigma(t)).
\end{aligned}
$$

令 $s=\sigma(t)$。配方得 $s(1-s)=1/4-(s-1/2)^2$，所以导数最大为 $1/4$，在 $t=0$ 取到。
