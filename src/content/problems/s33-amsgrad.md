---
title: "AMSGrad 保留历史最大统计量"
chapter: "3.3"
order: 327
source: "S3.3 · PDF 第 46 页"
summary: 从一次梯度尖峰出发，比对指数平均与历史最大值的分母。
basics: ["derivatives", "gradient-descent"]
---

## 题目

$\rho=0.9,v_0=\tilde v_0=0,g_1^2=10$，之后梯度为零。计算 EMA 与历史最大值。

## 解题过程

$v_1=0.9\cdot0+0.1\cdot10=1$；之后 $v_t=0.9v_{t-1}$，所以 $v_t=0.9^{t-1}$。由于它单调下降，$\tilde v_t=\max_{s\le t}v_s=1$。这仅比较分母；无动量更新在后续梯度为零时位移为零，不能把分母缩小误说成参数仍在移动。

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
