---
title: "Adam 首步不具旋转不变性"
chapter: "3.3"
order: 324
difficulty: 3
source: "S3.3 · PDF 第 25 页"
summary: 先用首步偏差修正得到符号更新，再按梯度用 Rᵀ、位移用 R 的顺序计算。
basics: ["derivatives", "gradient-descent"]
---

## 题目

设 $g_x=(2,1)^\top$，$R=\frac1{\sqrt2}\begin{bmatrix}1&-1\\1&1\end{bmatrix}$，$x=Ry$。Adam 零初始化，$\eta=1,\epsilon=0$。计算原坐标首步、旋转坐标首步及映回的位移，求两方向夹角。

## 解题过程

### 1. 由首步矩得到符号更新

$m_1=(1-\beta_1)g$、$v_1=(1-\beta_2)g^{\odot2}$。除以各自偏差修正因子后，$\hat m_1=g,\hat v_1=g^{\odot2}$。所有本题梯度分量均非零，故 $\Delta x_i=-g_i/|g_i|$。
于是原坐标位移 $a=(-1,-1)^\top$。

### 2. 梯度乘转置矩阵

链式法则给 $g_y=R^\top g_x$，逐行计算：
$$
g_y=\frac1{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}\begin{pmatrix}2\\1\end{pmatrix}=\frac1{\sqrt2}\begin{pmatrix}3\\-1\end{pmatrix}.
$$

所以 $\Delta y=(-1,1)^\top$。

### 3. 位移乘 R 映回

$$
b=R\Delta y=\frac1{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}\begin{pmatrix}-1\\1\end{pmatrix}=\begin{pmatrix}-\sqrt2\\0\end{pmatrix}.
$$

这不是直接更新的 $(-1,-1)$。

### 4. 用内积公式计算夹角

$a^\top b=\sqrt2$，$\|a\|=\|b\|=\sqrt2$，故 $\cos\theta=\sqrt2/2$，$\theta=45^\circ$。
同一个局部梯度换了坐标，逐坐标归一化再映回不会保持方向。

## 考场自查

检查 $R^\top R=I$。梯度是 $R^\top g_x$，映回位移是 $R\Delta y$，二者不可交换。最终两个位移长度都为 $\sqrt2$。
