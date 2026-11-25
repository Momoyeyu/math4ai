---
title: 正定
aliases: [半正定, 负定, 半负定, 正定性, 正定矩阵, Sylvester 判据, 顺序主子式]
category: linear-algebra
summary: 实对称矩阵的特征值全正就是正定。全非负就是半正定，允许有零特征值。
formula: |-
  A\succ0\iff x^\top Ax>0\quad(x\ne0)
source: S1 · PDF 第 78–81 页
---

对实对称矩阵 $A$，**正定**指任意非零 $x$ 都有 $x^\top Ax>0$，等价于所有特征值为正。**半正定**将 $>$ 改为 $\ge$，所以允许零特征值。负定和半负定分别把符号换成 $<$ 和 $\le$。

二阶实对称矩阵可直接判正定：
$$
A=\begin{bmatrix}a&b\\b&c\end{bmatrix},\qquad
A\succ0\iff a>0,\ ac-b^2>0.
$$


## 高阶如何从行列式判断

对实对称矩阵，Sylvester 判据要求左上角 $1\times1,2\times2,\ldots,n\times n$ 的行列式全部为正。直观上，消元分解 $A=LDL^\top$ 时，第 $k$ 个对角主元等于相邻两个顺序主子式的比值。主元全正意味着二次型经可逆换元后是正系数平方和。半正定不能只把这些大于零改成大于等于零。
