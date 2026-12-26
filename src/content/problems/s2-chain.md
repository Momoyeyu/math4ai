---
title: "多元复合函数：逐条路径求偏导"
chapter: '2'
order: 10
difficulty: 3
source: 'S2 · PDF 第 10 页'
summary: "先求内外两层偏导，再把每条路径的乘积相加。"
shortTitle: 多元复合函数的偏导
basics: [derivatives]
---

## 题目

对于多元复合函数

$$
\begin{aligned}
h = x^2 + xy - 4z^2 + 3z, \\
x = \sin u + \ln v, \\
y = u^3 - v^2 + 4uv, \\
z = -u^2 + v^2 - 4uv,
\end{aligned}
$$

定义域要求 $v>0$。求 $\dfrac{\partial h}{\partial u}$ 与 $\dfrac{\partial h}{\partial v}$。

## 解题过程

### 1. 求外层对 x、y、z 的偏导

暂时把 $x,y,z$ 当作独立变量，分别求导。

$$
\begin{aligned}
\frac{\partial h}{\partial x} = 2x + y, \\
\frac{\partial h}{\partial y} = x, \\
\frac{\partial h}{\partial z} = -8z + 3.
\end{aligned}
$$

### 2. 求内层对 u、v 的偏导

再算中间变量对自变量的偏导数：

$$
\begin{aligned}
\frac{\partial x}{\partial u} = \cos u, \quad \frac{\partial x}{\partial v} = \frac{1}{v}; \\
\frac{\partial y}{\partial u} = 3u^2 + 4v, \quad \frac{\partial y}{\partial v} = -2v + 4u; \\
\frac{\partial z}{\partial u} = -2u - 4v, \quad \frac{\partial z}{\partial v} = 2v - 4u.
\end{aligned}
$$

### 3. 每条路径相乘，三条路径相加

从 $u$ 到 $h$ 有三条路径，分别经过 $x,y,z$。按链式法则，把每条路径上的偏导相乘，再将三项相加。

$$
\begin{aligned}
\frac{\partial h}{\partial u} &= \frac{\partial x}{\partial u}\frac{\partial h}{\partial x} + \frac{\partial y}{\partial u}\frac{\partial h}{\partial y} + \frac{\partial z}{\partial u}\frac{\partial h}{\partial z} \\
&= \cos u\,(2x + y) \\
&\quad+ \left(3u^2 + 4v\right)x \\
&\quad+ \left(-2u - 4v\right)\left(-8z + 3\right),
\end{aligned}
$$

$$
\begin{aligned}
\frac{\partial h}{\partial v} &= \frac{\partial x}{\partial v}\frac{\partial h}{\partial x} + \frac{\partial y}{\partial v}\frac{\partial h}{\partial y} + \frac{\partial z}{\partial v}\frac{\partial h}{\partial z} \\
&= \frac{1}{v}(2x + y) \\
&\quad+ \left(-2v + 4u\right)x \\
&\quad+ \left(2v - 4u\right)\left(-8z + 3\right).
\end{aligned}
$$

若要完全写成 $u, v$ 的函数，把 $x = \sin u + \ln v$、$y = u^3 - v^2 + 4uv$、$z = -u^2 + v^2 - 4uv$ 代回即可。保留中间量也方便逐项检查。

## 考场自查

补充自测：取 $(u,v)=(0,1)$，先得 $(x,y,z)=(0,-1,1)$，再得 $h_u=19,h_v=-11$。若少算经过 $z$ 的路径，两项结果都会错误。
