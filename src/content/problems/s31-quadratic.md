---
title: "二次函数：逐坐标迭代与稳定步长"
chapter: "3.1–3.2"
order: 301
source: "S3.1–3.2 · PDF 第 4、7、9、19 页；S3.3 · PDF 第 2 页"
summary: 对两个坐标分别写误差递推，解释为什么同一个步长会造成折返。
basics: ["derivatives", "gradient-descent"]
---

## 题目

$f(x)=\frac12(x_1^2+16x_2^2)$，$x_0=(3,1.5)^\top$。求 $\eta=0.1$ 的迭代；判断 $\eta=0.13$ 哪个坐标发散；解释两坐标达到原振幅十分之一所需步数。

## 解题过程


取

$$
f(\boldsymbol x)=\frac12(x_1^2+16x_2^2),\qquad
\boldsymbol H=\begin{bmatrix}1&0\\0&16\end{bmatrix},\qquad
\nabla f(\boldsymbol x)=\begin{bmatrix}x_1\\16x_2\end{bmatrix}.
$$

最优点是原点。初值 $\boldsymbol x_0=(3,1.5)^\top$ 给出 $\boldsymbol g_0=(3,24)^\top$。若 $\eta=0.1$，第一次位移为 $(-0.3,-2.4)^\top$，新点是 $(2.7,-0.9)^\top$。它越过了 $x_2=0$，但 $x_1$ 只减少了十分之一。


沿 $x_2$ 方向的曲率大，梯度分量也大，所以先出现振荡；沿 $x_1$ 方向的曲率小，却受同一个学习率限制，因而走得慢。


先看一维 $\phi(u)=\frac12\lambda u^2$，$\lambda>0$。梯度下降为

$$
u_{t+1}=(1-\eta\lambda)u_t,\qquad u_t=(1-\eta\lambda)^t u_0.
$$

要让任意初值都收敛到零，需要

$$
|1-\eta\lambda|<1\quad\Longleftrightarrow\quad0<\eta<\frac2\lambda.
$$

| $\eta\lambda$ | 因子 $1-\eta\lambda$ | 迭代现象 |
|---|---|---|
| $(0,1)$ | $(0,1)$ | 同侧收缩 |
| $1$ | $0$ | 一步到零 |
| $(1,2)$ | $(-1,0)$ | 变号、振幅收缩 |
| $2$ | $-1$ | 等幅振荡 |
| $>2$ | $<-1$ | 振荡发散 |

二维二次函数 $f(x)=\frac12(x_1^2+16x_2^2)$必须同时照顾 $\lambda=1$ 和 $16$，因此稳定区间是 $0<\eta<1/8$。取 $\eta=0.13$ 时，第二个坐标每步乘 $-1.08$，只要其初值非零便发散。一般项为 $x_t=(3(0.9)^t,1.5(-0.6)^t)^\top$。解 $0.6^t\le0.1$ 得 $t\ge\log(0.1)/\log(0.6)$，最小整数为 5；同理解 $0.9^t\le0.1$ 得 22。

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
