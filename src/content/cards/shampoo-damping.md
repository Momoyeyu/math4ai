---
title: "Shampoo 阻尼"
aliases: ["逆根阻尼", "Shampoo damping"]
category: optimization
summary: "求逆根前给统计矩阵加正数倍单位阵，避免接近零的特征值被过度放大。固定阻尼也会改变缩放不变性。"
source: "S3.4 · PDF 第 19、26、31 页"
formula: |-
  P_L=(\widehat L+\epsilon I)^{-1/4}
---

对半正定 $\widehat L$，加入 $\epsilon>0$ 后所有特征值严格为正。每个方向的缩放为 $(\lambda+\epsilon)^{-1/4}$，最多为 $\epsilon^{-1/4}$。

工程版本常先对从零初始化的 EMA 做偏差修正 $\widehat L_t=L_t/(1-\beta_2^t)$，再加阻尼；原始累计版本则从 $L_0=\epsilon I$ 开始。不要无说明混用这两种约定。

无阻尼且逆根有定义时，把所有历史梯度乘 $c>0$，两侧统计各乘 $c^2$，逆根各产生 $c^{-1/2}$，更新量不变。固定阻尼会破坏这一抵消；同时把阻尼乘 $c^2$ 才恢复对应尺度。
