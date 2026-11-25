---
title: "三元函数的 Hessian"
chapter: '2'
order: 20
source: 'S2 · PDF 第 24 页'
summary: "先列梯度，再逐项对每个变量求导。"
basics: [derivatives, linear-algebra]
---

## 题目

**例** 求如下多元函数的 Hessian 矩阵：

$$
f(x,y,z)=2x^2-xy-6xz-3z^2.
$$

## 解题过程

**解** 逐项求一阶偏导，得到

$$
\nabla f=\begin{bmatrix}4x-y-6z\\-x\\-6x-6z\end{bmatrix}.
$$

再对梯度各分量分别求偏导：

$$
\boldsymbol H=\begin{bmatrix}4&-1&-6\\-1&0&0\\-6&0&-6\end{bmatrix}.
$$

交叉项 $-xy$ 给出 $H_{12}=H_{21}=-1$，$-6xz$ 给出 $H_{13}=H_{31}=-6$；没有 $y^2$ 项，所以 $H_{22}=0$。本例与 S2 第 24 页一致。矩阵对称且不依赖位置，这是二次函数的特点。

---

## 考场自查

检查梯度是列向量；Hessian 对称。若题目要求分类，不能只写“梯度为零”。
