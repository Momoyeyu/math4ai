---
title: "向量化"
aliases: ["vec", "按列堆叠", "按列向量化"]
category: linear-algebra
summary: "向量化把矩阵的各列依次堆成一个长向量。固定堆叠顺序后，双侧乘法可以准确转成 Kronecker 矩阵乘法。"
source: "S3.4 · PDF 第 7、28 页"
formula: |-
  \operatorname{vec}(AGB)=(B^\top\otimes A)\operatorname{vec}(G)
---

例如 $G=\begin{bmatrix}1&2\\3&4\end{bmatrix}$，按列堆叠为 $(1,3,2,4)^\top$。若 $G$ 有 $m$ 行，$G_{ij}$ 位于向量的 $i+(j-1)m$ 项。

恒等式来自 $(AGB)_{ij}=\sum_{k,\ell}A_{ik}G_{k\ell}B_{\ell j}$；Kronecker 矩阵的相应元素恰为 $B_{\ell j}A_{ik}$。

当 $B$ 对称时转置可省略，但不能因此记错一般式。按行堆叠会改变因子顺序；向量化本身没有引入近似。
