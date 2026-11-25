---
title: Hessian
aliases: [海森矩阵, 二阶偏导矩阵]
---

梯度按坐标列出一阶偏导，Hessian 再把各分量求一次偏导：
$$
H_{ij}=\frac{\partial^2 f}{\partial x_i\,\partial x_j}.
$$
比如 $f(x,y)=x^2+xy+2y^2$，先得 $g=(2x+y,\ x+4y)^\top$，再得
$$
H=\begin{bmatrix}2&1\\1&4\end{bmatrix}.
$$
在驻点，$H$ 正定判极小，负定判极大，有正有负判鞍点。只有半正定或半负定时，二阶判据可能不足。
