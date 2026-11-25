---
title: 只知道 A 对三个基向量的作用，如何对角化
chapter: '1'
order: 20
source: S1 · PDF 第 69–73 页
summary: 把基向量的像写成坐标列，先对这个已知矩阵求特征向量。
basics: [linear-algebra]
---

## 题目

$\alpha_1,\alpha_2,\alpha_3$ 线性无关，且
$$
A\alpha_1=3\alpha_1+4\alpha_3,\quad
A\alpha_2=2\alpha_1-\alpha_2+2\alpha_3,\quad
A\alpha_3=-2\alpha_1-3\alpha_3.
$$
求 $A$ 的特征值，判断能否相似对角化，并求变换矩阵。

## 解题过程

令 $C=[\alpha_1,\alpha_2,\alpha_3]$。题目依次告诉你 $A$ 作用在 $C$ 每一列后的坐标，所以
$$
AC=CB,\qquad B=\begin{bmatrix}3&2&-2\\0&-1&0\\4&2&-3\end{bmatrix}.
$$
$C$ 可逆，故 $B=C^{-1}AC$。如果 $Bv=\lambda v$，左乘 $C$ 就有 $A(Cv)=\lambda(Cv)$，所以可以先算 $B$。

沿 $B-\lambda I$ 第二行展开行列式，得到
$$
(-1-\lambda)[(3-\lambda)(-3-\lambda)+8]=-(\lambda-1)(\lambda+1)^2.
$$
三个根是 $-1,-1,1$。$\lambda=-1$ 时，$(B+I)v=0$ 只有一条独立方程 $4v_1+2v_2-2v_3=0$。取两组自由变量 $(v_1,v_2)=(1,0),(0,1)$，得到 $(1,0,2)^\top,(0,1,1)^\top$。$\lambda=1$ 时，第二行给 $v_2=0$，第一行给 $v_1=v_3$，可取 $(1,0,1)^\top$。

三个向量线性无关，所以可对角化。将它们乘回 $C$，得
$$
P=[\alpha_1+2\alpha_3,\ \alpha_2+\alpha_3,\ \alpha_1+\alpha_3],\qquad
P^{-1}AP=\operatorname{diag}(-1,-1,1).
$$

## 考场自查

重根出现两次，需要找出两个独立的特征向量。最后验证 $AP=P\Lambda$，不用真的求 $P^{-1}$。
