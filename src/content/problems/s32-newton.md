---
title: "正定二次函数的 Newton 步"
chapter: "3.1–3.2"
order: 308
source: "S3.1–3.2 · PDF 第 30–31 页"
summary: 对局部二次模型求极小值，手算 Newton 为什么一步到达原点。
basics: ["derivatives", "gradient-descent"]
---

## 题目

$f=\frac12(x_1^2+16x_2^2)$，从 $(3,1.5)$ 出发求 Newton 步，并证明一般正定二次目标一步到最优点。

## 解题过程


当前点的模型为

$$
m_{\boldsymbol x}(\boldsymbol p)=f(\boldsymbol x)+\boldsymbol g^\top\boldsymbol p+\frac12\boldsymbol p^\top\boldsymbol H\boldsymbol p.
$$

若 $\boldsymbol H\succ0$，模型严格凸，有唯一极小点。求导得到

$$
\boxed{\boldsymbol H\boldsymbol p_N=-\boldsymbol g},\qquad
\boldsymbol x^+=\boldsymbol x+\boldsymbol p_N.
$$

形式上 $\boldsymbol p_N=-\boldsymbol H^{-1}\boldsymbol g$，因此 Newton 可以看成使用 $\boldsymbol P=\boldsymbol H^{-1}$、单位步长的预条件更新。沿特征向量 $\boldsymbol q_i$，

$$
\boldsymbol q_i^\top\boldsymbol p_N=-\frac{\boldsymbol q_i^\top\boldsymbol g}{\lambda_i}.
$$

陡方向的梯度除以大曲率，平缓方向除以小曲率，于是曲率尺度被抵消。

注意：Hessian **可逆**只保证方程有唯一解；Hessian **正定**才保证该解是二次模型的极小点。


对精确二次目标 $f(x)=f_\star+\frac12(x-x_\star)^\top H(x-x_\star)$，$\boldsymbol g=\boldsymbol H(\boldsymbol x-\boldsymbol x_\star)$，故

$$
\boldsymbol p_N=-(\boldsymbol x-\boldsymbol x_\star),\qquad\boldsymbol x^+=\boldsymbol x_\star.
$$

二次函数 $f(x)=\frac12(x_1^2+16x_2^2)$从 $(3,1.5)$ 出发，普通 GD 的第一步是 $(-0.3,-2.4)$，Newton 步为 $(-3,-1.5)$。一步到位依赖精确二次目标、正定 Hessian、精确求解与单位步长。

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
