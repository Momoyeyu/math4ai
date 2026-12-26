---
title: '用前 k 个左奇异向量投影，为什么等于截断 SVD？'
chapter: '1'
order: 65
difficulty: 3
source: 'S1 · PDF 第 121–127 页（投影验证与误差计算）'
summary: '把 W 换成 U 的前 k 列。利用各列相互正交，看 WᵀU 中哪些位置是 1，哪些位置是 0。'
shortTitle: 投影与截断 SVD 为何等价
basics: [linear-algebra, svd]
---

## 题目

数据矩阵 $X\in\mathbb R^{d\times n}$ 的秩为 $r$，完整 SVD 为 $X=U\Sigma V^\top$。取 $1\le k\le r$。在 $W^\top W=I_k$ 下最小化 $\|X-WW^\top X\|_F^2$。

验证可以取字典矩阵 $W=U_k=[u_1,\ldots,u_k]$。写出重构结果和最小平方误差。

## 解题过程

### 1. 先看乘上转置保留了什么

$W^\top X$ 把每个样本投到 $k$ 个方向上，得到 $k$ 个坐标。再左乘 $W$，用这 $k$ 个坐标把样本拼回原空间。

例如 $U$ 有三列，$k=2$。由于 $u_i^\top u_i=1$，不同列的内积为 0，所以

$$
\begin{aligned}
U_2^\top U
&=\begin{bmatrix}
u_1^\top u_1&u_1^\top u_2&u_1^\top u_3\\
u_2^\top u_1&u_2^\top u_2&u_2^\top u_3
\end{bmatrix}\\[3pt]
&=\begin{bmatrix}1&0&0\\0&1&0\end{bmatrix}.
\end{aligned}
$$

一般地，$U_k^\top U_k=I_k$，满足约束，且 $U_k^\top U=[I_k\ 0]$。

### 2. 把 W 代回重构式

$[I_k\ 0]$ 左乘 $\Sigma$，恰好取出前 $k$ 行。乘上 $V^\top$ 后，只有前 $k$ 个右奇异向量参与。

$$
\begin{aligned}
WW^\top X&=U_k(U_k^\top U)\Sigma V^\top\\
&=U_k[I_k\ 0]\Sigma V^\top\\
&=U_k\Sigma_kV_k^\top\\
&=\sum_{i=1}^k\sigma_i u_iv_i^\top.
\end{aligned}
$$

任意候选重构矩阵 $WW^\top X$ 的列都在 $W$ 的 $k$ 个方向内，秩至多为 $k$。课件的低秩近似定理说明，所有秩至多为 $k$ 的矩阵中，截断 SVD 的误差最小。上式正好得到它，因此这个 $W$ 是最优解。

### 3. 误差只来自舍掉的方向

记 $E=X-WW^\top X$，则 $E=\sum_{i=k+1}^r\sigma_i u_iv_i^\top$。展开平方范数，用 $u_i^\top u_j=0$ 消去 $i\ne j$ 的交叉项。

$$
\begin{aligned}
\|E\|_F^2&=\operatorname{tr}(E^\top E)\\
&=\sum_{i=k+1}^r\sigma_i^2\operatorname{tr}(v_i v_i^\top)\\
&=\sum_{i=k+1}^r\sigma_i^2 v_i^\top v_i\\
&=\boxed{\sum_{i=k+1}^r\sigma_i^2}.
\end{aligned}
$$

## 考场自查

若奇异值为 $4,3,2,1$，只留前两项，平方误差是 $2^2+1^2=5$。若题目问的是误差的 Frobenius 范数，还要开平方，答案为 $\sqrt5$。
