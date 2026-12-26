---
title: '缺秩矩阵的完整、紧凑和截断 SVD'
chapter: '1'
order: 60
difficulty: 4
source: S1 · PDF 第 110–116 页
summary: '先找行内积矩阵里互不牵连的坐标，只剩第 1、5 行需要联立。'
shortTitle: 缺秩矩阵的三种 SVD
basics: [linear-algebra, svd]
---

## 题目

对下列矩阵，分别求标准（完整）SVD、紧凑 SVD 和 $k=2$ 的截断 SVD。

$$
A=\begin{bmatrix}1&0&0&0\\0&0&0&4\\0&3&0&0\\0&0&0&0\\2&0&0&0\end{bmatrix}.
$$

## 解题过程

### 1. 求左侧的五个特征值

沿用课件的 $AA^\top$。只有第 1、5 行之间的内积非零，其他非对角位置都是零。

$$
B=AA^\top=
\begin{bmatrix}1&0&0&0&2\\0&16&0&0&0\\0&0&9&0&0\\0&0&0&0&0\\2&0&0&0&4\end{bmatrix}.
$$

第 2、3、4 坐标直接给出 $16,9,0$。第 1、5 坐标组成二阶块：

$$
\begin{aligned}
\begin{vmatrix}1-\lambda&2\\2&4-\lambda\end{vmatrix}
&=(1-\lambda)(4-\lambda)-4\\
&=\lambda^2-5\lambda=\lambda(\lambda-5).
\end{aligned}
$$

所以 $B$ 的特征值依次为 $16,9,5,0,0$，$A$ 的秩为 3。

### 2. 把左奇异向量补齐

用 $e_i$ 表示第 $i$ 个分量为 1、其余为 0 的标准基向量。先看五维空间。二阶块对应的两个未知量记作 $(x_1,x_5)$。

- $\lambda=5$ 时，$-4x_1+2x_5=0$，取 $(1,2)$。
- $\lambda=0$ 时，$x_1+2x_5=0$，取 $(-2,1)$。第四个坐标轴也属于零空间。

归一化并按课件顺序排列：

$$
\begin{gathered}
U=\left[e_2,\ e_3,\ \frac{e_1+2e_5}{\sqrt5},\
e_4,\ \frac{-2e_1+e_5}{\sqrt5}\right],\\[3pt]
\Sigma=\begin{bmatrix}4&0&0&0\\0&3&0&0\\0&0&\sqrt5&0\\0&0&0&0\\0&0&0&0\end{bmatrix}.
\end{gathered}
$$

### 3. 求右奇异向量，写完整分解

右侧是四维。由 $v_i=A^\top u_i/\sigma_i$，有

$$
\begin{aligned}
v_1&=\frac{4e_4}{4}=e_4,\qquad v_2=\frac{3e_2}{3}=e_2,\\
v_3&=\frac{(1+2\cdot2)e_1}{\sqrt5\sqrt5}=e_1.
\end{aligned}
$$

第四个奇异值为零。令 $v_4$ 垂直于前三列，得 $v_4=e_3$。完整分解即 $A=U\Sigma V^\top$，其中 $V=[e_4,e_2,e_1,e_3]$。

### 4. 紧凑保留三项，截断保留两项

紧凑形式恰好去掉所有零项：

$$
A=[u_1,u_2,u_3]\,\operatorname{diag}(4,3,\sqrt5)
[v_1,v_2,v_3]^\top.
$$

截断时只取最大的两项：

$$
\begin{aligned}
A_2&=[u_1,u_2]\,\operatorname{diag}(4,3)[v_1,v_2]^\top\\
&=4u_1v_1^\top+3u_2v_2^\top
=\begin{bmatrix}0&0&0&0\\0&0&0&4\\0&3&0&0\\0&0&0&0\\0&0&0&0\end{bmatrix}.
\end{aligned}
$$

## 考场自查

紧凑形式相乘能还原全部元素。截断后第一列丢失，因此 $\|A-A_2\|_F^2=1^2+2^2=5$，正好等于舍去的 $\sigma_3^2$。
