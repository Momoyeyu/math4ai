---
title: "梯度缩放、参数换单位与正交变换"
chapter: "3.3"
order: 323
source: "S3.3 · PDF 第 48–50、27、52 页"
summary: 区分历史梯度按比例放大与参数换单位，两种操作会给出不同结论。
basics: ["derivatives", "gradient-descent"]
---

## 题目

证明固定正尺度缩放历史梯度时 Adam 理想比值不变；对 $x=\operatorname{diag}(10,1)y,g_x=(1,2)$ 求首步；解释全矩阵逆平方根在正交变换下的性质。

## 解题过程


假设一段给定梯度历史整体按坐标乘正数 $c_i$，零初始化、$\epsilon=0$ 且分母非零时，

$$
\widehat m'_{t,i}=c_i\widehat m_{t,i},\quad
\widehat v'_{t,i}=c_i^2\widehat v_{t,i},\quad
\frac{\widehat m'_{t,i}}{\sqrt{\widehat v'_{t,i}}}=\frac{\widehat m_{t,i}}{\sqrt{\widehat v_{t,i}}}.
$$

这叫对给定梯度历史的正尺度归一化。若 $\epsilon>0$，还要把该坐标的稳定项改成 $c_i\epsilon$ 才精确相等。

参数重参数化则是 $\boldsymbol x=\boldsymbol C\boldsymbol y$，$\boldsymbol C=\operatorname{diag}(c_i)\succ0$。链式法则给出 $\boldsymbol g_y=\boldsymbol C\boldsymbol g_x$，但位移映回还要再乘一次 $\boldsymbol C$：$\Delta\boldsymbol x=\boldsymbol C\Delta\boldsymbol y$。

例如首步 $\boldsymbol g_x=(1,2)$、$\boldsymbol C=\operatorname{diag}(10,1)$、$\epsilon=0$。直接在 $\boldsymbol x$ 中更新为 $-\eta(1,1)$；在 $\boldsymbol y$ 中更新再映回为 $-\eta(10,1)$。轨迹不同。首步要匹配，需取 $\eta_{y,i}=\eta_x/c_i$；若稳定项非零，还需相应缩放。

全矩阵 AdaGrad 对正交坐标变换更自然：若 $\boldsymbol x=\boldsymbol R\boldsymbol y$、$\boldsymbol R^\top\boldsymbol R=\boldsymbol I$ 且历史对应，则

$$
\boldsymbol V_y=\boldsymbol R^\top\boldsymbol V_x\boldsymbol R,\quad
\boldsymbol V_y^{-1/2}=\boldsymbol R^\top\boldsymbol V_x^{-1/2}\boldsymbol R.
$$

更新映回相同。只取对角线会破坏这一关系；一般可逆线性变换也不能直接照搬正交变换的矩阵平方根公式。

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
