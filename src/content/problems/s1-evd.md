---
title: '手算三阶矩阵的特征值分解'
chapter: '1'
order: 40
difficulty: 3
source: S1 · PDF 第 88–90 页
summary: '沿第三行展开行列式。每找到一个根，就代回齐次方程求一列。'
shortTitle: 三阶矩阵的特征值分解
basics: [linear-algebra]
---

## 题目

将下列矩阵分解成 $A=Q\Lambda Q^{-1}$，写出三个因子。再解释变换的几何含义，利用分解求 $A^n$（$n$ 为正整数）。

$$
A=\begin{bmatrix}-1&6&0\\2&3&0\\0&0&2\end{bmatrix}.
$$

## 解题过程

### 1. 先找能使方程有非零解的数

如果一个非零向量乘上 $A$ 后，只沿原来的直线伸缩或反向，就能用一个数 $\lambda$ 描述这次变化。把方程移项。

$$
Av=\lambda v\iff (A-\lambda I)v=0.
$$

若 $A-\lambda I$ 可逆，只能解出 $v=0$，所以要令行列式为零。先把三个对角元都减去 $\lambda$。

$$
A-\lambda I=\begin{bmatrix}
-1-\lambda&6&0\\2&3-\lambda&0\\0&0&2-\lambda
\end{bmatrix}.
$$

第三行有两个零。沿它展开只剩右下角，代数余子式的符号是 $(-1)^{3+3}=1$。

$$
\begin{aligned}
\det(A-\lambda I)
&=(2-\lambda)
\begin{vmatrix}-1-\lambda&6\\2&3-\lambda\end{vmatrix}\\
&=(2-\lambda)[(-1-\lambda)(3-\lambda)-12]\\
&=(2-\lambda)(\lambda^2-2\lambda-15)\\
&=(2-\lambda)(\lambda+3)(\lambda-5).
\end{aligned}
$$

所以 $\lambda=-3,5,2$。课件第 88 页将末因子写成 $\lambda-2$，对应的是 $\det(\lambda I-A)$。两式整体相差一个负号，零点相同。

### 2. 代回求向量，再除以长度

令 $v=(x,y,z)^\top$。每次用 $(A-\lambda I)v=0$，任选一个非零解即可。

| 代入 | 方程给出的关系 | 取一组解 | 长度 |
| --- | --- | --- | --- |
| $-3$ | $2x+6y=0,\ 5z=0$ | $(-3,1,0)^\top$ | $\sqrt{10}$ |
| $5$ | $-6x+6y=0,\ -3z=0$ | $(1,1,0)^\top$ | $\sqrt2$ |
| $2$ | $-3x+6y=0,\ 2x+y=0$ | $(0,0,1)^\top$ | $1$ |

以最后一行为例，$x=2y$ 代入 $2x+y=0$ 得 $5y=0$。所以 $x=y=0$，剩下的 $z$ 可取 1。

### 3. 按同一顺序排好三个因子

将单位化的特征向量按列放入 $Q$，相应的特征值放在 $\Lambda$ 对角线上。

$$
\begin{gathered}
Q=\begin{bmatrix}-3/\sqrt{10}&1/\sqrt2&0\\1/\sqrt{10}&1/\sqrt2&0\\0&0&1\end{bmatrix},\\[3pt]
\Lambda=\operatorname{diag}(-3,5,2).
\end{gathered}
$$

$Q$ 的左上二阶块行列式是 $-4/\sqrt{20}$。用二阶求逆公式，交换对角元，两个非对角元变号，再除以行列式：

$$
Q^{-1}=\begin{bmatrix}-\sqrt{10}/4&\sqrt{10}/4&0\\\sqrt2/4&3\sqrt2/4&0\\0&0&1\end{bmatrix}.
$$

由于 $AQ=Q\Lambda$，右乘 $Q^{-1}$ 得所求分解。

### 4. 矩阵连乘为什么可以只算对角线？

按从右到左的顺序看 $Q\Lambda Q^{-1}x$。先用 $Q^{-1}$ 把向量写成三个特征方向上的坐标，再乘 $\Lambda$ 分别伸缩，最后乘 $Q$ 回到原坐标。负特征值还会把该方向反过来。

连续两次变换，中间的 $Q^{-1}Q$ 抵消。重复 $n$ 次也是如此。

$$
\begin{aligned}
A^2&=Q\Lambda(Q^{-1}Q)\Lambda Q^{-1}\\
&=Q\Lambda^2 Q^{-1},\\
A^n&=Q\Lambda^n Q^{-1},\\
\Lambda^n&=\operatorname{diag}((-3)^n,5^n,2^n).
\end{aligned}
$$

## 考场自查

第一列和第二列的内积为 $(-3+1)/\sqrt{20}\ne0$，所以此处不能把 $Q^{-1}$ 换成 $Q^\top$。抽查第二列，$A(1,1,0)^\top=(5,5,0)^\top$，正好放大 5 倍。
