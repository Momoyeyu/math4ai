---
title: '左乘和右乘，分别改变行还是列？'
chapter: '3.4'
order: 1
difficulty: 2
source: 'S3.4 · PDF 第 4、10 页（课件例解改编）'
summary: '取左矩阵第一行，依次和右矩阵的每一列做内积。'
shortTitle: 左乘和右乘的区别
basics: [linear-algebra, gradient-descent]
---

## 题目

给定 $G=\begin{bmatrix}1&1\\0&1\end{bmatrix}$、$P_L=\begin{bmatrix}1&-1/2\\-1/2&1\end{bmatrix}$，计算 $P_LG,GG^\top,G^\top G$，说明左右乘和非对角元素的含义。

## 解题过程

### 1. 按行乘列算左乘

例如乘积左上角为 $1\times1+(-1/2)\times0=1$，右上角为 $1\times1+(-1/2)\times1=1/2$；左下角为 $(-1/2)\times1+1\times0=-1/2$，右下角为 $(-1/2)\times1+1\times1=1/2$。

左乘的每一行都是原各行的线性组合：

$$
P_LG=\begin{bmatrix}1&1/2\\-1/2&1/2\end{bmatrix}.
$$

第二行是 $(0,1)-\frac12(1,1)=(-1/2,1/2)$，因此非对角项让不同行交换信息，而非只分别缩放。

### 2. 分别按行和列计算 Gram

两行 $(1,1),(0,1)$ 的平方长度为2、1，交叉内积为1；两列 $(1,0),(1,1)$ 的平方长度为1、2，交叉内积也为1。故

$$
GG^\top=\begin{bmatrix}2&1\\1&1\end{bmatrix},\qquad G^\top G=\begin{bmatrix}1&1\\1&2\end{bmatrix}.
$$

### 3. 解释左右乘的区别

逐项是 $(GG^\top)_{ik}=\sum_jG_{ij}G_{kj}$：行之间内积；$G^\top G$ 则记录列之间内积。对一般 $m\times n$ 梯度，左右因子分别为 $m\times m,n\times n$，右乘会混合列。

## 考场自查

对角线和都应为 $1^2+1^2+0^2+1^2=3$。补充验证右乘：取 $P_R=P_L$，则 $GP_R=\begin{bmatrix}1/2&1/2\\-1/2&1\end{bmatrix}$，第一列等于旧第一列减去旧第二列的一半。这与 $P_LG$ 不同，说明乘法顺序不能交换。
