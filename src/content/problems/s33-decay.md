---
title: "预条件下 L2 与权重衰减"
chapter: "3.3"
order: 320
source: "S3.3 · PDF 第 19–21 页"
summary: 把同一初值分别代入耦合惩罚和独立衰减，比较收缩率。
basics: ["derivatives", "gradient-descent"]
---

## 题目

$g=0,P=\operatorname{diag}(1,0.1),x_1=(1,1),\eta\lambda=0.1$，比较两种一步与多步收缩。

## 解题过程


在目标中加入 $\lambda\|\boldsymbol x\|_2^2/2$，梯度变为 $\boldsymbol g_t+\lambda\boldsymbol x_t$。不带动量的 SGD 给出

$$
\boldsymbol x_{t+1}=\boldsymbol x_t-\eta_t(\boldsymbol g_t+\lambda\boldsymbol x_t)
=(1-\eta_t\lambda)\boldsymbol x_t-\eta_t\boldsymbol g_t.
$$

这正是每步先将参数乘以一个收缩系数，再做数据梯度更新。


先固定 $\boldsymbol P_t$，两种操作分别是

$$
\begin{aligned}
\text{L2 梯度进入预条件：}\quad
\boldsymbol x_{t+1}&=(\boldsymbol I-\eta_t\lambda\boldsymbol P_t)\boldsymbol x_t-\eta_t\boldsymbol P_t\boldsymbol g_t;\\
\text{解耦权重衰减：}\quad
\boldsymbol x_{t+1}&=(1-\eta_t\lambda)\boldsymbol x_t-\eta_t\boldsymbol P_t\boldsymbol g_t.
\end{aligned}
$$

当预条件矩阵不是单位阵的倍数时，一般无法用同一个标量正则系数让两者一致。对 Adam，若把 L2 梯度混入 $\boldsymbol g_t$，它还会改变一阶矩和二阶矩。

例如 $\boldsymbol P=\operatorname{diag}(1,0.1)$、数据梯度为零、$\eta\lambda=0.1$，L2 更新让两坐标分别乘 $0.9$ 和 $0.99$；解耦衰减则都乘 $0.9$。

固定此预条件且始终无数据梯度时，经过 $k$ 次更新，L2 为 $(0.9^k,0.99^k)$，解耦衰减为 $(0.9^k,0.9^k)$。

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
