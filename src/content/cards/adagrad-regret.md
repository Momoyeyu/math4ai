---
title: "AdaGrad 的遗憾界证明"
aliases: ["AdaGrad收敛", "时变度量", "望远镜求和"]
category: "optimization"
summary: "把单步损失差写成距离差与梯度能量，再利用度量单调性控制求和。"
source: "S3.3 · PDF 第 8–9、34–36 页"
formula: |-
  R_T(u)\le\sqrt2D\sum_i\sqrt{\delta^2+\sum_{t=1}^Tg_{t,i}^2}
---

令 $s_{t,i}=\sqrt{\delta^2+\sum_{k\le t}g_{k,i}^2}$、$A_t=\operatorname{diag}(s_{t,i})$，可行域每坐标直径至多 $D$。

距离差求和因 $A_t$ 改变，额外出现 $\sum_{t\ge2}(x_t-u)^\top(A_t-A_{t-1})(x_t-u)$。利用单调性与直径界，总距离项不超过 $D^2\sum_i s_{T,i}$。

又 $g_{t,i}^2/s_{t,i}\le2(s_{t,i}-s_{t-1,i})$，得到梯度项总和至多 $2\sum_i(s_{T,i}-\delta)$。合并后取 $\eta=D/\sqrt2$ 即得展示界。假设凸损失与加权投影；不能直接当作 Adam 非凸训练定理。
