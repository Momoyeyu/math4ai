---
title: '已知基向量的像，求特征值和对角化矩阵'
chapter: '1'
order: 20
difficulty: 3
source: S1 · PDF 第 69–73 页
summary: '把每条等式右边的系数抄成一列，缺哪一项就填 0。'
shortTitle: 换基求特征值与对角化矩阵
basics: [linear-algebra]
---

## 题目

$\alpha_1,\alpha_2,\alpha_3$ 线性无关，且
$$
\begin{aligned}
A\alpha_1&=3\alpha_1+4\alpha_3,\\
A\alpha_2&=2\alpha_1-\alpha_2+2\alpha_3,\\
A\alpha_3&=-2\alpha_1-3\alpha_3.
\end{aligned}
$$

求 $A$ 的特征值，判断能否相似对角化，并求变换矩阵。

## 解题过程

### 1. 把题目给的三行条件写成三列

令 $C=[\alpha_1,\alpha_2,\alpha_3]$。第一式中 $\alpha_2$ 的系数是 0，所以第一列是 $(3,0,4)^\top$。另外两式同样按 $\alpha_1,\alpha_2,\alpha_3$ 依次读数。
$$
AC=CB,\qquad B=\begin{bmatrix}3&2&-2\\0&-1&0\\4&2&-3\end{bmatrix}.
$$
$C$ 可逆，$B=C^{-1}AC$。这说明 $B$ 和 $A$ 相似。$B$ 的元素已经全知道了，可以先求它的特征值。若 $v\ne0$，则 $Cv\ne0$，而且
$$
\begin{aligned}
Bv=\lambda v
&\iff CBv=\lambda Cv\\
&\iff A(Cv)=\lambda(Cv).
\end{aligned}
$$

### 2. 沿零最多的一行求特征值

先把 $Bv=\lambda v$ 的右边移到左边。因为 $Iv=v$，有
$$
\begin{aligned}
Bv=\lambda v
&\iff Bv-\lambda Iv=0\\
&\iff (B-\lambda I)v=0.
\end{aligned}
$$

若 $B-\lambda I$ 可逆，左乘它的逆矩阵就得到 $v=0$。特征向量必须非零，所以要找让它不可逆的 $\lambda$。

$$
B-\lambda I\text{ 不可逆}
\iff\det(B-\lambda I)=0.
$$

减去 $\lambda I$ 就是给每个对角元减去 $\lambda$，其他位置不变。
$$
B-\lambda I=\begin{bmatrix}
3-\lambda & 2 & -2\\
0 & -1-\lambda & 0\\
4 & 2 & -3-\lambda
\end{bmatrix}.
$$

沿第二行展开行列式。第二行只有中间一项可能非零，符号为 $(-1)^{2+2}=1$。删去第 2 行、第 2 列，先算余子式 $D$。
$$
\begin{aligned}
D&=\begin{vmatrix}3-\lambda & -2\\4 & -3-\lambda\end{vmatrix}\\
&=(3-\lambda)(-3-\lambda)-(-2)\cdot4\\
&=(\lambda-3)(\lambda+3)+8\\
&=\lambda^2-9+8=\lambda^2-1.
\end{aligned}
$$

再乘回第二行正中间的元素。
$$
\begin{aligned}
\det(B-\lambda I)&=(-1-\lambda)D\\
&=-(\lambda+1)(\lambda^2-1)\\
&=-(\lambda+1)^2(\lambda-1).
\end{aligned}
$$

令它为零，得到 $\lambda=-1$（二重根）和 $\lambda=1$。

### 3. 重根要找出两个独立方向

设 $v=(x,y,z)^\top$。代入 $\lambda=-1$，上下两行相同：
$$
\begin{aligned}
(B+I)v=0
&\iff \begin{bmatrix}4&2&-2\\0&0&0\\4&2&-2\end{bmatrix}v=0\\
&\iff 4x+2y-2z=0\\
&\iff z=2x+y.
\end{aligned}
$$

只有一条独立方程，故 $\operatorname{rank}(B+I)=1$，解空间维数为 $3-1=2$，恰好等于重数。取 $(x,y)=(1,0),(0,1)$，得到两个线性无关的特征向量 $(1,0,2)^\top,(0,1,1)^\top$。

代入 $\lambda=1$：
$$
\begin{aligned}
(B-I)v=0
&\iff \begin{bmatrix}2&2&-2\\0&-2&0\\4&2&-4\end{bmatrix}v=0\\
&\iff y=0,\ z=x.
\end{aligned}
$$

取 $x=1$ 得到 $(1,0,1)^\top$。

### 4. 把方向换回原坐标

把三个向量拼成 $Q$：
$$
\begin{aligned}
Q&=\begin{bmatrix}1&0&1\\0&1&0\\2&1&1\end{bmatrix},\\
\det Q&=1\cdot1-1\cdot2=-1,\\
\Lambda&=\operatorname{diag}(-1,-1,1),\quad BQ=Q\Lambda.
\end{aligned}
$$
$Q$ 可逆，因此可对角化。换回原坐标：
$$
\begin{aligned}
P&=CQ\\
&=[\alpha_1+2\alpha_3,\ \alpha_2+\alpha_3,\ \alpha_1+\alpha_3],\\
AP&=ACQ=CBQ=CQ\Lambda=P\Lambda,\\
P^{-1}AP&=\Lambda.
\end{aligned}
$$

## 考场自查

抽查第一列。$A(\alpha_1+2\alpha_3)=(3-4)\alpha_1+(4-6)\alpha_3=-(\alpha_1+2\alpha_3)$，对应 $\lambda=-1$。若直接写 $P=Q$，就漏掉了换回原坐标的那一步。
