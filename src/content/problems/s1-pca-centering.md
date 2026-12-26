---
title: 'PCA 手算：两个点压成一维再还原'
chapter: '1'
order: 80
difficulty: 2
source: 'S1 · PDF 第 132–133 页（按课件流程补充算例）'
summary: '先把每一列减去同一个均值向量，再看中心化后的点沿哪条轴分布。'
shortTitle: PCA 降维与还原
basics: [linear-algebra, svd]
---

## 题目

按课件的样本 PCA 流程，把两个样本 $x_1=(2,1)^\top$、$x_2=(4,1)^\top$ 压成一维，再重构这两个点。样本按列排。求均值、主方向、一维坐标与重构结果。

## 解题过程

两个点的纵坐标都等于 1。只要记下共同的高度，再记每个点横向偏离中心多少，就能还原它们。PCA 正是在选一条能保留最多变化的方向。

### 1. 减去均值，把中心移到原点

$$
\begin{aligned}
\bar x&=\tfrac12(2+4,1+1)^\top=(3,1)^\top,\\
x_1-\bar x&=(-1,0)^\top,\qquad x_2-\bar x=(1,0)^\top.
\end{aligned}
$$

### 2. 找投影后方差最大的方向

按课件取 $X=[x_1-\bar x,x_2-\bar x]/\sqrt{n-1}$。这里 $n=2$，分母为 1。

$$
X=\begin{bmatrix}-1&1\\0&0\end{bmatrix},\qquad
S=XX^\top=\begin{bmatrix}2&0\\0&0\end{bmatrix}.
$$

$S$ 是样本协方差矩阵。任意单位方向 $w=(a,b)^\top$ 满足 $a^2+b^2=1$，投影方差 $w^\top Sw=2a^2\le2$。取 $a=1,b=0$ 就能达到最大值。故可选 $w=(1,0)^\top$，这也就是 $X$ 的第一左奇异向量。

### 3. 用一个带正负号的数记录位置

$$
\begin{aligned}
z_1&=w^\top(x_1-\bar x)=1(-1)+0(0)=-1,\\
z_2&=w^\top(x_2-\bar x)=1(1)+0(0)=1.
\end{aligned}
$$

两点分别在中心左、右各一格。重构时先乘回方向，再加回均值：

$$
\begin{aligned}
\hat x_1&=\bar x+wz_1=(3,1)^\top-(1,0)^\top=(2,1)^\top,\\
\hat x_2&=\bar x+wz_2=(3,1)^\top+(1,0)^\top=(4,1)^\top.
\end{aligned}
$$

## 考场自查

两个坐标相加为 0，两个点都被精确还原。若选相反方向 $-w$，两个坐标也会翻号，重构仍相同。遇到题目另给协方差分母时按题面算，整体缩放会改变特征值，主方向保持不变。
