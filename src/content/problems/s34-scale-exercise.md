---
title: '课后题 2：损失缩放与阻尼'
chapter: '3.4'
order: 4
difficulty: 3
source: 'S3.4 · PDF 第 26、31 页'
summary: '先写出缩放后的 Gram 矩阵为原来的 c² 倍，再合并左右逆根的指数。'
shortTitle: 损失缩放与阻尼
basics: [linear-algebra, gradient-descent]
---

## 题目

把损失乘以常数 $c>0$，从而所有历史梯度变为 $cG_t$。不加阻尼 $\epsilon=0$ 时，原始 Shampoo 更新量如何改变？加入固定 $\epsilon>0$ 又如何？

## 解题过程

### 1. 写出原统计量

原始 Shampoo 取 $U_t=L_t^{-1/4}G_tR_t^{-1/4}$，实际位移是 $-\eta U_t$。本题保持学习率不变。所有历史梯度都乘 $c$，一个 Gram 里出现两次梯度，所以缩放为 $c^2$，不是 $c$。

先记无阻尼累计矩阵 $L_t=\sum_{s\le t}G_sG_s^\top$、$R_t=\sum_{s\le t}G_s^\top G_s$。缩放后 $L_t'=c^2L_t,R_t'=c^2R_t$，由特征值定义

$$
(c^2L_t)^{-1/4}=c^{-1/2}L_t^{-1/4}.
$$

### 2. 把三个缩放因子相乘

因此

$$
U_t'=c^{-1/2}L_t^{-1/4}(cG_t)c^{-1/2}R_t^{-1/4}=U_t.
$$

在这些逆根存在时，更新量尺度不变；若矩阵奇异，需要明确仅在非零谱上取广义逆幂，结论对该约定仍成立。

### 3. 检查固定阻尼为何不能抵消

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

补充标量检验：只有一次梯度 $g=2$，无阻尼时 $U=2/\sqrt4=1$；乘 $c=3$ 后 $U'=6/\sqrt{36}=1$。固定 $\epsilon=1$ 时却得到 $2/\sqrt5\approx0.8944$ 和 $6/\sqrt{37}\approx0.9864$。把新阻尼改成9，则 $6/\sqrt{36+9}=2/\sqrt5$，恢复一致。零阻尼若奇异，需先说明非零谱广义逆幂约定。
