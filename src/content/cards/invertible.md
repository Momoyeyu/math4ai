---
title: 可逆矩阵
aliases: [不可逆, 矩阵可逆, 方阵可逆, 奇异矩阵, 逆矩阵]
---

对 $n$ 阶方阵 $A$，以下条件等价：
$$
A\text{ 可逆}
\iff \det A\ne0
\iff \operatorname{rank}(A)=n
\iff Ax=0\text{ 只有零解}.
$$
若 $A^{-1}$ 存在，左乘 $A^{-1}$ 即得 $x=0$。若列线性相关，就有一组不全为零的系数把各列加成零向量。

二阶求逆公式：
$$
\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}
=\frac1{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix},
\quad ad-bc\ne0.
$$
