---
title: "SOAP"
aliases: ["Shampoo with Adam in the Preconditioner basis"]
category: optimization
summary: "使用 Shampoo 左右统计量的特征基，把梯度换到该坐标系，再逐元素执行 Adam。基的选择与基内更新是两件事。"
source: "S3.4 · PDF 第 24 页"
---

若 $L=Q_L\Lambda_LQ_L^\top,R=Q_R\Lambda_RQ_R^\top$，先把梯度写成 $\widetilde G=Q_L^\top GQ_R$。在该坐标系内计算逐元素 Adam 更新，再乘 $Q_L$ 与 $Q_R^\top$ 映回。

这与直接计算 $L^{-1/4}GR^{-1/4}$ 不同：Shampoo 由特征值决定双侧缩放，SOAP 在选定的基里维护逐坐标自适应统计。课件仅作方法对照，未指定完整状态迁移和刷新算法。
