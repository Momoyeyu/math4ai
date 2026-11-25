---
title: "零特征值为什么不能判定极值"
chapter: "3.1–3.2"
order: 310
source: "S3.1–3.2 · PDF 第 35 页"
summary: 构造两条截线，判断 Hessian 有零特征值时的驻点。
basics: ["derivatives", "gradient-descent"]
---

## 题目

比较 $f_\pm(x)=\pm x_1^4/4+x_2^2/2$ 在原点的梯度、Hessian 与驻点类型。

## 解题过程

梯度分别是 $(\pm x_1^3,x_2)$，Hessian 为 $\operatorname{diag}(\pm3x_1^2,1)$。原点两者梯度均为零，Hessian 均为 $\operatorname{diag}(0,1)$。$f_+$ 对任意非零点严格大于零，因此是严格极小；$f_-$ 沿 $x_2=0$ 为负，沿 $x_1=0$ 为正，因此原点是鞍点。半正定不能替代正定的充分判别。

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
