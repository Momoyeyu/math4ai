---
title: 奇异值分解
aliases: [SVD, 奇异值, 奇异向量]
category: linear-algebra
summary: 课件先求行内积矩阵的特征值，开平方得到奇异值。单位特征向量组成 U，再用非零奇异值求 V。
formula: |-
  A=U\Sigma V^\top,\quad AA^\top u_i=\sigma_i^2u_i
source: S1 · PDF 第 92–116 页
---

## 先求哪一边

$A=U\Sigma V^\top$ 把一个输入方向 $v_i$ 变成输出方向 $u_i$，长度乘 $\sigma_i$。课件对行数不少于列数的矩阵先求 $AA^\top$。把两个分解式相乘，利用 $V^\top V=I$。

$$
\begin{aligned}
AA^\top
&=U\Sigma V^\top V\Sigma^\top U^\top\\
&=U(\Sigma\Sigma^\top)U^\top.
\end{aligned}
$$

于是 $AA^\top$ 的单位特征向量给出 $U$ 的列，对应的非负特征值开平方得到奇异值。特征值按降序排，重根对应的列要相互正交。

## 怎样补出另一边

把 $A^\top=V\Sigma^\top U^\top$ 右乘 $u_i$。由于 $U^\top u_i=e_i$，就选出了第 $i$ 列。

$$
A^\top u_i=\sigma_i v_i,\qquad
v_i=\frac{A^\top u_i}{\sigma_i}\quad(\sigma_i>0).
$$

长度也能验算。$\|A^\top u_i\|_2^2=u_i^\top AA^\top u_i=\sigma_i^2$，除以 $\sigma_i$ 后长度恰为 1。若 $\sigma_i=0$，改用已有方向的正交补。列数更多时可先分解 $A^\top$，最后转置回来。

例如 $A=\operatorname{diag}(3,-2)$，$AA^\top=\operatorname{diag}(9,4)$。取 $u_1=e_1,u_2=e_2$，则 $\sigma_1=3,\sigma_2=2$。由 $A^\top e_2=-2e_2$ 得 $v_2=-e_2$。负号放进方向向量，奇异值始终非负。

## 保留多少列

完整分解保留两组正交基。紧凑分解只留所有正奇异值，仍精确等于原矩阵。若只留最大的 $k$ 项，丢掉的奇异值决定重构误差。

$$
\begin{aligned}
A_k&=\sum_{i=1}^k\sigma_i u_iv_i^\top,\\
\|A-A_k\|_F^2&=\sum_{i>k}\sigma_i^2.
\end{aligned}
$$
