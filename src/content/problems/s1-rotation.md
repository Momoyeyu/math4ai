---
title: '旋转与缩放：证明旋转保持长度和夹角'
chapter: '1'
order: 12
difficulty: 2
source: 'S1 · PDF 第 43–44 页（举例与自行证明）'
summary: '用两角和公式把旋转后的坐标拆开。要证明正交，只需算转置乘原矩阵。'
shortTitle: 旋转如何保持长度和夹角
basics: [linear-algebra]
---

## 题目

平面上有向量 $x=(r\cos\theta,r\sin\theta)^\top$。

1. 写出绕原点逆时针旋转 $\alpha$ 的矩阵 $R$。
2. 用正交矩阵的性质证明旋转保持长度与夹角。
3. 若改为横坐标乘 2、纵坐标乘 3，写出缩放矩阵，判断是否仍正交。

## 解题过程

### 1. 角度相加，再收集原来的坐标

把一根箭头绕尾端转动。它的长度 $r$ 没变，角度从 $\theta$ 变成 $\theta+\alpha$。记原来的横、纵坐标为 $x_1,x_2$，用两角和公式展开。

$$
\begin{aligned}
x'_1&=r\cos(\theta+\alpha)\\
&=r\cos\theta\cos\alpha-r\sin\theta\sin\alpha\\
&=x_1\cos\alpha-x_2\sin\alpha,\\
x'_2&=r\sin(\theta+\alpha)\\
&=r\sin\theta\cos\alpha+r\cos\theta\sin\alpha\\
&=x_1\sin\alpha+x_2\cos\alpha.
\end{aligned}
$$

每一行按 $x_1,x_2$ 的顺序抄系数。

$$
x'=Rx,\qquad R=\begin{bmatrix}
\cos\alpha&-\sin\alpha\\
\sin\alpha&\cos\alpha
\end{bmatrix}.
$$

### 2. 证明两列互相垂直且长度为 1

记 $c=\cos\alpha,\ s=\sin\alpha$。两列分别是 $(c,s)^\top$ 和 $(-s,c)^\top$。

$$
\begin{aligned}
R^\top R
&=\begin{bmatrix}c&s\\-s&c\end{bmatrix}
\begin{bmatrix}c&-s\\s&c\end{bmatrix}\\
&=\begin{bmatrix}c^2+s^2&-cs+sc\\-sc+cs&s^2+c^2\end{bmatrix}\\
&=\begin{bmatrix}1&0\\0&1\end{bmatrix}=I.
\end{aligned}
$$

任取两个向量 $x,y$，有

$$
\begin{aligned}
\|Rx\|^2&=x^\top R^\top Rx=x^\top x=\|x\|^2,\\
(Rx)^\top Ry&=x^\top R^\top Ry=x^\top y.
\end{aligned}
$$

所以长度不变。若两向量都非零，夹角余弦 $x^\top y/(\|x\|\|y\|)$ 的分子、分母都不变，夹角也不变。

### 3. 换成缩放试一试

$$
S=\begin{bmatrix}2&0\\0&3\end{bmatrix},
\qquad S^\top S=\begin{bmatrix}4&0\\0&9\end{bmatrix}\ne I.
$$

例如 $(1,0)^\top$ 被拉长成 $(2,0)^\top$，所以这个缩放矩阵不正交。

## 考场自查

令 $\alpha=90^\circ$，应有 $R(1,0)^\top=(0,1)^\top$。若箭头转向下方，检查正弦项的负号写在了哪一列。
