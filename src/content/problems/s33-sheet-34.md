---
title: '习题 3.4：由强凸性证明误差按比例缩小'
chapter: "3.3"
order: 314
difficulty: 5
source: "S3.3 · PDF 第 56 页"
summary: '先完成平方求下界的最小值，再把梯度界代进下降引理。'
shortTitle: 3.4　强凸性与线性收敛
basics: ["derivatives", "gradient-descent"]
---

## 题目

可微函数 $f:\mathbb R^d\to\mathbb R$ 对任意 $x,y\in\mathbb R^d$ 满足强凸不等式
$$
\begin{aligned}
f(y)&\ge f(x)+\nabla f(x)^\top(y-x)\\
&\quad+\frac\mu2\|y-x\|_2^2,\quad\mu>0.
\end{aligned}
$$

固定 $x$，将右侧记为 $g(y)$，并设 $x_\star$ 为全局极小点。

1. 证明 $f$ 凸。
2. 求 $\min_y g(y)$ 并证明 $\frac12\|\nabla f(x)\|^2\ge\mu[f(x)-f(x_\star)]$。
3. 若梯度为 $L$-Lipschitz，证明对任意初值，用步长 $1/L$ 有

$$
f(x_t)-f(x_\star)\le (1-\mu/L)^t[f(x_0)-f(x_\star)].
$$

## 解题过程

### 1. 用切平面不等式证明凸性

去掉非负二次项得 $f(y)\ge f(x)+\nabla f(x)^\top(y-x)$。
取任意两点 $a,b$、$0\le\theta\le1$，令 $z=(1-\theta)a+\theta b$。在 $z$ 处分别写出
$$
\begin{gathered}
f(a)\ge f(z)+\nabla f(z)^\top(a-z),\\[3pt]
f(b)\ge f(z)+\nabla f(z)^\top(b-z).
\end{gathered}
$$

第一式乘 $1-\theta$，第二式乘 $\theta$，相加后梯度项为零。因此 $f(z)\le(1-\theta)f(a)+\theta f(b)$，这就是凸性的定义。

### 2. 对 g 配方并比较最优点

记 $b_x=\nabla f(x)$。完成平方：
$$
g(y)=f(x)-\frac{\|b_x\|^2}{2\mu}+\frac\mu2\left\|y-x+\frac{b_x}{\mu}\right\|^2.
$$

最后一项在 $y=x-b_x/\mu$ 时为零，所以最小值为 $f(x)-\|b_x\|^2/(2\mu)$。
由强凸下界和最小值定义，
$$
f(x_\star)\ge g(x_\star)\ge\min_y g(y)=f(x)-\frac{\|\nabla f(x)\|^2}{2\mu}.
$$

移项并乘 $\mu$ 得题目要求的梯度界。注意 $g$ 的极小点不必是 $f$ 的极小点。

### 3. 从光滑性得到一步下降

沿线积分梯度并使用 Lipschitz 界，得到下降引理
$$
f(x+p)\le f(x)+\nabla f(x)^\top p+\frac L2\|p\|^2.
$$

具体地，减去前两项后的余量为 $\int_0^1[\nabla f(x+sp)-\nabla f(x)]^\top p\,ds\le\int_0^1Ls\|p\|^2ds$。
代入 $p=-\nabla f(x)/L$：
$$
\begin{aligned}
f(x_{t+1})&\le f(x_t)-\frac1L\|\nabla f(x_t)\|^2\\
&\quad+\frac1{2L}\|\nabla f(x_t)\|^2\\
&=f(x_t)-\frac1{2L}\|\nabla f(x_t)\|^2.
\end{aligned}
$$

### 4. 用第 2 问消去梯度再递推

记 $e_t=f(x_t)-f(x_\star)\ge0$，代入梯度界得
$$
e_{t+1}\le e_t-\frac\mu L e_t=(1-\mu/L)e_t.
$$

强凸下界与光滑上界比较给出 $\mu\le L$，故因子非负。反复代入得到
$$
e_t\le(1-\mu/L)^t e_0.
$$
“线性收敛”是每步误差至多乘固定比例。

## 考场自查

对 $f(x)=ax^2/2,a>0$，可取 $\mu=L=a$，步长 $1/a$ 一步到0，界的收缩因子也为0，互相吻合。
