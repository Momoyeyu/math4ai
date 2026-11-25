---
title: "梯度支配不等式"
aliases: ["PL不等式", "Polyak–Łojasiewicz不等式"]
category: "optimization"
summary: "用梯度大小控制尚未消除的函数误差；结合下降引理可推出线性收敛。"
source: "S3.3 · PDF 第 56 页"
formula: |-
  \frac12\|\nabla f(x)\|^2\ge\mu(f(x)-f_\star)
---

强凸性通过最小化其二次下界推出这一不等式。若同时 $L$-光滑，取 $\eta=1/L$，则
$$f(x_{t+1})-f_\star\le(1-\mu/L)[f(x_t)-f_\star].$$
递推后得到 $(1-\mu/L)^t$ 倍初始函数误差。“线性收敛”指按固定比例缩小，不是误差随次数做直线下降。

PL 条件本身比强凸性弱，不能反过来据它断言函数强凸。
