---
title: 伪逆
aliases: [广义逆, Moore–Penrose 伪逆, Moore-Penrose 伪逆, 最小范数解, 欠定系统]
category: linear-algebra
summary: 把正奇异值取倒数，零奇异值仍填零。用伪逆乘右端，得到最小二乘解中范数最小的一个。
formula: |-
  A=U\Sigma V^\top,\qquad A^+=V\Sigma^+U^\top
source: S2 · PDF 第 91–92、110–112 页
---

换到奇异向量坐标，令 $z=V^\top x,\ c=U^\top b$，则 $\|Ax-b\|^2=\|\Sigma z-c\|^2$。正奇异值方向取 $z_i=c_i/\sigma_i$ 可消掉残差。零奇异值方向怎样选也不会改变残差，于是取 $z_i=0$ 使解范数最小。这就是 $x=A^+b$。

列满秩时 $A^+=(A^\top A)^{-1}A^\top$。行满秩时 $A^+=A^\top(AA^\top)^{-1}$。例如 $A=[1\ 1],\,b=2$，所有解满足 $x_1+x_2=2$，伪逆选 $(1,1)^\top$。两列平均分担常数可使 $x_1^2+x_2^2$ 最小。
