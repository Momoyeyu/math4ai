---
title: "等式约束下的二次函数极小值"
chapter: '2'
order: 100
source: 'S2 · PDF 第 108–109 页'
summary: "把等式约束加入拉格朗日函数，联立三个驻点方程。"
basics: [derivatives, linear-algebra]
---

## 题目

求 $\min(x^2+2y^2)$，满足 $x+y=1$。

## 解题过程

**例**：求解约束极值问题

$$
\begin{aligned}
\min_{x,y} \; f = x^2 + 2y^2 \\
\text{s.t.}\quad x + y = 1.
\end{aligned}
$$

**解**：先判断问题类型。

**（1）目标函数凸性**：$f$ 的 Hessian 矩阵为

$$
\nabla^2 f = \begin{bmatrix} \frac{\partial^2 f}{\partial x^2} & \frac{\partial^2 f}{\partial x\,\partial y} \\[4pt] \frac{\partial^2 f}{\partial y\,\partial x} & \frac{\partial^2 f}{\partial y^2} \end{bmatrix} = \begin{bmatrix} 2 & 0 \\ 0 & 4 \end{bmatrix},
$$

对角元全正，是正定矩阵 $\Rightarrow$ $f$ 是严格凸函数。

**（2）可行域凸性**：约束 $x + y = 1$ 是线性等式约束，可行域是一条直线，即仿射子空间，为凸集。

因此满足约束及拉格朗日驻点条件的解就是全局最优解；严格凸性进一步保证唯一。

**构造拉格朗日函数**：

$$
\mathcal{L}(x, y, \lambda) = x^2 + 2y^2 + \lambda(x + y - 1).
$$

**对各变量求偏导并令其为零**：

$$
\begin{aligned}
\frac{\partial \mathcal{L}}{\partial x} = 2x + \lambda = 0, \qquad \frac{\partial \mathcal{L}}{\partial y} = 4y + \lambda = 0, \\
\frac{\partial \mathcal{L}}{\partial \lambda} = x + y - 1 = 0.
\end{aligned}
$$

**解方程组**：由前两式 $x = -\frac{\lambda}{2}$，$y = -\frac{\lambda}{4}$，代入约束 $x + y = 1$：

$$
-\frac{\lambda}{2} - \frac{\lambda}{4} = -\frac{3\lambda}{4} = 1 \;\Rightarrow\; \lambda = -\frac{4}{3},
$$

回代得

$$
x = \frac{2}{3}, \qquad y = \frac{1}{3}.
$$

最优值为 $f^\star = \frac{4}{9} + 2\cdot\frac{1}{9} = \frac{2}{3}$。几何检验：椭圆族 $x^2+2y^2=c$ 随 $c$ 增大向外扩张，与直线 $x+y=1$ 首次相切的点即所求；切点处两梯度平行，与乘数法一致。

---

## 考场自查

乘子符号随拉氏函数约定而变，解点不变；最后代回约束并计算最优值。
