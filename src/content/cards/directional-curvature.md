---
title: 方向曲率
aliases: [方向二阶导数, 方向二阶导]
category: calculus
summary: 沿单位方向走，把多元函数变成一元函数。其二阶导就是这个方向的局部曲率。
formula: |-
  \phi(t)=f(x+tv),\qquad \phi''(0)=v^\top\nabla^2 f(x)v
source: S3.1–3.2 · PDF 第 22–26 页
---

链式法则给 $\phi'(t)=\nabla f(x+tv)^\top v$，再求导得 $\phi''(t)=v^\top\nabla^2 f(x+tv)v$。用单位向量是因为放大 $v$ 会按平方放大二阶导，不能直接拿不同长度的向量作比较。

若 $H=\operatorname{diag}(1,16)$，沿两个坐标轴的曲率分别为 $1,16$，而沿 $(1,1)^\top/\sqrt2$ 时为 $(1+16)/2=8.5$。
