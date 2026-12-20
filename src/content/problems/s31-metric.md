---
title: "加权单位球里的最速下降"
chapter: "3.1–3.2"
order: 306
difficulty: 4
source: "S3.1–3.2 · PDF 第 15–16 页"
summary: 令 q=M 的平方根乘 p，把约束换成单位球再求最小内积。
basics: ["derivatives", "gradient-descent"]
---

## 题目

设 $M\succ0,g\ne0$，求 $\min_{p^\top Mp\le1}g^\top p$。用图中 $g=(1,4)^\top,M=\operatorname{diag}(1,16)$ 算出方向，并与欧氏单位球的结果比较。

## 解题过程

### 1. 将椭球约束换成圆球

$M$ 对称正定，存在可逆的正定平方根 $M^{1/2}$，满足 $M^{1/2}M^{1/2}=M$。令 $q=M^{1/2}p$，则 $p=M^{-1/2}q$。
$$
p^\top Mp=q^\top q,\qquad g^\top p=(M^{-1/2}g)^\top q.
$$

现在约束为 $\|q\|_2\le1$。

### 2. 用内积不等式取到最小值

记 $a=M^{-1/2}g\ne0$。Cauchy–Schwarz 不等式给出
$$
a^\top q\ge-\|a\|_2\|q\|_2\ge-\|a\|_2.
$$

取 $q=-a/\|a\|_2$ 时等号成立。换回得到
$$
p_\star=-\frac{M^{-1}g}{\sqrt{g^\top M^{-1}g}}.
$$

### 3. 代入数值并验算

$M^{-1}=\operatorname{diag}(1,1/16)$，因此 $M^{-1}g=(1,1/4)$，$g^\top M^{-1}g=1+4/4=2$。
$$
p_\star=\frac{(-1,-1/4)}{\sqrt2},\quad p_\star^\top Mp_\star=\tfrac12+16\times\tfrac1{32}=1.
$$

最小目标值 $g^\top p_\star=-\sqrt2$。

欧氏约束是 $M=I$，故 $p_E=-(1,4)/\sqrt{17}$，目标值为 $-\sqrt{17}$。两个可行域不同，不能据两个最小值大小断言某算法更好。

## 考场自查

若 $g=(1,0)$、$M$ 不变，答案应为 $(-1,0)$。归一化检查用 $p^\top Mp=1$，不是默认 $\|p\|_2=1$。
