---
title: "Shampoo"
aliases: ["原始 Shampoo", "Distributed Shampoo"]
category: optimization
summary: "用历史梯度的行、列 Gram 矩阵，从两侧修正矩阵梯度。它保留部分坐标耦合，同时避免存储完整参数空间大矩阵。"
source: "S3.4 · PDF 第 8–9、11、15 页"
formula: |-
  U_t=L_t^{-1/4}G_tR_t^{-1/4}
---

对 $m\times n$ 参数，初始化 $L_0=\epsilon I_m,R_0=\epsilon I_n$，每步累计

$$L_t=L_{t-1}+G_tG_t^\top,\qquad R_t=R_{t-1}+G_t^\top G_t,$$

再计算 $U_t=L_t^{-1/4}G_tR_t^{-1/4}$，更新 $W_{t+1}=W_t-\eta_tU_t$。左因子混合行，右因子混合列。统计量来自梯度，不是直接计算 Hessian 或 Fisher。

标量时两侧统计都为 $s_t=\epsilon+\sum g_s^2$，两次 $-1/4$ 合成 $g_t/\sqrt{s_t}$，恢复 AdaGrad。两侧都用 $-1/2$ 则会过度归一化为 $g_t/s_t$。

非零梯度且两因子正定时，$\langle G_t,U_t\rangle_F=\|L_t^{-1/8}G_tR_t^{-1/8}\|_F^2>0$，所以 $-U_t$ 为下降方向，但损失是否下降仍依赖步长。工程版本还可能加入 EMA、分块、嫁接和缓存逆根，须与原始累计版本区分。
