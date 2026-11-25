---
title: 行列式
aliases: [余子式, 代数余子式, 按行展开, 按列展开, 拉普拉斯展开]
---

**二阶**：主对角相乘，减去副对角相乘。
$$
\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc.
$$

**三阶及以上**：优先选零多的一行或一列。沿第 $i$ 行展开：
$$
\det A=\sum_{j=1}^{n}a_{ij}(-1)^{i+j}\det A_{ij}.
$$
$A_{ij}$ 是删掉第 $i$ 行、第 $j$ 列后的矩阵。沿第 $j$ 列展开时，固定 $j$、对 $i$ 求和。符号从左上角的 $+$ 开始交替。

例如沿第二行算：
$$
\begin{vmatrix}2&1&3\\0&4&0\\1&5&2\end{vmatrix}
=4(-1)^{2+2}\begin{vmatrix}2&3\\1&2\end{vmatrix}
=4(2\cdot2-3\cdot1)=4.
$$
