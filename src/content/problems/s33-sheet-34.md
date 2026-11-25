---
title: "习题 3.4：强凸与线性收敛"
chapter: "3.3"
order: 314
source: "S3.3 · PDF 第 56 页"
summary: 用强凸性把梯度大小变成误差下界，再写出线性收敛因子。
basics: ["derivatives", "gradient-descent"]
---

## 题目

已知 $f(y)\ge f(x)+\nabla f(x)^\top(y-x)+\mu\|y-x\|^2/2$，$\mu>0$。证明凸性；求右边关于 $y$ 的最小值并证明 $\|\nabla f(x)\|^2/2\ge\mu(f(x)-f_\star)$；若梯度为 $L$-Lipschitz，证明步长 $1/L$ 时函数误差以 $1-\mu/L$ 收缩。

## 解题过程

去掉非负二次项，得到凸函数的一阶判别式。也可令 $z=(1-\theta)x+\theta y$，在 $z$ 处分别对 $x,y$ 用一阶下界，加权相加，梯度项抵消，得到 $f(z)\le(1-\theta)f(x)+\theta f(y)$。

记 $b=\nabla f(x)$，配方得题目中的辅助函数

$$
g(y)=f(x)-\frac{\|b\|^2}{2\mu}+\frac\mu2\left\|y-x+\frac b\mu\right\|^2.
$$

故最小值为 $f(x)-\|b\|^2/(2\mu)$，在 $y=x-b/\mu$ 取到。由 $f(x_\star)\ge g(x_\star)\ge\min_y g(y)$，移项便得所求梯度界。

下降引理取 $\eta=1/L$，给出

$$
f(x_{t+1})\le f(x_t)-\frac1{2L}\|\nabla f(x_t)\|^2
\le f(x_t)-\frac\mu L(f(x_t)-f_\star).
$$

两边减去 $f_\star$ 并递推，得到

$$
f(x_t)-f_\star\le(1-\mu/L)^t[f(x_0)-f_\star].
$$

这里“线性收敛”指误差按固定比例缩小。

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
