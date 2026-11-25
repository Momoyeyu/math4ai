---
title: "下降引理"
aliases: ["充分下降", "光滑函数上界"]
category: "optimization"
summary: "把梯度变化上界转成函数值上界，进而证明小步长梯度下降确实降低损失。"
source: "S3.1–3.2 · PDF 第 10、18 页"
formula: |-
  f(x+p)\le f(x)+g^\top p+\frac L2\|p\|^2
---

沿线积分：$f(x+p)-f(x)-g^\top p=\int_0^1[\nabla f(x+tp)-g]^\top p\,dt$。用 Lipschitz 条件，积分不超过 $\int_0^1 Lt\|p\|^2dt=L\|p\|^2/2$。

代入 $p=-\eta g$ 得 $f(x^+)\le f(x)-\eta(1-L\eta/2)\|g\|^2$。非驻点且 $0<\eta<2/L$ 时严格下降；$\eta\le1/L$ 时下降至少 $\eta\|g\|^2/2$。这不需要凸性，也不单独保证全局最优。
