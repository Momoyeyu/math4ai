---
title: "Newton 的局部二次收敛"
aliases: ["二次收敛", "局部收敛"]
category: "optimization"
summary: "足够接近正定极小点时，Newton 的下一步误差被当前误差的平方控制。"
source: "S3.1–3.2 · PDF 第 32–33 页"
formula: |-
  \|e_{t+1}\|\le C\|e_t\|^2
---

条件：最优点梯度为零、Hessian 正定，附近 Hessian Lipschitz，起点足够近且线性系统精确求解。

令 $e=x-x_\star$，梯度积分式为 $g(x)=\int_0^1H(x_\star+se)e\,ds$。代入更新，得
$$e^+=H(x)^{-1}\int_0^1[H(x)-H(x_\star+se)]e\,ds.$$
若附近逆范数不超过 $K$、Hessian Lipschitz 常数为 $M$，则上界为 $KM\|e\|^2/2$。初值足够小可使迭代留在这个邻域。
