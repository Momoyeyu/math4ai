---
title: "等式约束下的二次函数极小值"
chapter: '2'
order: 100
difficulty: 2
source: 'S2 · PDF 第 108–109 页'
summary: "把等式约束加入拉格朗日函数，联立三个驻点方程。"
basics: [derivatives, linear-algebra]
---

## 题目

在 $x+y=1$ 的约束下，用拉格朗日乘数法求 $f(x,y)=x^2+2y^2$ 的最小值和取到它的点。

## 解题过程

### 1. 先确认哪种点能成为答案

如果没有约束，最小值在 $(0,0)$，但它不满足 $x+y=1$。现在只能在这条直线上找。

$$
\nabla f=(2x,4y)^\top,\qquad
\nabla^2 f=\begin{bmatrix}2&0\\0&4\end{bmatrix}\succ0.
$$

两个特征值都为正，故目标严格凸。约束是线性等式，可行域是凸集。满足下面方程的可行点就是唯一最优解。

### 2. 把约束移到左边，乘上一个未知数

把 $x+y=1$ 写成 $x+y-1=0$。引入乘子 $\lambda$，构造拉格朗日函数：

$$
\mathcal L=x^2+2y^2+\lambda(x+y-1).
$$

分别对 $x,y,\lambda$ 求偏导并令它们为零。最后一式就是原约束。

$$
\begin{cases}
2x+\lambda=0,\\
4y+\lambda=0,\\
x+y-1=0.
\end{cases}
$$

### 3. 先解乘子，再回代

前两式给 $x=-\lambda/2,\ y=-\lambda/4$。代入最后一式：

$$
-\frac{\lambda}{2}-\frac{\lambda}{4}=1
\Rightarrow -\frac{3\lambda}{4}=1
\Rightarrow \lambda=-\frac43.
$$

所以 $x=2/3,\ y=1/3$。把点代回原目标，得到

$$
f_{\min}=(2/3)^2+2(1/3)^2=\boxed{2/3}.
$$

## 考场自查

先检查约束 $2/3+1/3=1$。再看两个偏导是否相等，$2x=4y=4/3$。若误写成 $(1/3,2/3)$，它也满足约束，但目标值是 $1/9+8/9=1$，且两偏导不相等。
