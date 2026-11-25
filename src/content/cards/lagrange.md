---
title: "拉格朗日乘数法"
aliases: ["拉格朗日乘数法", "拉格朗日函数", "等式约束"]
category: optimization
summary: "约束最优点沿可行切向不能继续下降，因此目标梯度属于约束法向张成的空间。"
source: "S2 · PDF 第 101–112 页"
formula: |-
  \mathcal L=f+\sum_j\lambda_jh_j
---

对 $h_j(x)=0$，联立 $\nabla_x\mathcal L=0$ 与所有约束。约束梯度线性无关时，这是局部极值的必要条件；一般还要分类或比较候选点。乘子可正可负，拉氏函数不一定在联合变量上有极小值。

例如最小化 $x^2+2y^2$，约束 $x+y=1$。方程 $2x+\lambda=0,4y+\lambda=0,x+y=1$ 解得 $\lambda=-4/3,x=2/3,y=1/3$。目标严格凸、约束仿射，故唯一全局最小值为 2/3。

最小范数应用：X 列满秩且 n<d 时，最小化 $\frac12\|w\|^2$ 满足 $X^\top w=y$。驻点 $w+X\lambda=0$，代回得 $\lambda=-(X^\top X)^{-1}y$，所以 $w=X(X^\top X)^{-1}y$。
