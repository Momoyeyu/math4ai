---
title: '课后题 2：损失缩放与阻尼'
chapter: '3.4'
order: 4
source: 'S3.4 · PDF 第 26、31 页'
summary: '梯度缩放一次，Gram 缩放两次，两侧逆根恰好抵消。'
basics: [linear-algebra, gradient-descent]
---

## 题目

把损失乘以常数 $c>0$，从而所有历史梯度变为 $cG_t$。不加阻尼 $\epsilon=0$ 时，原始 Shampoo 更新量如何改变？加入固定 $\epsilon>0$ 又如何？

## 解题过程

先记无阻尼累计矩阵 $L_t=\sum_{s\le t}G_sG_s^\top$、$R_t=\sum_{s\le t}G_s^\top G_s$。缩放后 $L_t'=c^2L_t,R_t'=c^2R_t$，由特征值定义

$$
(c^2L_t)^{-1/4}=c^{-1/2}L_t^{-1/4}.
$$

因此

$$
U_t'=c^{-1/2}L_t^{-1/4}(cG_t)c^{-1/2}R_t^{-1/4}=U_t.
$$

在这些逆根存在时，更新量尺度不变；若矩阵奇异，需要明确仅在非零谱上取广义逆幂，结论对该约定仍成立。

固定阻尼下

$$
\epsilon I+c^2L_t=c^2(L_t+\epsilon I/c^2),
$$

所以缩放梯度相当于把原先阻尼变成 $\epsilon/c^2$：

$$
U_t'=(L_t+\epsilon I/c^2)^{-1/4}G_t(R_t+\epsilon I/c^2)^{-1/4}.
$$

一般不等于原 $U_t$。若同时将阻尼改为 $c^2\epsilon$，才恢复相同更新量。

## 考场自查

阻尼不能和累计矩阵一起重复计入；零阻尼时需说明可逆性或广义逆约定。损失缩放不等于只缩放当前梯度。
