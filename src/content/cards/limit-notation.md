---
title: 极限与阶数记号
aliases: [小 o, 小o, 大 O, 大O, 渐近阶, 无穷小]
category: calculus
summary: 小 o 表示误差比参照量更高阶，除过去趋于零。大 O 表示误差可由参照量的常数倍控制。
formula: |-
  r(h)=o(h^2)\quad\Longleftrightarrow\quad \lim_{h\to0}\frac{r(h)}{h^2}=0
source: 高数基础 · Taylor 展开与数值迭代
---

看 $h\to0$。例如 $h^3/h^2=h\to0$，所以 $h^3=o(h^2)$。同时在 $|h|\le1$ 时，$|h^3|\le h^2$，因此也可写 $h^3=O(h^2)$。$h^2$ 本身是 $O(h^2)$，因为比值为 1，却不是 $o(h^2)$。

Taylor 二阶公式的余项写成 $o(h^2)$ 时，表示随着步子缩小，忽略余项相对于二次量越来越小。写 $O(h^3)$ 则给出了更具体的上界。
