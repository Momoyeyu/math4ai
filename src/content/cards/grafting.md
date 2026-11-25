---
title: "步长嫁接"
aliases: ["Grafting", "grafting", "嫁接"]
category: optimization
summary: "保留 Shampoo 的方向，将其 Frobenius 范数调整为基准优化器的更新范数。这样可以借用已有步长尺度。"
source: "S3.4 · PDF 第 20 页"
formula: |-
  \widetilde U_t=\frac{\|D_t\|_F}{\|U_t\|_F}U_t
---

$U_t$ 是 Shampoo 计算的修正量，$D_t$ 是同一步基准优化器（如 Adam 或 AdaGrad）的修正量。若 $U_t\ne0$，正比例缩放保留方向，同时 $\|\widetilde U_t\|_F=\|D_t\|_F$，随后更新 $W\leftarrow W-\eta\widetilde U_t$。

它只匹配整体长度，不会把方向改成 Adam。若 $U_t=0$，必须约定跳过或回退等分支，不能直接相除；若 $D_t=0$，结果为零。
