---
title: 手算 3×2 矩阵的奇异值分解
chapter: '1'
order: 50
source: S1 · PDF 第 106–109 页
summary: 先从较小的乘积矩阵找到两个方向，再用原矩阵把方向送到另一边。
basics: [linear-algebra, svd]
---

## 题目

求 $A=\begin{bmatrix}-1&3\\3&1\\1&1\end{bmatrix}$ 的完整奇异值分解 $A=U\Sigma V^\top$。

## 解题过程

**第一步，求右侧方向。** 课件先算 $AA^\top$，这题也可以先算尺寸较小的 $A^\top A$。它的元素是 $A$ 两列之间的内积，
$$
A^\top A=\begin{bmatrix}11&1\\1&11\end{bmatrix}.
$$
两坐标同号时每行加成 $12$，异号时相抵成 $10$。验算 $A^\top A(1,1)^\top=12(1,1)^\top$，$A^\top A(-1,1)^\top=10(-1,1)^\top$。除以 $\sqrt2$ 后得到 $v_1,v_2$。根据 $Av_i=\sigma_i u_i$，取长度平方得到 $\sigma_i^2=v_i^\top A^\top Av_i$，所以 $\sigma_1=\sqrt{12},\sigma_2=\sqrt{10}$。

**第二步，求左侧方向。** 把刚才的两个单位向量送进 $A$ 再除以伸长倍数，
$$
u_1=\frac{Av_1}{\sqrt{12}}=\frac{(1,2,1)^\top}{\sqrt6},\qquad
u_2=\frac{Av_2}{\sqrt{10}}=\frac{(2,-1,0)^\top}{\sqrt5}.
$$
完整 $U$ 还缺一列。令 $u_3$ 垂直于 $A$ 两列，求解 $-x+3y+z=0,\ 3x+y+z=0$ 得 $y=2x,z=-5x$，因此 $u_3=(1,2,-5)^\top/\sqrt{30}$。

**第三步，按顺序组装。**
$$
U=[u_1,u_2,u_3],\qquad
\Sigma=\begin{bmatrix}\sqrt{12}&0\\0&\sqrt{10}\\0&0\end{bmatrix},\qquad
V^\top=\frac1{\sqrt2}\begin{bmatrix}1&1\\-1&1\end{bmatrix}.
$$

## 考场自查

完整分解的三个尺寸是 $3\times3,3\times2,2\times2$。同一对 $u_i,v_i$ 可以一起翻符号；只翻一边会改变重构结果。
