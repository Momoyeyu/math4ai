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

令 $C=[\alpha_1,\alpha_2,\alpha_3]$。把每个 $A\alpha_i$ 在这组基底下的系数写成一列：
$$
AC=CB,\qquad B=\begin{bmatrix}3&2&-2\\0&-1&0\\4&2&-3\end{bmatrix}.
$$
$C$ 可逆，$B=C^{-1}AC$。两边的特征向量可用 $C$ 互相转换，所以先算 $B$：
$$
Bv=\lambda v,\ v\ne0
\iff
A(Cv)=(AC)v=(CB)v=C(Bv)=\lambda(Cv),\ Cv\ne0.
$$

### 求特征值

特征向量必须非零，因此
$$
\begin{aligned}
Bv=\lambda v
&\iff Bv-\lambda Iv=0
\iff (B-\lambda I)v=0,\\
\exists\,v\ne0:\ (B-\lambda I)v=0
&\iff B-\lambda I\text{ 不可逆}
\iff \det(B-\lambda I)=0.
\end{aligned}
$$
只在对角线上减去 $\lambda$：
$$
B-\lambda I=\begin{bmatrix}
3-\lambda & 2 & -2\\
0 & -1-\lambda & 0\\
4 & 2 & -3-\lambda
\end{bmatrix}.
$$
沿第二行展开行列式，只剩中间一项，符号为 $(-1)^{2+2}=1$：
$$
\begin{aligned}
\det(B-\lambda I)
&=(-1-\lambda)(-1)^{2+2}
\begin{vmatrix}
3-\lambda & -2\\
4 & -3-\lambda
\end{vmatrix}\\
&=(-1-\lambda)\big[(3-\lambda)(-3-\lambda)-(-2)\cdot4\big]\\
&=(-1-\lambda)\big[(\lambda-3)(\lambda+3)+8\big]\\
&=-(\lambda+1)(\lambda^2-9+8)\\
&=-(\lambda+1)(\lambda^2-1)\\
&=-(\lambda+1)^2(\lambda-1).
\end{aligned}
$$
令它为零，得到 $\lambda=-1$（二重根）和 $\lambda=1$。

### 求特征向量并对角化

设 $v=(x,y,z)^\top$。代入 $\lambda=-1$，上下两行相同：
$$
\begin{aligned}
(B+I)v=0
&\iff \begin{bmatrix}4&2&-2\\0&0&0\\4&2&-2\end{bmatrix}v=0\\
&\iff 4x+2y-2z=0
\iff z=2x+y.
\end{aligned}
$$
取 $(x,y)=(1,0),(0,1)$，得到两个特征向量 $(1,0,2)^\top,(0,1,1)^\top$。

代入 $\lambda=1$：
$$
\begin{aligned}
(B-I)v=0
&\iff \begin{bmatrix}2&2&-2\\0&-2&0\\4&2&-4\end{bmatrix}v=0\\
&\iff y=0,\ z=x.
\end{aligned}
$$
取 $x=1$ 得到 $(1,0,1)^\top$。把三个向量拼成 $Q$：
$$
Q=\begin{bmatrix}1&0&1\\0&1&0\\2&1&1\end{bmatrix},\quad
\det Q=1\cdot1-1\cdot2=-1,\quad
BQ=Q\Lambda,\quad \Lambda=\operatorname{diag}(-1,-1,1).
$$
$Q$ 可逆，因此可对角化。换回原坐标：
$$
\begin{aligned}
P&=CQ=[\alpha_1+2\alpha_3,\ \alpha_2+\alpha_3,\ \alpha_1+\alpha_3],\\
AP&=ACQ=CBQ=CQ\Lambda=P\Lambda,\\
P^{-1}AP&=\Lambda.
\end{aligned}
$$

## 考场自查

重根出现两次，需要找出两个独立的特征向量。最后验证 $AP=P\Lambda$，不用真的求 $P^{-1}$。
