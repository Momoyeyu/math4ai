---
title: '指数移动平均：半衰期与梯度突变'
chapter: "3.3"
order: 318
difficulty: 3
source: "S3.3 · PDF 第 12、39 页"
summary: '把旧权重写成公比为 ρ 的等比数列。新值固定后，改写成与新值的差。'
shortTitle: 移动平均的半衰期
basics: ["derivatives", "gradient-descent"]
---

## 题目

设 $0<\rho<1$。历史足够长时，滞后 $k$ 步的权重为 $w_k=(1-\rho)\rho^k$，$k=0,1,\ldots$。求平均滞后和权重半衰期。再设 $v_0=1$，之后每一步梯度平方都变为 9，求 $v_k$。

## 解题过程

### 1. 平均滞后是每个滞后步数的加权和

权重和是 $(1-\rho)/(1-\rho)=1$。设 $S=\rho+2\rho^2+3\rho^3+\cdots$，用错位相减求和：

$$
\begin{aligned}
(1-\rho)S&=\rho+\rho^2+\cdots=\frac{\rho}{1-\rho},\\
E[k]&=\sum_{k\ge0}k(1-\rho)\rho^k\\
&=(1-\rho)S=\frac{\rho}{1-\rho}.
\end{aligned}
$$

### 2. 半衰期是权重降到一半所需的时间

$$
\frac{w_k}{w_0}=\rho^k=\tfrac12
\quad\Rightarrow\quad k_{1/2}=\frac{\ln(1/2)}{\ln\rho}.
$$

取 $\rho=0.9$，平均滞后 9 步，半衰期约 6.58 步。取 $\rho=0.99$，分别为 99 步和 68.97 步。常说的窗口尺度 $1/(1-\rho)$ 只是估计，旧权重会逐渐衰减。

### 3. 新的平方梯度固定为 9

$$
\begin{aligned}
v_k&=\rho v_{k-1}+(1-\rho)9,\\
v_k-9&=\rho(v_{k-1}-9)=\rho^k(v_0-9),\\
v_k&=9-8\rho^k.
\end{aligned}
$$

$\rho$ 越大，旧信息保留得越多，跟上变化也越慢。

## 考场自查

取 $\rho=0.9$，首步用递推算得 $0.9(1)+0.1(9)=1.8$。代入通式也有 $9-8(0.9)=1.8$，长期则趋于 9。
