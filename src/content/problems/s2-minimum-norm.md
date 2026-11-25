---
title: "欠定系统的最小范数解"
chapter: '2'
order: 110
source: 'S2 · PDF 第 110–112 页'
summary: "用约束驻点方程化成线性方程或特征方程。"
basics: [linear-algebra, derivatives]
---

## 题目

设 $X\in\mathbb R^{d\times n}$，$n<d$ 且列满秩。求满足 $X^\top w=y$ 的最小欧氏范数解。

## 解题过程

当 $n < d$ 时，$\boldsymbol{X}$ 的行数大于列数，方程组 $\boldsymbol{X}^{\top}\boldsymbol{w} = \boldsymbol{y}$ 中方程有 $n$ 个、未知数有 $d$ 个，方程少于未知数。由线性方程组理论：若 $\boldsymbol{X}$ **列满秩**，即 $\operatorname{rank}(\boldsymbol{X}) = n$、$\boldsymbol{X}^{\top}$ 行满秩，则 $\boldsymbol{X}^{\top}\boldsymbol{w} = \boldsymbol{y}$ 的解**存在但不唯一**——有无穷多个线性函数都能**完美**拟合这些点，因为欠定系统的解空间有 $d - n$ 个自由度。

> **❓ 无穷多个完美解中，选哪一个**

受 $L_2$ 正则化"鼓励参数在原点附近"这一想法的启发，一个自然的选择是：**选欧氏范数最小的那个**。这是在当前参数坐标下的一种选择准则；特征缩放会改变它，最小范数本身不保证对数据扰动最稳定。即求解

$$
\begin{aligned}
\min_{\boldsymbol{w} \in \mathbb{R}^d} \; \frac{1}{2}\|\boldsymbol{w}\|_2^2 \\
\text{s.t.}\quad \boldsymbol{X}^{\top}\boldsymbol{w} = \boldsymbol{y}.
\end{aligned}
$$

这是带 $n$ 个线性等式约束的凸优化问题：目标 $\frac12\|\boldsymbol{w}\|_2^2$ 的 Hessian 为 $\boldsymbol{I}$，正定严格凸；约束线性。构造拉格朗日函数：

$$
\mathcal{L}(\boldsymbol{w}, \boldsymbol{\lambda}) = \frac{1}{2}\|\boldsymbol{w}\|_2^2 - \boldsymbol{\lambda}^{\top}\big(\boldsymbol{X}^{\top}\boldsymbol{w} - \boldsymbol{y}\big),
$$

其中 $\boldsymbol{\lambda} \in \mathbb{R}^n$ 是乘子向量，每个等式约束配一个乘子；这里写成减号只是乘子符号约定，无本质差别。对 $\boldsymbol{w}$ 求梯度：

$$
\frac{\partial \mathcal{L}}{\partial \boldsymbol{w}} = \boldsymbol{w} - \boldsymbol{X}\boldsymbol{\lambda} = \boldsymbol{0} \quad\Longrightarrow\quad \boldsymbol{w} = \boldsymbol{X}\boldsymbol{\lambda}.
$$

这一步有个漂亮的几何解读：$\boldsymbol{w} = \boldsymbol{X}\boldsymbol{\lambda}$ 说明**最优解必在 $\boldsymbol{X}$ 的列空间中**，即最优解是各样本 $\boldsymbol{x}_i$ 的线性组合——这正是"表示定理（representer theorem）"的雏形，核方法的理论基石。

把 $\boldsymbol{w} = \boldsymbol{X}\boldsymbol{\lambda}$ 代回约束 $\boldsymbol{X}^{\top}\boldsymbol{w} = \boldsymbol{y}$：

$$
\boldsymbol{X}^{\top}\boldsymbol{X}\boldsymbol{\lambda} = \boldsymbol{y}.
$$

$\boldsymbol{X}^{\top}\boldsymbol{X} \in \mathbb{R}^{n\times n}$：因 $\boldsymbol{X}$ 列满秩，它正定可逆——$\boldsymbol{v}^{\top}\boldsymbol{X}^{\top}\boldsymbol{X}\boldsymbol{v} = \|\boldsymbol{X}\boldsymbol{v}\|_2^2 > 0$——故

$$
\boldsymbol{\lambda} = \big(\boldsymbol{X}^{\top}\boldsymbol{X}\big)^{-1}\boldsymbol{y}.
$$

回代 $\boldsymbol{w} = \boldsymbol{X}\boldsymbol{\lambda}$：

$$
\boxed{\;\boldsymbol{w}^\star = \boldsymbol{X}\big(\boldsymbol{X}^{\top}\boldsymbol{X}\big)^{-1}\boldsymbol{y}\;}
$$

由于原问题是凸优化，这就是全局最小值点。注意它和最小二乘解 $(\boldsymbol{X}\boldsymbol{X}^{\top})^{-1}\boldsymbol{X}\boldsymbol{y}$ 在形式上高度对称。

**统一的观点**：对 $\boldsymbol{X} \in \mathbb{R}^{d\times n}$，

- 当 $n<d$ 且 $\boldsymbol{X}$ 列满秩时，$\boldsymbol{X}^{\top}\boldsymbol{w}=\boldsymbol{y}$ 欠定，最小范数解 $\boldsymbol{w} = \boldsymbol{X}(\boldsymbol{X}^{\top}\boldsymbol{X})^{-1}\boldsymbol{y}$；
- $\boldsymbol{X}$ 行满秩时，最小二乘解 $\boldsymbol{w} = (\boldsymbol{X}\boldsymbol{X}^{\top})^{-1}\boldsymbol{X}\boldsymbol{y}$。

两者都是某个矩阵的伪逆在起作用：行满秩时 $\boldsymbol{X}^{\dagger} = \boldsymbol{X}^{\top}(\boldsymbol{X}\boldsymbol{X}^{\top})^{-1}$，列满秩时 $\boldsymbol{X}^{\dagger} = (\boldsymbol{X}^{\top}\boldsymbol{X})^{-1}\boldsymbol{X}^{\top}$。**最小二乘解 = 伪逆给出最小残差解；欠定最小范数解 = 伪逆给出最小范数解**——伪逆同时编码了这两种"最优"。

## 考场自查

最小范数公式要求列满秩；PCA 取最大特征值方向，单位球面不是凸集。
