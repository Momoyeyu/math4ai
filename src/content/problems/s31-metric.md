---
title: "加权单位球里的最速下降"
chapter: "3.1–3.2"
order: 306
source: "S3.1–3.2 · PDF 第 15–16 页"
summary: 把加权椭球换成普通单位球，再用内积不等式找最陡方向。
basics: ["derivatives", "gradient-descent"]
---

## 题目

求 $\min_{p^\top Mp\le1}g^\top p$，$M\succ0,g\ne0$；代入 $g=(1,4),M=\operatorname{diag}(1,16)$ 与欧氏结果比较。

## 解题过程


硬约束版本为

$$
\min_{\boldsymbol p^\top\boldsymbol M\boldsymbol p\le1}\boldsymbol g^\top\boldsymbol p.
$$

令 $\boldsymbol q=\boldsymbol M^{1/2}\boldsymbol p$，约束变成 $\|\boldsymbol q\|_2\le1$，目标变成 $(\boldsymbol M^{-1/2}\boldsymbol g)^\top\boldsymbol q$。再用 Cauchy–Schwarz 即得

$$
\boxed{\boldsymbol p_\star=-\frac{\boldsymbol M^{-1}\boldsymbol g}{\sqrt{\boldsymbol g^\top\boldsymbol M^{-1}\boldsymbol g}}},\qquad \boldsymbol g\ne0.
$$

本题 $M^{-1}g=(1,1/4)$，$g^\top M^{-1}g=2$，因此 $p=-(1,1/4)/\sqrt2$。欧氏解为 $-(1,4)/\sqrt{17}$。两者分别满足自身单位约束。

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
