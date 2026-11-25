---
title: 矩阵范数
aliases: [谱范数, 矩阵二范数, 矩阵 2-范数, Frobenius 范数, F-范数, 弗罗贝尼乌斯范数, 诱导范数]
category: linear-algebra
summary: 谱范数等于最大奇异值，衡量最强伸长。Frobenius 范数把每个元素平方后求和开根。
formula: |-
  \|A\|_2=\sigma_{\max},\qquad \|A\|_F^2=\sum_{ij}|a_{ij}|^2
source: S1 · PDF 第 41–42、118–120 页
---

诱导二范数定义为 $\max_{\|x\|_2=1}\|Ax\|_2$。平方后得到 $\max_{\|x\|_2=1}x^\top A^\top Ax$，最大值是 $A^\top A$ 的最大特征值，所以开根后是最大奇异值。

Frobenius 范数平方等于 $\operatorname{tr}(A^\top A)=\sum_i\sigma_i^2$。例如 $A=\operatorname{diag}(3,4)$，谱范数为 $4$，Frobenius 范数为 $5$。二者一般不相等。
