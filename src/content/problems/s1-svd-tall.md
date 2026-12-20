---
title: '手算 3×2 矩阵的完整 SVD'
chapter: '1'
order: 50
difficulty: 3
source: S1 · PDF 第 106–109 页
summary: '先把 A 的三行两两做内积，得到 3×3 的矩阵，再从它解出左奇异向量。'
basics: [linear-algebra, svd]
---

## 题目

求矩阵 $A$ 的完整奇异值分解 $A=U\Sigma V^\top$。

$$
A=\begin{bmatrix}-1&3\\3&1\\1&1\end{bmatrix}.
$$

## 解题过程

### 1. 先用行内积算左侧矩阵

按课件顺序先求 $AA^\top$。因为 $A=U\Sigma V^\top$，而 $V^\top V=I$，所以 $AA^\top=U\Sigma\Sigma^\top U^\top$。它的单位特征向量给出 $U$，特征值开平方给出奇异值。

第一行与自己、第二行、第三行的内积分别是 $1+9=10$、$-3+3=0$、$-1+3=2$。其余两行同样计算：

$$
B=AA^\top=\begin{bmatrix}10&0&2\\0&10&4\\2&4&2\end{bmatrix}.
$$

### 2. 解特征方程

像求特征值分解一样，先在主对角线上减去 $\lambda$，再沿第一行展开行列式。第一行的两个非零项位置符号都为正。

$$
\begin{aligned}
D_1&=\begin{vmatrix}10-\lambda&4\\4&2-\lambda\end{vmatrix}\\
&=(10-\lambda)(2-\lambda)-16\\
&=\lambda^2-12\lambda+4,\\
D_3&=\begin{vmatrix}0&10-\lambda\\2&4\end{vmatrix}
=-2(10-\lambda).
\end{aligned}
$$

分别乘回第一行的 $10-\lambda$ 和 $2$。

$$
\begin{aligned}
\det(B-\lambda I)
&=(10-\lambda)D_1+2D_3\\
&=(10-\lambda)(\lambda^2-12\lambda+4)\\
&\quad-4(10-\lambda)\\
&=(10-\lambda)(\lambda^2-12\lambda).
\end{aligned}
$$

按从大到小排列，特征值为 $12,10,0$。于是 $\sigma_1=\sqrt{12},\ \sigma_2=\sqrt{10}$。

### 3. 求三条正交方向，写出 U 和 Σ

把 $u=(x,y,z)^\top$ 代入 $(B-\lambda I)u=0$。三行给出

$$
\begin{cases}
(10-\lambda)x+2z=0,\\
(10-\lambda)y+4z=0,\\
2x+4y+(2-\lambda)z=0.
\end{cases}
$$

- $\lambda=12$ 时，$x=z,\ y=2z$，取 $(1,2,1)^\top$。
- $\lambda=10$ 时，$z=0,\ x=-2y$，取 $(2,-1,0)^\top$。
- $\lambda=0$ 时，$z=-5x,\ y=2x$，取 $(1,2,-5)^\top$。

它们的长度依次是 $\sqrt6,\sqrt5,\sqrt{30}$。分别除以长度，得

$$
\begin{gathered}
U=\begin{bmatrix}
1/\sqrt6&2/\sqrt5&1/\sqrt{30}\\
2/\sqrt6&-1/\sqrt5&2/\sqrt{30}\\
1/\sqrt6&0&-5/\sqrt{30}
\end{bmatrix},\\[3pt]
\Sigma=\begin{bmatrix}\sqrt{12}&0\\0&\sqrt{10}\\0&0\end{bmatrix}.
\end{gathered}
$$

### 4. 用非零奇异值求右侧方向

按 $A^\top u_i=\sigma_i v_i$ 逐列计算：

$$
\begin{aligned}
A^\top u_1&=\tfrac1{\sqrt6}(-1+6+1,\,3+2+1)^\top\\
&=\tfrac1{\sqrt6}(6,6)^\top=(\sqrt6,\sqrt6)^\top,\\
A^\top u_2&=\tfrac1{\sqrt5}(-2-3,\,6-1)^\top\\
&=\tfrac1{\sqrt5}(-5,5)^\top=(-\sqrt5,\sqrt5)^\top.
\end{aligned}
$$

分别除以 $\sqrt{12}$ 和 $\sqrt{10}$，把两个结果转置排成行，得到最后一个因子

$$
V^\top=\frac1{\sqrt2}\begin{bmatrix}1&1\\-1&1\end{bmatrix}.
$$

## 考场自查

尺寸应为 $(3\times3)(3\times2)(2\times2)$。再检查 $\|A\|_F^2=1+9+9+1+1+1=22=12+10$。若手里只有 $12,10$，记得开根号才是奇异值。
