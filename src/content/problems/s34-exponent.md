---
title: '为什么是负四分之一次幂：标量与张量'
chapter: '3.4'
order: 6
source: 'S3.4 · PDF 第 11–12、30 页'
summary: '把矩阵退化为一个数，检查各侧指数相加后是否恢复 AdaGrad。'
basics: [linear-algebra, gradient-descent]
---

## 题目

证明标量情形的 Shampoo 退化为 AdaGrad，解释左右各取 $-1/4$ 而不是 $-1/2$；给出 $k$ 阶张量推广及矩阵幂的定义。

## 解题过程

标量两侧统计相同，$s_t=\epsilon+\sum_{r\le t}g_r^2$。更新为

$$
s_t^{-1/4}g_ts_t^{-1/4}=g_t/\sqrt{s_t}.
$$

若两侧都取 $-1/2$，会变成 $g_t/s_t$。恒定非零梯度时 $s_t\propto t$，两者分别按 $t^{-1/2}$、$t^{-1}$ 衰减。

对 $L=Q\operatorname{diag}(\lambda_i)Q^\top\succ0$，

$$
L^{-1/4}=Q\operatorname{diag}(\lambda_i^{-1/4})Q^\top.
$$

特征值 $1,16,81,256$ 对应缩放 $1,1/2,1/3,1/4$；沿45度的特征方向若特征值为16，该方向被缩短一半，而非对每个元素取四次根。

$k$ 阶张量沿第 $i$ 维展开成 $G_{t,(i)}$，累计

$$
H_t^{(i)}=\epsilon I+\sum_{s\le t}G_{s,(i)}G_{s,(i)}^\top.
$$

更新沿每个维度乘 $(H_t^{(i)})^{-1/(2k)}$。在标量退化情况下，$k$ 个指数相加为 $-1/2$；矩阵 $k=2$ 恢复 $-1/4$，四阶卷积核为 $-1/8$。

## 考场自查

指数依据张量阶数；矩阵幂在特征基中计算，不能逐元素计算。
