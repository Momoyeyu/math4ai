---
title: '施密特正交化：从三个向量求标准正交基'
chapter: '1'
order: 10
difficulty: 2
source: S1 · PDF 第 27–29 页
summary: '保留第一根向量。第二根减去一个投影，第三根减去两个，最后统一除以长度。'
shortTitle: 施密特正交化与标准正交基
basics: [linear-algebra]
---

## 题目

按给定顺序，把下面三个列向量标准正交化。

$$
\begin{aligned}
x_1&=(1,0,1)^\top,\\
x_2&=(1,1,0)^\top,\\
x_3&=(0,1,1)^\top.
\end{aligned}
$$

## 解题过程

“正交”要求两两内积为零，“标准”再要求长度都等于 1。按课件先求正交的 $u_i$，最后求单位向量 $e_i$。

### 1. 固定第一根，去掉第二根与它重叠的部分

令 $u_1=x_1$，设 $u_2=x_2-\alpha_{21}u_1$。要使 $u_2$ 垂直于 $u_1$，令 $u_1^\top u_2=0$：

$$
\begin{aligned}
0&=u_1^\top x_2-\alpha_{21}u_1^\top u_1,\\
\alpha_{21}&=\frac{1\cdot1+0\cdot1+1\cdot0}{1^2+0^2+1^2}=\frac12,\\
u_2&=(1,1,0)^\top-\tfrac12(1,0,1)^\top
=\tfrac12(1,2,-1)^\top.
\end{aligned}
$$

### 2. 第三根要同时去掉两个投影

$u_1,u_2$ 已经正交，两个投影可以分别计算。注意 $u_2$ 前的 $1/2$ 在分母里要平方。

$$
\begin{aligned}
\alpha_{31}&=\frac{x_3^\top u_1}{u_1^\top u_1}=\frac{0+0+1}{2}=\tfrac12,\\
\alpha_{32}&=\frac{x_3^\top u_2}{u_2^\top u_2}
=\frac{(0+2-1)/2}{(1+4+1)/4}=\tfrac13,\\
u_3&=x_3-\alpha_{31}u_1-\alpha_{32}u_2\\
&=(0,1,1)^\top-\tfrac12(1,0,1)^\top-\tfrac16(1,2,-1)^\top\\
&=\tfrac23(-1,1,1)^\top.
\end{aligned}
$$

### 3. 每根向量除以自己的长度

$\|u_1\|=\sqrt2,\ \|u_2\|=\sqrt6/2,\ \|u_3\|=2\sqrt3/3$。故 $e_i=u_i/\|u_i\|$ 给出

$$
\begin{aligned}
e_1&=(1,0,1)^\top/\sqrt2,\\
e_2&=(1,2,-1)^\top/\sqrt6,\\
e_3&=(-1,1,1)^\top/\sqrt3.
\end{aligned}
$$

## 考场自查

先忽略分母，算三个分子间的内积。应分别得到 $1-1=0$、$-1+1=0$、$-1+2-1=0$。再检查各分母的平方正好等于分子各分量的平方和。
