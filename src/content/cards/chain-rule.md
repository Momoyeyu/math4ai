---
title: 链式法则
aliases: [复合函数求导, Jacobian, 雅可比矩阵]
---

沿每条路径相乘，再把不同路径的结果相加。若 $z=f(u(x),v(x))$，则
$$
\frac{dz}{dx}=
\frac{\partial f}{\partial u}\frac{du}{dx}
+\frac{\partial f}{\partial v}\frac{dv}{dx}.
$$
矩阵写法 $\nabla_x f=J_g^\top\nabla_g f$，其中 $g$ 是中间向量，$J_g$ 的行是输出、列是输入。先看维度再乘。
