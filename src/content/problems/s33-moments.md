---
title: "二阶矩、方差与批量平方"
chapter: "3.3"
order: 321
source: "S3.3 · PDF 第 40–41 页"
summary: 展开随机梯度的平方，区分平均平方、方差和 Hessian。
basics: ["derivatives", "gradient-descent"]
---

## 题目

$g=\mu+\zeta,E\zeta=0,\operatorname{Var}\zeta=1$。求二阶矩和方差。再对均值 $\mu$、协方差 $\Sigma$ 的独立向量梯度比较批量均值外积与外积均值。

## 解题过程

标量题中 $E[g^2]=E[(\mu+\zeta)^2]=\mu^2+2\mu E\zeta+E\zeta^2=\mu^2+1$，而 $\operatorname{Var}(g)=1$。


若随机梯度 $g$ 的均值为 $\mu$，则

$$
\mathbb E[g^2]=\mu^2+\operatorname{Var}(g).
$$

RMSProp 平均的是 $g^2$，所以追踪的是**非中心二阶矩**，分母是均方根 RMS。要估计方差，还需扣除均值平方；它不是标准差。沿训练轨迹，参数不断变化，这个历史平均还混合了不同参数点的统计量。


在固定参数处，设独立样本梯度 $\boldsymbol g^{(b)}$ 的均值为 $\boldsymbol\mu$、协方差为 $\boldsymbol\Sigma$。小批量平均梯度 $\overline{\boldsymbol g}_B=B^{-1}\sum_b\boldsymbol g^{(b)}$ 满足

$$
\mathbb E[\overline{\boldsymbol g}_B\overline{\boldsymbol g}_B^\top]=\boldsymbol\mu\boldsymbol\mu^\top+\frac{\boldsymbol\Sigma}B,
$$

而

$$
\mathbb E\left[\frac1B\sum_b\boldsymbol g^{(b)}\boldsymbol g^{(b)\top}\right]=\boldsymbol\mu\boldsymbol\mu^\top+\boldsymbol\Sigma.
$$

Adam 使用小批量平均梯度的逐元素平方，其噪声项受 $B$ 影响。因而不能仅凭“梯度外积”就把 Adam 的二阶矩称为经验 Fisher 的对角线；两者的采样、平均方式和历史依赖不同。

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
