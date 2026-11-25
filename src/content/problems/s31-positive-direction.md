---
title: "正定矩阵是否保证全步下降"
chapter: "3.1–3.2"
order: 303
source: "S3.1–3.2 · PDF 第 18–19 页"
summary: 用一维二次函数说明下降方向正确，仍然需要检查步长。
basics: ["derivatives", "gradient-descent"]
---

## 题目

$P\succ0$ 是否必有 $f(x-Pg)<f(x)$？给出证明或反例。

## 解题过程


若 $\boldsymbol P\succ0$、$\boldsymbol g\ne0$，则

$$
\boldsymbol g^\top(-\boldsymbol P\boldsymbol g)=-\boldsymbol g^\top\boldsymbol P\boldsymbol g<0.
$$

这保证 $-\boldsymbol P\boldsymbol g$ 是下降方向。要使有限步长真的下降，仍要限制 $\eta$。

在 $L$-光滑条件下，由下降引理及 $\boldsymbol P^2\preceq\lambda_{\max}(\boldsymbol P)\boldsymbol P$：

$$
f(\boldsymbol x-\eta\boldsymbol P\boldsymbol g)\le f(\boldsymbol x)-\eta\left(1-\frac{L\eta\lambda_{\max}(\boldsymbol P)}2\right)\boldsymbol g^\top\boldsymbol P\boldsymbol g.
$$

因此 $0<\eta<2/[L\lambda_{\max}(\boldsymbol P)]$ 是一般光滑函数的充分下降条件。取 $f(x)=8x^2,P=1,x=1$，则 $g=16$，新点为 $-15$。原值为 8，新值为 $8\cdot225=1800$，故不能保证全步下降。

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
