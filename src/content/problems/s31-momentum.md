---
title: "Heavy-ball 递推与首步损失上升"
chapter: "3.1–3.2"
order: 305
source: "S3.1–3.2 · PDF 第 13 页"
summary: 先算带历史的累积梯度，再消去动量变量得到两步递推。
basics: ["derivatives", "gradient-descent"]
---

## 题目

$f=\frac12(x_1^2+16x_2^2),x_0=(3,1.5),m_0=0,\eta=0.16,\beta=0.36$。消去动量得到二阶递推，并计算首步。

## 解题过程

本题 $g_t=\nabla f(x_t)$，每步先更新动量，再更新参数。


课件采用以下约定：

$$
\boldsymbol m_{t+1}=\beta\boldsymbol m_t+\boldsymbol g_t,\qquad
\boldsymbol x_{t+1}=\boldsymbol x_t-\eta\boldsymbol m_{t+1},\qquad \boldsymbol m_0=0.
$$

$0\le\beta<1$ 控制历史记忆。展开可见 $\boldsymbol m_{t+1}=\sum_{s=0}^t\beta^{t-s}\boldsymbol g_s$，旧梯度的影响逐渐衰减。

> **❓ 与 $\boldsymbol m_{t+1}=\beta\boldsymbol m_t+(1-\beta)\boldsymbol g_t$ 有什么关系？**
>
> 后者是归一化的指数平均。固定 $\beta$、零初始化时，两者相差因子 $1-\beta$；要保持参数轨迹相同，学习率也要相应换算。3.3 的 Adam 使用指数平均约定。

对无噪声二次目标的一条特征方向，利用 $u_t-u_{t-1}=-\eta m_t$ 消去动量：

$$
\boxed{u_{t+1}=(1+\beta-\eta\lambda)u_t-\beta u_{t-1}},\qquad t\ge1.
$$

它同时依赖前两个位置，能借助惯性缓解缓慢方向的问题，但需要步长与动量系数配合。

二次函数 $f(x)=\frac12(x_1^2+16x_2^2)$中取 $\eta=0.16,\beta=0.36$，第一步因 $\boldsymbol m_0=0$ 得到 $(2.52,-2.34)^\top$，损失由 $22.5$ 上升到 $46.98$。**动量可能加快整体收敛，同时允许中间步骤上升。**

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
