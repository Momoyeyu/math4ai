---
title: "可微与全微分"
aliases: ["可微", "全微分", "微分"]
category: calculus
summary: "可微表示局部变化能由同一个线性式逼近，比偏导存在更强。"
source: "高数基础"
formula: |-
  df=\nabla f(x)^\top dx
---

可微的定义是

$$f(x+h)=f(x)+g^\top h+o(\|h\|),$$

其中余项除以 $\|h\|$ 后趋于零，此时 $g=\nabla f(x)$。偏导在邻域连续是可微的充分条件。

对 $f(x,y)=xy$，增量为 $y\Delta x+x\Delta y+\Delta x\Delta y$。最后一项是二阶小量，因此 $df=y\,dx+x\,dy$。微分舍去小量后是线性式，不是有限增量的精确等式。
