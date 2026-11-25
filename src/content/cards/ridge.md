---
title: "岭回归"
aliases: ["岭回归", "Ridge", "L2 正则化", "正则最小二乘"]
category: optimization
summary: "在拟合之外惩罚参数平方范数，确保唯一解并抑制小奇异值带来的放大。"
source: "S2 · PDF 第 93–99 页"
formula: |-
  w_\lambda=(XX^\top+\lambda I)^{-1}Xy
---

目标为 $\frac12\|X^\top w-y\|^2+\frac\lambda2\|w\|^2$，$\lambda>0$。求导得到 $(XX^\top+\lambda I)w=Xy$。

任意非零 v 的二阶型为 $\|X^\top v\|^2+\lambda\|v\|^2>0$，所以即使 X 秩亏也有唯一解。奇异方向上的系数从 $1/\sigma$ 变成 $\sigma/(\sigma^2+\lambda)$，避免无限放大。

常数模型拟合 1、3 且 λ=2，方程 $(2+2)w=4$ 给出 w=1，相比无正则的 w=2 向零收缩。稳定性改善会伴随偏差；若残差从求和变成平均，λ 也需按比例换算。
