---
title: "K-FAC"
aliases: ["Kronecker-factored Approximate Curvature", "KFAC"]
category: optimization
summary: "K-FAC 用激活与反传信号的两个小矩阵近似一层的 Fisher 块，再从两侧求解梯度修正。它与 Shampoo 的统计来源和幂次不同。"
source: "S3.4 · PDF 第 6–8 页"
formula: |-
  F_{\rm layer}\approx A\otimes S,\qquad U=S^{-1}GA^{-1}
---

线性层 $z=Wa$ 的单样本梯度为 $\nabla_W\ell=\delta a^\top$，其中 $\delta=\nabla_z\ell$。按列向量化后，精确层块为 $E[aa^\top\otimes\delta\delta^\top]$。K-FAC 近似将它写成 $A\otimes S$，其中 $A=E[aa^\top],S=E[\delta\delta^\top]$。

Fisher 的输出标签期望由当前模型分布定义；两个期望的乘积是一种近似，并非一般恒等式。求解 $(A\otimes S)\operatorname{vec}(U)=\operatorname{vec}(G)$ 等价于 $SUA=G$，正定时可先解 $SY=G$，再解 $AU^\top=Y^\top$，无需形成大矩阵。

Shampoo 则使用梯度 Gram。即使单样本 $G=\delta a^\top$，也有 $GG^\top=\|a\|^2\delta\delta^\top$，多了范数权重；因此不能把两种统计视为同一个东西。
