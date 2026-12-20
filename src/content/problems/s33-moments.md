---
title: "二阶矩、方差与批量平方"
chapter: "3.3"
order: 321
difficulty: 3
source: "S3.3 · PDF 第 40–41 页"
summary: 先展开标量平方，再把批量外积展开为同样本项和跨样本项。
basics: ["derivatives", "gradient-descent"]
---

## 题目

1. 固定参数，设标量梯度为 $g=\mu+\zeta$，$E\zeta=0,\operatorname{Var}(\zeta)=1$，求 $E[g^2]$ 与 $\operatorname{Var}(g)$。
2. 设独立同分布的向量梯度 $g^{(b)}$ 均值为 $\mu$、协方差为 $\Sigma$，令 $\bar g_B=B^{-1}\sum_{b=1}^Bg^{(b)}$，比较 $E[\bar g_B\bar g_B^\top]$ 和 $E[B^{-1}\sum_bg^{(b)}g^{(b)\top}]$。说明 Adam 用哪种统计量。

## 解题过程

### 1. 分开标量均值、平方均值与方差

$Eg=\mu$。又 $E\zeta^2=\operatorname{Var}(\zeta)+(E\zeta)^2=1$，所以
$$
E[g^2]=E[\mu^2+2\mu\zeta+\zeta^2]=\mu^2+1.
$$

而 $\operatorname{Var}(g)=E[(g-Eg)^2]=E\zeta^2=1$。均方根为 $\sqrt{\mu^2+1}$，标准差为1，不是一回事。

### 2. 由协方差还原单样本外积

向量协方差定义为 $\Sigma=E[(g-\mu)(g-\mu)^\top]$。展开并用 $Eg=\mu$ 得 $E[gg^\top]=\Sigma+\mu\mu^\top$。

### 3. 平均梯度的外积含跨样本项

$$
E[\bar g_B\bar g_B^\top]=\frac1{B^2}\sum_{b=1}^B\sum_{c=1}^BE[g^{(b)}g^{(c)\top}].
$$

当 $b=c$，共有 $B$ 项，每项为 $\Sigma+\mu\mu^\top$。当 $b\ne c$，独立性给出 $E[g^{(b)}g^{(c)\top}]=\mu\mu^\top$，共有 $B(B-1)$ 项。因此
$$
E[\bar g_B\bar g_B^\top]=\frac{B\Sigma+B^2\mu\mu^\top}{B^2}=\mu\mu^\top+\Sigma/B.
$$

### 4. 先算外积再平均没有抵消噪声项

期望的线性性直接给出
$$
\begin{aligned}
E\left[\frac1B\sum_bg^{(b)}g^{(b)\top}\right]
&=\frac1B\sum_b(\Sigma+\mu\mu^\top)\\
&=\Sigma+\mu\mu^\top.
\end{aligned}
$$
Adam 使用批量平均梯度的逐坐标平方，即第 3 步外积的对角线；其期望坐标值为 $\mu_i^2+\Sigma_{ii}/B$。它不是第 4 步逐样本平方平均，也不能直接据此叫作经验 Fisher 对角线。
训练沿不同参数点做EMA，还会混合不同时刻统计量；以上等式比较的是固定参数处的抽样。

## 考场自查

补充换数：一维 $\mu=2,\Sigma=1,B=4$，平均梯度平方期望为4.25，逐样本平方平均期望为5。若 $B=1$，两种结果必须相等。
