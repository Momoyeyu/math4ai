---
title: "KKT 条件"
aliases: ["KKT", "互补松弛", "不等式约束"]
category: optimization
summary: "不等式约束引入非负乘子，互补松弛记录哪些边界实际限制最优点。"
source: "高数基础"
formula: |-
  \mu_i\ge0,\quad g_i(x)\le0,\quad\mu_i g_i(x)=0
---

对 $\min f$，约束 $g_i\le0,h_j=0$，构造 $\mathcal L=f+\sum\mu_i g_i+\sum\lambda_jh_j$。KKT 包含驻点 $\nabla_x\mathcal L=0$、原始可行性、μ 非负、互补松弛。

例如 $\min x^2$ 满足 $x\ge1$，写 $g=1-x\le0$。方程 $2x-\mu=0,\mu(1-x)=0$。μ=0 会得不可行的 x=0，因此 x=1、μ=2。

规范条件下 KKT 是必要条件；凸问题中满足 KKT 足以全局最优，Slater 条件进一步保证最优点存在相应乘子。活动约束 g=0 不必有 μ>0。此条是课件等式约束的补充，而非 S2 明示考题。
