---
title: "双权重网络：识别并逃离鞍点"
chapter: '2'
order: 30
source: 'S2 · PDF 第 32–34 页'
summary: "找出所有驻点，再用负曲率方向构造下降。"
basics: [derivatives, taylor, linear-algebra]
---

## 题目

模型 $\hat y=w_1w_2x$，样本 $x=y=1$，损失 $L=(1-w_1w_2)^2$。求驻点，判断原点性质，并给出逃离方向。

## 解题过程

课件损失没有 $1/2$，直接求导：

$$
\nabla L=\begin{bmatrix}-2w_2(1-w_1w_2)\\-2w_1(1-w_1w_2)\end{bmatrix}.
$$

若 $w_1w_2=1$，梯度为零且 $L=0$，是全局极小点。否则两式同时为零迫使 $w_1=w_2=0$。

$$
H=\begin{bmatrix}2w_2^2&4w_1w_2-2\\4w_1w_2-2&2w_1^2\end{bmatrix},\qquad H(0)=\begin{bmatrix}0&-2\\-2&0\end{bmatrix}.
$$

特征值为 $2,-2$，因此原点是鞍点。负特征值 $-2$ 对应方向 $(1,1)^\top$。取 $(w_1,w_2)=(t,t)$：

$$
L(t,t)=(1-t^2)^2=1-2t^2+t^4<1\quad(0<|t|<\sqrt2).
$$

因此小步离开原点会下降；反方向截线 $(t,-t)$ 给出 $(1+t^2)^2>1$，再次验证鞍点。

## 考场自查

课件没有半系数，Hessian 特征值是 ±2。负曲率保证小步下降，不保证任意大步下降。
