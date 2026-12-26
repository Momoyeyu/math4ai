---
title: 'L2 正则与 AdamW：为什么一个乘 0.99，一个乘 0.9？'
chapter: "3.3"
order: 320
difficulty: 2
source: "S3.3 · PDF 第 19–21 页"
summary: '先把数据梯度设成零，只考察两种写法各把第二个参数乘了多少。'
shortTitle: L2 正则与 AdamW
basics: ["derivatives", "gradient-descent"]
---

## 题目

固定预条件矩阵 $P=\operatorname{diag}(1,0.1)$，初始参数 $x_1=(1,1)^\top$，每步数据梯度 $g_t=0$，$\eta\lambda=0.1$。求 L2 正则、解耦权重衰减各自更新一次和 $k$ 次后的参数，说明它们为何不同。

## 解题过程

### 1. 先看常规梯度下降

给损失加 $\lambda\|x\|^2/2$，梯度就多出 $\lambda x$。无动量且不用预条件时，

$$
x^+=x-\eta(g+\lambda x)=(1-\eta\lambda)x-\eta g.
$$

因此这时给梯度加一项，与把参数统一乘 $1-\eta\lambda$ 等价。

### 2. 比较乘 P 的位置

L2 正则让惩罚梯度也经过 $P$，解耦衰减只让数据梯度经过 $P$。

$$
\begin{aligned}
x^+_{\rm L2}&=x-\eta P(g+\lambda x)
=(I-\eta\lambda P)x-\eta Pg,\\
x^+_{\rm dec}&=(1-\eta\lambda)x-\eta Pg.
\end{aligned}
$$

代入 $g=0$，L2 的收缩矩阵为 $\operatorname{diag}(1-0.1,\ 1-0.1\times0.1)$，即 $\operatorname{diag}(0.9,0.99)$。解耦衰减的两个系数都是 $0.9$。

| 更新次数 | L2 正则 | 解耦衰减 |
| --- | --- | --- |
| 一次 | $(0.9,0.99)$ | $(0.9,0.9)$ |
| $k$ 次 | $(0.9^k,0.99^k)$ | $(0.9^k,0.9^k)$ |

### 3. 联系 AdamW

在本例中，$P$ 的第二个对角元小，所以 L2 项对第二个参数的收缩也较弱。完整的 Adam 中，若把惩罚加入梯度，它还会进入两份历史平均。AdamW 只用数据梯度更新矩，再对参数统一衰减。本题固定 $P$ 是为了单独看清这一步。

## 考场自查

做两次更新。第二个参数分别是 $0.99^2=0.9801$ 与 $0.9^2=0.81$。把 $P$ 改成单位阵后，两者应完全一样。
