---
title: "强凸性"
aliases: ["强凸函数", "mu强凸"]
category: "optimization"
summary: "函数处处高于切平面加一个统一的二次碗，提供正的最小弯曲程度与唯一最优点。"
source: "S3.3 · PDF 第 56 页"
formula: |-
  f(y)\ge f(x)+\nabla f(x)^\top(y-x)+\frac\mu2\|y-x\|^2
---

参数 $\mu>0$。丢掉非负二次项便得到凸性的一阶判别；二阶连续可微时等价于 Hessian 处处不小于 $\mu I$。

对固定 $x$，右边关于 $y$ 的最小值为 $f(x)-\|\nabla f(x)\|^2/(2\mu)$，在 $y=x-\nabla f(x)/\mu$ 取到。与 $f(x_\star)$ 比较，得到梯度平方控制最优值差的关键不等式。

正定二次目标的最大强凸参数是最小特征值。
