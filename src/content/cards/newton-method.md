---
title: "Newton 方法"
aliases: ["牛顿法", "Newton步", "Newton 步", "Newton 法", "Newton"]
category: "optimization"
summary: "最小化当前局部二次模型，用曲率校正梯度各方向的尺度。"
source: "S3.1–3.2 · PDF 第 30–34 页"
formula: |-
  H(x)p=-\nabla f(x),\qquad x^+=x+p
---

二次模型 $m(p)=f(x)+g^\top p+p^\top Hp/2$ 的驻点满足 $Hp=-g$。只有 $H\succ0$ 才能保证它是模型唯一极小点；可逆只保证方程有解。

对正定二次函数 $g=H(x-x_\star)$，步子恰为 $-(x-x_\star)$，单位步长一步到最优点。一般函数只能靠近严格极小点时享有局部快速收敛。

实现时解线性方程而不显式求逆。稠密矩阵存储 $O(d^2)$、直接分解 $O(d^3)$。
