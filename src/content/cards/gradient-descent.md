---
title: 梯度下降
aliases: [GD, 固定步长, 学习率]
---

每步用当前位置的梯度更新：
$$
x_{t+1}=x_t-\eta\nabla f(x_t).
$$
一维二次函数 $f(x)=\lambda x^2/2$ 的每步因子是 $1-\eta\lambda$。要收敛，因子的绝对值必须小于 $1$，所以 $0<\eta<2/\lambda$。因子为负表示会跨过最优点并折返。
