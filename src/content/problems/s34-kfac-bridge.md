---
title: '从单层外积到 K-FAC：为什么不是 Shampoo'
chapter: '3.4'
order: 12
difficulty: 4
source: 'S3.4 · PDF 第 6–8 页（课件例解改编）'
summary: '先对一个权重求导，把梯度第 i 行第 j 列写成反传量乘输入。'
shortTitle: 从单层外积到 K-FAC
basics: [linear-algebra, gradient-descent]
---

## 题目

线性层 $z=Wa$，$a\in\mathbb R^n,\delta=\nabla_z\ell\in\mathbb R^m$。推导单样本梯度、K-FAC 层块与双侧求解，并比较 Shampoo 的左右统计量。

## 解题过程

### 1. 从单个权重求导得到外积

$a$ 是输入列向量，$z$ 是输出列向量，$\delta_i=\partial\ell/\partial z_i$ 表示损失对第 $i$ 个输出的敏感程度。因为 $z_i=\sum_jW_{ij}a_j$，改变 $W_{ij}$ 只会让 $z_i$ 按 $a_j$ 的比例变化。

链式法则给出 $\partial\ell/\partial W_{ij}=\delta_i a_j$，故 $G=\delta a^\top$。按列堆叠时 $\operatorname{vec}(G)=a\otimes\delta$，层 Fisher 块为

$$
\begin{aligned}
F_{\rm layer}&=E[aa^\top\otimes\delta\delta^\top]\\
&\approx E[aa^\top]\otimes E[\delta\delta^\top]\\
&=A\otimes S.
\end{aligned}
$$

### 2. 区分精确外积与统计近似

$E$ 表示按指定分布求平均。Fisher 衡量参数小幅变化使预测分布改变多少，其局部代价为 $\tfrac12d^\top Fd$。$A$ 是 $n\times n$ 输入统计，$S$ 是 $m\times m$ 输出反传统计，大层块大小为 $mn\times mn$。

Fisher 的标签期望按模型输出分布取。这里近似将联合二阶矩拆成两个期望的乘积，独立性是充分条件，而非恒等式。利用 vec 恒等式，

$$
(A\otimes S)\operatorname{vec}(U)=\operatorname{vec}(G)\iff SUA=G.
$$

若 $S,A$ 正定，则 $U=S^{-1}GA^{-1}$，更新为 $W^+=W-\eta U$。

### 3. 比较 Shampoo 统计了什么

另一方面，同一个单样本梯度的 Gram 为

$$
GG^\top=\delta a^\top a\delta^\top=\|a\|_2^2\delta\delta^\top,
$$

$$
G^\top G=a\delta^\top\delta a^\top=\|\delta\|_2^2aa^\top.
$$

Shampoo 累计的是这两个带额外范数权重的梯度 Gram，使用逆四次根；K-FAC 估计激活与反传信号的因子，并使用逆矩阵。二者都双侧变换，但统计对象与幂次不同。

## 考场自查

补充外积自测：$a=(1,2)^\top,\delta=(3,4)^\top$，则 $G=\begin{bmatrix}3&6\\4&8\end{bmatrix}$，$GG^\top=\begin{bmatrix}45&60\\60&80\end{bmatrix}=5\delta\delta^\top$；$G^\top G=\begin{bmatrix}25&50\\50&100\end{bmatrix}=25aa^\top$。额外系数5和25说明梯度 Gram 与 K-FAC 因子并不相同。求更新时 $G$ 通常指平均数据梯度；推导外积时它指单样本梯度，不要将二者混淆。
