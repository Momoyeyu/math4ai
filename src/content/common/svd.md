---
title: SVD 与低秩近似
order: 20
summary: 从乘积矩阵求方向，正确拼出完整、紧凑和截断分解。
---

## 四个量怎么对应

$A=U\Sigma V^\top$。$V$ 的列是输入空间的单位方向，$U$ 的列是输出空间的单位方向，$\Sigma$ 的非负对角元素是伸长倍数。因此 $Av_i=\sigma_i u_i$，又有 $A^\top Av_i=\sigma_i^2 v_i$。

## 一次手算的顺序

先用较小的 $A^\top A$ 或 $AA^\top$ 求特征值和单位特征向量。如果先求 $v_i$，令 $\sigma_i=\sqrt{\lambda_i}$，再算 $u_i=Av_i/\sigma_i$。如果先求 $u_i$，用 $v_i=A^\top u_i/\sigma_i$。正奇异值用除法，零奇异值通过正交补补全方向。

例如 $A=\operatorname{diag}(4,3)$，$A^\top A=\operatorname{diag}(16,9)$，故奇异值是 $4,3$，左右方向都可取坐标轴。秩 1 截断给出 $\operatorname{diag}(4,0)$，丢掉的部分的 Frobenius 范数为 $3$。

## 什么时候截断

紧凑 SVD 保留所有正奇异值，原矩阵没有信息丢失。保留最大的 $k$ 个奇异值可得到最佳秩不超过 $k$ 的近似，Frobenius 误差平方等于丢掉的 $\sigma_i^2$ 之和。做 PCA 时先让数据减去均值，再从样本矩阵求主方向。
