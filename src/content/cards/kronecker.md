---
title: "Kronecker 积"
aliases: ["Kronecker", "克罗内克积", "张量积矩阵"]
category: linear-algebra
summary: "将一个矩阵的每个元素替换为它乘另一个矩阵，形成分块大矩阵。它把双侧矩阵变换写成一次向量变换。"
source: "S3.4 · PDF 第 7、15、28 页"
formula: |-
  A\otimes B=[a_{ij}B]_{ij}
---

若 $A$ 为 $r\times s$、$B$ 为 $m\times n$，则 $A\otimes B$ 为 $rm\times sn$。例如 $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$ 时，$A\otimes B=\begin{bmatrix}B&2B\\3B&4B\end{bmatrix}$。

维度允许时，$(A\otimes B)(C\otimes D)=AC\otimes BD$。可逆时 $(A\otimes B)^{-1}=A^{-1}\otimes B^{-1}$。正定因子的 Kronecker 积也正定，其特征值为两因子特征值的所有乘积。

Shampoo 隐式使用 $R^{-1/4}\otimes L^{-1/4}$，实际仍算双侧乘法；公式不要求把大矩阵存下来。因子顺序一般不能交换。
