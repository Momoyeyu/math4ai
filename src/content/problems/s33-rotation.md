---
title: "Adam 首步不具旋转不变性"
chapter: "3.3"
order: 324
source: "S3.3 · PDF 第 25 页"
summary: 把同一个梯度换到旋转坐标里算 Adam 首步，再换回去比较。
basics: ["derivatives", "gradient-descent"]
---

## 题目

$g_x=(2,1),R=\frac1{\sqrt2}\begin{bmatrix}1&-1\\1&1\end{bmatrix},x=Ry$。零初始化 Adam，$\eta=1,\epsilon=0$，比较直接更新与旋转后映回的方向。

## 解题过程

首步修正后 $\hat m=g,\hat v=g^2$，因此直接位移为 $-\operatorname{sign}(g_x)=(-1,-1)$。链式法则给出 $g_y=R^\top g_x=(3,-1)/\sqrt2$，故 $\Delta y=(-1,1)$，映回 $\Delta x=R\Delta y=(-\sqrt2,0)$。两者内积为 $\sqrt2$，范数均为 $\sqrt2$，所以夹角余弦为 $1/\sqrt2$，夹角为 $45^\circ$。

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
