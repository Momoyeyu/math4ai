---
title: "Jacobian 矩阵"
aliases: ["Jacobian", "雅可比矩阵", "Jacobian 矩阵"]
category: calculus
summary: "把向量函数局部近似成矩阵乘法；行对应输出，列对应输入。"
source: "S2 · PDF 第 43–50 页"
formula: |-
  J_{g\circ f}(x)=J_g(f(x))J_f(x)
---

对 $f:\mathbb R^n\to\mathbb R^m$，定义 $J_{ij}=\partial f_i/\partial x_j$，故 J 为 $m\times n$，且 $f(x+h)\approx f(x)+Jh$。

例如 $f(x,y)=(x+y,xy)^\top$，$J=\begin{bmatrix}1&1\\y&x\end{bmatrix}$。在 $(1,2)$，微小输入 $(a,b)$ 对应输出变化约 $(a+b,2a+b)$。

标量损失的链式法则为 $\nabla_x L=J_f^\top\nabla_fL$。课件分母布局 $\partial f/\partial x$ 是上述 J 的转置，先检查形状。若 f 连续可微且方形 J 在一点可逆，局部逆存在，且 $J_{f^{-1}}(f(x))=J_f(x)^{-1}$。
