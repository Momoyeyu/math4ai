---
title: "加权投影更新"
aliases: ["加权投影", "镜像下降一步"]
category: "optimization"
summary: "有约束时按当前度量投回可行域；这一最优性关系是 AdaGrad 单步界的起点。"
source: "S3.3 · PDF 第 30、32–33 页"
formula: |-
  x^+=\arg\min_{x\in\mathcal X}\left[g^\top(x-x_t)+\frac1{2\eta}\|x-x_t\|_A^2\right]
---

假设 $\mathcal X$ 非空闭凸，$A\succ0$。配方得到 $x^+=\Pi_{\mathcal X}^A(x_t-\eta A^{-1}g)$。

最优性给出 $\langle\eta g+A(x^+-x_t),u-x^+\rangle\ge0$。展开距离差，再用加权 Young 不等式，得到
$$g^\top(x_t-u)\le\frac{\|x_t-u\|_A^2-\|x^+-u\|_A^2}{2\eta}+\frac\eta2g^\top A^{-1}g.$$
无约束时投影消失，有界域理论则不能把这一步省略。
