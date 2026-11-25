---
title: "Newton–CG"
aliases: ["Hessian向量积", "HVP", "共轭梯度法"]
category: "optimization"
summary: "只计算 Hessian 乘向量，用迭代法求解 Newton 系统，避免存储完整二阶矩阵。"
source: "S3.1–3.2 · PDF 第 40 页"
formula: |-
  Hv=\nabla_x[\nabla f(x)^\top v]
---

向量 $v$ 必须固定、不随 $x$ 变化。先将梯度与它内积成标量，再求导即得 Hessian–向量积。

共轭梯度法针对对称正定线性系统，只需要矩阵乘向量。修正系统 $Bp=-g$ 的乘积为 $Hv+\lambda v$。迭代次数受条件数和精度影响；近似求解需控制残差或检查 $g^\top p<0$，不定系统不能直接沿用正定保证。
