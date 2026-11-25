---
title: "三次函数：求全体驻点并分类"
chapter: '2'
order: 40
source: 'S2 · PDF 第 38–39 页'
summary: "先解两条一阶方程，再逐点检查 Hessian。"
basics: [derivatives, taylor]
---

## 题目

**例** 判断函数

$$
f(x, y) = x^3 - y^3 + 3x^2 + 3y^2 - 9x
$$

各驻点的极值特性。

## 解题过程

**解：第一步，求驻点。** 计算所有一阶偏导数并令其为零：

$$
\begin{aligned}
\frac{\partial f}{\partial x} = 3x^2 + 6x - 9 = 0 \;\Longrightarrow\; x^2 + 2x - 3 = 0 \\
\;\Longrightarrow\; x = 1 \text{ 或 } x = -3,
\end{aligned}
$$

$$
\begin{aligned}
\frac{\partial f}{\partial y} = -3y^2 + 6y = 0 \;\Longrightarrow\; -3y(y - 2) = 0 \\
\;\Longrightarrow\; y = 0 \text{ 或 } y = 2.
\end{aligned}
$$

两两组合，得到 4 个驻点：

$$
(1, 0), \quad (1, 2), \quad (-3, 0), \quad (-3, 2).
$$

**第二步：求 Hessian 矩阵。**

$$
\begin{aligned}
\frac{\partial^2 f}{\partial x^2} = 6x + 6, \\
\frac{\partial^2 f}{\partial x \partial y} = 0, \\
\frac{\partial^2 f}{\partial y^2} = -6y + 6,
\end{aligned}
$$

$$
\boldsymbol{H}(x, y) = \begin{bmatrix} 6x + 6 & 0 \\ 0 & -6y + 6 \end{bmatrix}.
$$

**第三步：逐点代入并判定正定性。** 本例 Hessian 为对角矩阵，特征值就是对角元：

- 在 $(1, 0)$ 处：$\boldsymbol{H} = \begin{bmatrix} 12 & 0 \\ 0 & 6 \end{bmatrix}$，特征值 $12, 6$ 均正，**正定** $\Rightarrow$ **极小值点**；
- 在 $(1, 2)$ 处：$\boldsymbol{H} = \begin{bmatrix} 12 & 0 \\ 0 & -6 \end{bmatrix}$，特征值一正一负，**不定** $\Rightarrow$ **非极值点**，即鞍点；
- 在 $(-3, 0)$ 处：$\boldsymbol{H} = \begin{bmatrix} -12 & 0 \\ 0 & 6 \end{bmatrix}$，特征值一负一正，**不定** $\Rightarrow$ **非极值点**，即鞍点；
- 在 $(-3, 2)$ 处：$\boldsymbol{H} = \begin{bmatrix} -12 & 0 \\ 0 & -6 \end{bmatrix}$，特征值均负，**负定** $\Rightarrow$ **极大值点**。

结论：$(1,0)$ 为极小值点，极小值 $f(1,0) = -5$；$(-3,2)$ 为极大值点，极大值 $f(-3,2) = 31$；其余两点为鞍点。

## 考场自查

检查梯度是列向量；Hessian 对称。若题目要求分类，不能只写“梯度为零”。
