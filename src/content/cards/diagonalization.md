---
title: 相似对角化
aliases: [相似变换, 相似矩阵, 对角化, 特征值分解, 特征分解, EVD, 谱分解]
category: linear-algebra
summary: 把一组独立的特征向量作为列就能对角化。实对称矩阵可选单位正交的特征向量。
formula: |-
  AP=P\Lambda\ \Longrightarrow\ P^{-1}AP=\Lambda
source: S1 · PDF 第 64–74、84–90 页
---

若 $C$ 的列是新基底，$x=Cv$ 把新坐标 $v$ 变回原坐标。作用 $A$ 后再换回新坐标得到 $C^{-1}ACv$，因此新矩阵是 $B=C^{-1}AC$。$Bv=\lambda v$ 时，$A(Cv)=\lambda(Cv)$。

若有 $n$ 个线性无关的特征向量，按列排成可逆 $P$。把等式 $Av_i=\lambda_i v_i$ 并成 $AP=P\Lambda$，就得到对角化公式。重根要比较解空间维数与它的重复次数。实对称矩阵可取 $P^\top P=I$，写成 $A=P\Lambda P^\top$。
