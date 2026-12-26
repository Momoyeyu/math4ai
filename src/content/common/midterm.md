---
title: 期中练习的六组考点
order: 1
summary: 按题号查第一步、关键公式和验算方法。
---

下面沿用期中练习的题号。题库里配的是同一考点的练习，具体数据以各自的题干为准。

<h2 id="q1">第 1 题　相似变换与矩阵幂</h2>

拿到几条 $A\alpha_i$ 的等式，先令 $C=[\alpha_1,\alpha_2,\alpha_3]$。右边的系数竖着抄成 $B$ 的第 $i$ 列，缺的项填零。

$$
AC=CB\quad\Rightarrow\quad B=C^{-1}AC.
$$

若 $B$ 是三角矩阵，对角元就是特征值。解 $(B-\lambda I)v=0$ 后，别忘了换回原来的基。

$$
A(Cv)=C(Bv)=\lambda(Cv).
$$

若找到一组线性无关的特征向量，把它们拼成 $P$，则 $A=P\Lambda P^{-1}$，所以 $A^n=P\Lambda^nP^{-1}$。若每个 $|\lambda_i|<1$，每个 $\lambda_i^n$ 都趋于 0，矩阵极限就是零矩阵。

<h2 id="q2">第 2 题　SVD 与最小范数解</h2>

完整 SVD 的左右两边都要补齐正交基。紧致 SVD 仅保留 $r$ 个正奇异值以及对应的左右奇异向量。

$$
A=U_r\Sigma_rV_r^\top,\qquad r=\operatorname{rank}(A).
$$

设 $A$ 有 $n$ 列。要最小化 $\|Ax-b\|_2$，把 $x$ 沿右奇异向量展开。若 $x=\sum_i c_i v_i$，则 $Ax=\sum_{i=1}^r\sigma_i c_i u_i$。逐个方向对齐 $b$ 在 $u_i$ 上的坐标。

$$
\begin{aligned}
\sigma_i c_i&=u_i^\top b,\quad i\le r,\\
x_{\min}&=\sum_{i=1}^r\frac{u_i^\top b}{\sigma_i}v_i,\\
x&=x_{\min}+\sum_{i=r+1}^n c_iv_i.
\end{aligned}
$$

最后一项乘上 $A$ 就变成 0，所以它不改变残差。它与 $x_{\min}$ 正交，会让长度平方增加 $\sum_{i>r}c_i^2$。令这些自由系数全为 0，就得到最短的解。

<h2 id="q3">第 3 题　PCA 与重构误差</h2>

如果每列一个样本，先按行求均值，再让每列减去均值。设中心化矩阵为 $Z$。按题目指定的分母 $d$ 写出 $S=ZZ^\top/d$。这道练习取 $d=n$，不要套用样本协方差常见的 $n-1$。

取最大特征值对应的单位特征向量 $u$。若题目指定首个分量的符号，记得统一方向。

$$
\begin{aligned}
z_i&=u^\top(x_i-\bar x),\\
\hat x_i&=\bar x+z_i u,\\
\text{保留比例}&=\lambda_1/\operatorname{tr}(S).
\end{aligned}
$$

投影与剩余部分垂直。勾股定理给出

$$
\begin{aligned}
\sum_i\|x_i-\hat x_i\|^2
&=\|Z\|_F^2-\sum_i z_i^2\\
&=\|Z\|_F^2-d\,u^\top Su.
\end{aligned}
$$

第一项与方向无关，所以保留的方差越大，重构误差越小。若 $Z=U\Sigma V^\top$，取第一左奇异向量 $u=u_1$ 时，$uu^\top Z=\sigma_1u_1v_1^\top$，正好是秩一截断。还原到原坐标要再加回均值。

<h2 id="q4">第 4 题　Hessian、严格凸与梯度方向</h2>

设 $f$ 二阶连续可微。在任意两点之间取一条直线 $x+td$，$d\ne0$。如果 Hessian 处处正定，则

$$
\phi(t)=f(x+td),\quad
\phi''(t)=d^\top H(x+td)d>0.
$$

每条这样的直线上的函数都严格凸，因此 $f$ 严格凸。反过来可检查 $f(t)=t^4$。它的一阶导 $4t^3$ 严格递增，故严格凸，但 $f''(0)=0$。

判断沿某方向会怎样变化，先算方向导数。若 $g=\nabla f(x)\ne0$，则

$$
\lim_{\eta\to0^+}\frac{f(x+\eta g)-f(x)}{\eta}
=g^\top g=\|g\|^2>0.
$$

所以沿正梯度走足够小的正步长，函数值会升高。若换成负梯度，右侧变成负数。

<h2 id="q5">第 5 题　最小二乘、岭回归与条件数</h2>

取 $\lambda\ge0$。样本按列排，令 $r=X^\top w-y$。先把所有需要的乘法集中算一次，记 $H=XX^\top,\ b=Xy$。

$$
\begin{aligned}
J_\lambda&=\tfrac12\|r\|^2+\tfrac\lambda2\|w\|^2,\\
\nabla J_\lambda&=Xr+\lambda w\\
&=(H+\lambda I)w-b,\\
\nabla^2 J_\lambda&=H+\lambda I.
\end{aligned}
$$

令梯度为零，解 $(H+\lambda I)w=b$。当 $H$ 正定或 $\lambda>0$ 时，解唯一。普通最小二乘应有 $Xr=0$，加正则后变为 $Xr=-\lambda w$。计算残差平方和时只算 $r^\top r$，不要加上惩罚项。

设 $H$ 的最大、最小特征值为 $a\ge b_0>0$。$H$ 的特征值是 $X^\top$ 奇异值的平方，因此

$$
\begin{aligned}
\kappa_2(X^\top)&=\sqrt{a/b_0},\\
\kappa_2(H)&=a/b_0=\kappa_2(X^\top)^2,\\
\kappa_2(H+\lambda I)&=(a+\lambda)/(b_0+\lambda).
\end{aligned}
$$

<h2 id="q6">第 6 题　函数和梯度的 Lipschitz 常数</h2>

求函数的 Lipschitz 常数，看梯度的长度。求梯度的 Lipschitz 常数，看 Hessian 的谱范数。在整个欧氏空间上，二阶连续可微且相应上界有限时，最小常数分别是

$$
L_*=\sup_x\|\nabla f(x)\|_2,\qquad
M_*=\sup_x\|H(x)\|_2.
$$

**怎样求导？** 用 Sigmoid 函数 $\sigma(t)=1/(1+e^{-t})$ 表示 $h(t)=\ln(1+e^t)$ 的导数。

$$
\begin{aligned}
h'(t)&=\frac{e^t}{1+e^t}=\sigma(t),\\
h''(t)&=\sigma(t)(1-\sigma(t))\\
&=\tfrac14-(\sigma(t)-\tfrac12)^2\le\tfrac14.
\end{aligned}
$$

若 $t=a^\top x$，对 $x$ 求一次导得 $\sigma(t)a$，再求一次得 $h''(t)aa^\top$。两项的向量若正交，交叉内积为零。用 $aa^\top a=\|a\|^2a$ 读出该方向上的特征值。

**怎样证明常数不能更小？** 先沿两点之间的线段积分，证明这个数够用。再让两点无限接近，差商趋向方向导数，任何可用常数都必须压住它。若上界只在极限中逼近，就给出一列逼近它的点。例如 $\sigma(t)$ 永远小于 1，但 $t\to+\infty$ 时能任意接近 1。
