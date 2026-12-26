---
title: '已知 SVD，怎样直接写出逆矩阵？'
chapter: '1'
order: 45
difficulty: 2
source: 'S1 · PDF 第 92、97–99 页（应用举例）'
summary: '把三个因子倒序，分别求逆。正交矩阵的逆等于转置，对角矩阵把每个非零对角元取倒数。'
shortTitle: 用 SVD 写出逆矩阵
basics: [linear-algebra, svd]
---

## 题目

可逆方阵 $A$ 的奇异值分解是 $A=U\Sigma V^\top$。说明三个因子分别对向量做什么，利用这个分解写出 $A^{-1}$。

## 解题过程

### 1. 先看正向做了什么

算 $y=U\Sigma V^\top x$ 时，从右往左算。先用 $V^\top$ 把输入换成各个方向上的坐标，再按奇异值分别伸缩，最后用 $U$ 组合成输出。$U,V$ 是正交矩阵，改变方向时保持长度。

### 2. 反着把这三步撤销

从输出 $y$ 开始，最后做的变换要最先撤销。先消掉 $U$，再消掉 $\Sigma$，最后消掉 $V^\top$。

$$
\begin{aligned}
U^\top y&=\Sigma V^\top x,\\
\Sigma^{-1}U^\top y&=V^\top x,\\
V\Sigma^{-1}U^\top y&=x.
\end{aligned}
$$

用到了 $U^\top U=I$、$VV^\top=I$。因此

$$
\boxed{A^{-1}=V\Sigma^{-1}U^\top}.
$$

$\Sigma^{-1}$ 把每个奇异值 $\sigma_i$ 换成 $1/\sigma_i$。若有一个为零，这个方向的信息就丢了，普通逆矩阵不存在。

### 3. 代一组数检验顺序

补充算例取 $U=I$、$\Sigma=\operatorname{diag}(3,2)$，$V^\top$ 交换两个坐标。

$$
\begin{aligned}
A&=\begin{bmatrix}3&0\\0&2\end{bmatrix}
\begin{bmatrix}0&1\\1&0\end{bmatrix}
=\begin{bmatrix}0&3\\2&0\end{bmatrix},\\
A^{-1}&=\begin{bmatrix}0&1\\1&0\end{bmatrix}
\begin{bmatrix}1/3&0\\0&1/2\end{bmatrix}\\
&=\begin{bmatrix}0&1/2\\1/3&0\end{bmatrix}.
\end{aligned}
$$

## 考场自查

向量 $(1,2)^\top$ 经 $A$ 变成 $(6,2)^\top$。再乘 $A^{-1}$，得到 $(2/2,6/3)^\top=(1,2)^\top$。
