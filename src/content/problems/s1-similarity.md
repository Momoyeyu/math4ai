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
$C$ 可逆，故 $B=C^{-1}AC$。$B$ 的每个数字都已知，所以先求它的特征值。若 $Bv=\lambda v$ 且 $v\ne 0$，用 $AC=CB$ 可得
$$
A(Cv)=(AC)v=(CB)v=C(Bv)=\lambda(Cv).
$$
$C$ 可逆，保证 $Cv\ne 0$，所以 $\lambda$ 也是 $A$ 的特征值。反过来，若 $Au=\lambda u$，用 $v=C^{-1}u$ 能得到 $Bv=\lambda v$，因此两边的特征值相同。

### 为什么要求行列式等于零

**特征值** $\lambda$ 要能找到一个非零向量 $v$，使 $Bv=\lambda v$。用单位矩阵 $I$ 把右边写成 $\lambda Iv$，两边相减并提取 $v$，得到
$$
Bv-\lambda Iv=0
\quad\Longleftrightarrow\quad (B-\lambda I)v=0.
$$
如果 $B-\lambda I$ 可逆，左乘它的逆矩阵就会得到 $v=0$。要让方程有非零解，矩阵必须不可逆。反过来，方阵不可逆时，各列线性相关，确实能用一组不全为零的系数把这些列加成零向量。按方阵的判据，这就变成了 $\det(B-\lambda I)=0$。

### 把本题的行列式算出来

$\lambda I$ 只在对角线上有 $\lambda$，所以只从 $B$ 的三个对角元素各减去一个 $\lambda$：
$$
B-\lambda I=\begin{bmatrix}
3-\lambda & 2 & -2\\
0 & -1-\lambda & 0\\
4 & 2 & -3-\lambda
\end{bmatrix}.
$$

第二行只有中间一项可能非零，因此沿第二行展开最省事。取出第 $2$ 行第 $2$ 列的元素 $-1-\lambda$，它的符号因子是 $(-1)^{2+2}=+1$。划掉这一行和这一列，留下一个 $2\times 2$ 行列式。用「主对角相乘，再减副对角相乘」来算：
$$
\begin{aligned}
\det(B-\lambda I)
&=(-1-\lambda)
\begin{vmatrix}
3-\lambda & -2\\
4 & -3-\lambda
\end{vmatrix}\\
&=(-1-\lambda)\big[(3-\lambda)(-3-\lambda)-(-2)\cdot 4\big]\\
&=(-1-\lambda)\big[\lambda^2-9+8\big]\\
&=-(\lambda+1)(\lambda^2-1)\\
&=-(\lambda+1)^2(\lambda-1).
\end{aligned}
$$

第三行用到 $(3-\lambda)(-3-\lambda)=(\lambda-3)(\lambda+3)=\lambda^2-9$。把最后一行设为零，得到 $\lambda=-1$（二重根）和 $\lambda=1$。

### 代回去找特征向量

$\lambda=-1$ 时，$(B+I)v=0$ 的第一行和第三行相同，第二行全为零，只剩 $4v_1+2v_2-2v_3=0$，即 $v_3=2v_1+v_2$。分别取 $(v_1,v_2)=(1,0),(0,1)$，得到 $(1,0,2)^\top$ 和 $(0,1,1)^\top$。

$\lambda=1$ 时，$(B-I)v=0$ 的第二行给出 $-2v_2=0$，第一行给出 $2v_1+2v_2-2v_3=0$。所以 $v_2=0,\ v_1=v_3$，取 $v_1=1$ 得 $(1,0,1)^\top$，代回第三行也成立。

三个向量线性无关，所以可对角化。将它们乘回 $C$，得
$$
P=[\alpha_1+2\alpha_3,\ \alpha_2+\alpha_3,\ \alpha_1+\alpha_3],\qquad
P^{-1}AP=\operatorname{diag}(-1,-1,1).
$$

## 考场自查

重根出现两次，需要找出两个独立的特征向量。最后验证 $AP=P\Lambda$，不用真的求 $P^{-1}$。
