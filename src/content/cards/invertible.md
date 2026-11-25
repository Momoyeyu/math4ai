---
title: 可逆矩阵
aliases: [不可逆, 可逆, 矩阵可逆, 方阵可逆, 奇异矩阵, 逆矩阵, 二阶求逆]
category: linear-algebra
summary: 方阵可逆等价于行列式非零、满秩，或齐次方程只有零解。
formula: |-
  \det A\ne0\iff A^{-1}\text{ 存在}
source: S1 · PDF 第 34–35 页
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

## 求逆时可以用增广矩阵

把 $[A\mid I]$ 做行消元。整套行变换相当于左乘同一个矩阵 $E$，得到 $[EA\mid E]$。若左半边化到了 $I$，右半边就是 $E=A^{-1}$。若左半边化不成 $I$，原方阵不可逆。
