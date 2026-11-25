---
title: "矩阵分块"
aliases: ["Blocking", "blocking", "Shampoo 分块"]
category: optimization
summary: "把大参数矩阵切成小块，每块独立维护左右因子。块越小，逆根计算越便宜，但跨块相关性也会丢失。"
source: "S3.4 · PDF 第 18、26、31 页"
formula: |-
  N_{\rm blocks}=mn/b^2,\qquad N_{\rm stats}=2mn
---

若块边长 $b$ 整除 $m,n$，每块有两个 $b\times b$ 统计矩阵，全部统计元素数为 $(mn/b^2)\cdot2b^2=2mn$。一次全体分解成本约为 $(mn/b^2)O(b^3)=O(mnb)$。

课件中 $1024\times2048$ 矩阵按 $256\times256$ 切分：$4\cdot8=32$ 块，共 $32\cdot2\cdot256^2=4194304$ 个 FP32 数，合16 MiB。

该容量仅指统计矩阵，参数、梯度、动量和缓存另计。边缘不能整除时应按实际块形状分别计算。
