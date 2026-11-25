---
title: "矩阵幂"
aliases: ["矩阵的幂", "逆四次根", "逆平方根", "矩阵平方根", "Sylvester 公式"]
category: linear-algebra
summary: "对称正定矩阵先换到特征方向，再对特征值求幂。逆四次根缩小历史梯度较强的方向，不是逐元素开根。"
source: "S3.4 · PDF 第 12、29 页"
formula: |-
  A^p=Q\operatorname{diag}(\lambda_i^p)Q^\top
---

若 $A=Q\operatorname{diag}(\lambda_i)Q^\top\succ0$，则实数幂由特征值定义。作用于向量时，先用 $Q^\top$ 换基，再按 $\lambda_i^p$ 缩放，最后乘 $Q$ 换回。

例如 $A=\operatorname{diag}(16,81)$，$A^{-1/4}=\operatorname{diag}(1/2,1/3)$。非对角矩阵不能对每个元素直接求幂。负次幂需要正特征值；奇异半正定矩阵需加阻尼，或明确使用非零谱上的广义逆幂。

对两个不同特征值 $\lambda_+>\lambda_->0$ 的二阶对称矩阵，可以省去显式求特征向量：

$$h(A)=\frac{h(\lambda_+)(A-\lambda_-I)+h(\lambda_-)(\lambda_+I-A)}{\lambda_+-\lambda_-}.$$

取 $h(\lambda)=\lambda^{-1/4}$ 即可手算逆四次根。若特征值重合，对称性保证 $A=\lambda I$，直接用 $h(A)=h(\lambda)I$。
