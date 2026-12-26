---
title: "梯度缩放、参数换单位与正交变换"
chapter: "3.3"
order: 323
difficulty: 4
source: "S3.3 · PDF 第 48–50、27、52 页"
summary: 先检查矩统计量如何缩放，最后别忘了把位移乘回坐标变换。
shortTitle: 缩放、换单位与正交变换
basics: ["derivatives", "gradient-descent"]
---

## 题目

1. 给定整段梯度历史 $g'_{s,i}=c_i g_{s,i}$，$c_i>0$，证明零初始化 Adam 的理想比值不变；非零稳定项如何变换？
2. 令 $x=Cy,C=\operatorname{diag}(10,1)$、首步 $g_x=(1,2)$，比较直接更新与在 $y$ 中更新后映回。怎样改学习率使首步一致？包括一维 $x=10y$。
3. 对正交变换 $x=Ry,R^\top R=I$，证明全矩阵 AdaGrad 的逆平方根随变换协同变化，并验证映回的更新相同。

Adam 分母采用课件的 $\sqrt{\hat v_{t,i}}+\epsilon_i$，稳定项放在根号外。

## 解题过程

### 1. 展开两份 EMA 看缩放倍数

零初始化时 $m_{t,i}=(1-\beta_1)\sum_{s=1}^t\beta_1^{t-s}g_{s,i}$，$v_{t,i}=(1-\beta_2)\sum_{s=1}^t\beta_2^{t-s}g_{s,i}^2$。
每个坐标的 $c_i$ 对所有时间固定，所以 $m'_{t,i}=c_i m_{t,i}$、$v'_{t,i}=c_i^2v_{t,i}$。偏差修正仅除以相同的 $1-\beta_1^t$、$1-\beta_2^t$，故修正矩也满足同样关系。
当 $\epsilon=0,\hat v_{t,i}>0$，
$$
\frac{\hat m'_{t,i}}{\sqrt{\hat v'_{t,i}}}=\frac{c_i\hat m_{t,i}}{c_i\sqrt{\hat v_{t,i}}}=\frac{\hat m_{t,i}}{\sqrt{\hat v_{t,i}}}.
$$

### 2. 写清稳定项位置再变换

根号外情形要求 $\epsilon'_i=c_i\epsilon_i$，因为
$$
\frac{c_i\hat m_i}{c_i\sqrt{\hat v_i}+c_i\epsilon_i}=\frac{\hat m_i}{\sqrt{\hat v_i}+\epsilon_i}.
$$

若稳定项放在根号内，分母是 $\sqrt{\hat v_i+\epsilon_i}$，则要取 $\epsilon'_i=c_i^2\epsilon_i$。这是不同实现，不能混用变换规则。

### 3. 换参数后还有一次位移映回

链式法则给 $g_y=C^\top g_x=Cg_x$。首步 $g_y=(10,2)$。零初始化、$\epsilon=0$ 时 Adam 修正矩满足 $\hat m_1=g_1,\hat v_1=g_1^2$，于是同一标量学习率 $\eta$ 下
$$
\begin{aligned}
\Delta x_{\rm direct}&=-\eta(1,1),\\
\Delta y&=-\eta(1,1),\\
C\Delta y&=-\eta(10,1).
\end{aligned}
$$

虽然梯度比值相同，映回时第一位移再乘10，轨迹不同。

若允许逐坐标学习率，取 $\eta_{y,i}=\eta_x/c_i$，再映回便抵消 $c_i$。一维 $x=10y$ 即 $\eta_y=\eta_x/10$。非零根号外稳定项还需 $\epsilon_{y,i}=c_i\epsilon_{x,i}$。这些关系以对应参数点上的梯度历史为前提，不能假定两条不同轨迹自动具有对应历史。

### 4. 全矩阵累计量先做相似变换

令 $V_x=\delta^2I+\sum_sg_{x,s}g_{x,s}^\top$，$\delta>0$。因 $g_y=R^\top g_x$ 且 $R^\top R=I$，
$$
V_y=\delta^2I+\sum_sR^\top g_{x,s}g_{x,s}^\top R=R^\top V_xR.
$$

把 $V_x$ 正交对角化为 $Q\Lambda Q^\top$，其中 $\Lambda$ 对角元全正。则 $R^\top Q$ 仍正交，所以
$$
V_y^{-1/2}=(R^\top Q)\Lambda^{-1/2}(R^\top Q)^\top=R^\top V_x^{-1/2}R.
$$

### 5. 把全矩阵更新乘回原空间

$$
\begin{aligned}
R\Delta y&=-\eta R V_y^{-1/2}g_y\\
&=-\eta RR^\top V_x^{-1/2}RR^\top g_x\\
&=-\eta V_x^{-1/2}g_x.
\end{aligned}
$$

这等于直接在 $x$ 中更新。逐坐标取对角线一般不保留此关系；正交矩阵的 $R^{-1}=R^\top$ 是证明关键，不能直接推广到任意可逆变换。

## 考场自查

补充换数：一维 $c=3,\hat m=2,\hat v=4,\epsilon=0.1$，原比值为 $2/2.1$，新比值应为 $6/(6+0.3)$，二者相等。若忘记缩放稳定项得到 $6/6.1$，就不相等。
