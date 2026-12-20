---
title: SVD 与低秩近似
order: 20
summary: 从乘积矩阵求方向，正确拼出完整、紧凑和截断分解。
---

## 四个量怎么对应

$A=U\Sigma V^\top$。$V$ 的列是输入空间的单位方向，$U$ 的列是输出空间的单位方向，$\Sigma$ 的非负对角元素是伸长倍数。因此 $Av_i=\sigma_i u_i$，也有 $A^\top u_i=\sigma_i v_i$。

## 一次手算的顺序

按课件第 105 页的顺序，$A$ 有 $m$ 行、$n$ 列，且 $m\ge n$ 时依次写出：

1. 算 $AA^\top$。它的第 $(i,j)$ 项是 $A$ 的第 $i$ 行与第 $j$ 行的内积。
2. 解 $\det(AA^\top-\lambda I)=0$，把根从大到小排好。
3. 对每个根，解 $(AA^\top-\lambda I)u=0$ 并单位化。同一个重根下取互相正交的单位向量，组成 $U$。
4. 把 $\sigma_i=\sqrt{\lambda_i}$ 放进 $m\times n$ 矩阵 $\Sigma$ 的对角线。对每个正奇异值求 $v_i=A^\top u_i/\sigma_i$，缺的列用正交补齐。
5. 写出 $U\Sigma V^\top$，最后一个因子要转置。

若 $m<n$，课件建议先分解 $A^\top$，再转置回来。即 $A^\top=U\Sigma V^\top$ 时，$A=V\Sigma^\top U^\top$。

例如 $A=\operatorname{diag}(4,3)$，$AA^\top=\operatorname{diag}(16,9)$，故奇异值是 $4,3$，左右方向都可取坐标轴。秩 1 截断给出 $\operatorname{diag}(4,0)$，丢掉的部分的 Frobenius 范数为 $3$。

## 什么时候截断

紧凑 SVD 保留所有正奇异值，原矩阵没有信息丢失。保留最大的 $k$ 个奇异值可得到最佳秩不超过 $k$ 的近似，Frobenius 误差平方等于丢掉的 $\sigma_i^2$ 之和。做 PCA 时先让数据减去均值，再从样本矩阵求主方向。
