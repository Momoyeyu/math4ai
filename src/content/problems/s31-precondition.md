---
title: "换单位与预条件的稳定区间"
chapter: "3.1–3.2"
order: 302
source: "S3.1–3.2 · PDF 第 8、14–19；42 页"
summary: 先把换坐标后的更新映回原坐标，再比较不同预条件系数。
basics: ["derivatives", "gradient-descent"]
---

## 题目

对 $H=\operatorname{diag}(1,16)$，先令 $x=Az,A=\operatorname{diag}(1,1/4)$；再研究独立给定的 $P=\operatorname{diag}(1,c)$。求更新式、稳定步长、最佳 $c$，并计算 $c=1/4,\eta=0.4$ 与 $c=1/16,\eta=1$。

## 解题过程


令 $\boldsymbol x=\boldsymbol A\boldsymbol z$，$\boldsymbol A$ 可逆，并记 $\widetilde f(\boldsymbol z)=f(\boldsymbol A\boldsymbol z)$。由链式法则，

$$
\nabla_{\boldsymbol z}\widetilde f=\boldsymbol A^\top\nabla_{\boldsymbol x}f.
$$

在 $\boldsymbol z$ 坐标里做普通 GD，再映回原坐标：

$$
\boldsymbol z^+=\boldsymbol z-\eta\boldsymbol A^\top\boldsymbol g,
\qquad\boldsymbol x^+=\boldsymbol A\boldsymbol z^+=\boldsymbol x-\eta\boldsymbol A\boldsymbol A^\top\boldsymbol g.
$$

所以参数变换等价于原空间中的**预条件更新**：

$$
\boxed{\boldsymbol x^+=\boldsymbol x-\eta\boldsymbol P\boldsymbol g},\qquad\boldsymbol P=\boldsymbol A\boldsymbol A^\top\succ0.
$$

对二次函数 $f(x)=\frac12(x_1^2+16x_2^2)$取 $\boldsymbol A=\operatorname{diag}(1,1/4)$，就有 $\widetilde f(\boldsymbol z)=\frac12(z_1^2+z_2^2)$，狭长椭圆变成圆。对应的预条件矩阵是 $\boldsymbol P=\operatorname{diag}(1,1/16)$，因为这里乘的是 $\boldsymbol A\boldsymbol A^\top$。


若 $\boldsymbol H\succ0$ 且 $\boldsymbol P$ 固定，用 $\boldsymbol z=\boldsymbol P^{-1/2}(\boldsymbol x-\boldsymbol x_\star)$ 变换后，迭代矩阵变成对称的

$$
\boldsymbol I-\eta\widetilde{\boldsymbol H},\qquad
\widetilde{\boldsymbol H}=\boldsymbol P^{1/2}\boldsymbol H\boldsymbol P^{1/2}.
$$

稳定区间为

$$
\boxed{0<\eta<\frac2{\lambda_{\max}(\widetilde{\boldsymbol H})}}.
$$

二次函数 $f(x)=\frac12(x_1^2+16x_2^2)$取 $\boldsymbol P=\operatorname{diag}(1,1/4)$，有效 Hessian 为 $\operatorname{diag}(1,4)$，所以 $\eta<1/2$。取 $\eta=0.4$ 后，两坐标分别乘 $0.6$ 与 $-0.6$；误差的两条方向都以相同幅度收缩。

若改取 $\boldsymbol P=\operatorname{diag}(1,1/16)=\boldsymbol H^{-1}$、$\eta=1$，则直接到原点。这正是下一篇 Newton 方法在正定二次函数上的特例。


固定 $\boldsymbol P\succ0$ 后，有效 Hessian 为

$$
\widetilde{\boldsymbol H}=\boldsymbol P^{1/2}\boldsymbol H\boldsymbol P^{1/2}.
$$

预条件是在改善它的特征值分布。二次函数 $f(x)=\frac12(x_1^2+16x_2^2)$若 $\boldsymbol P=\operatorname{diag}(1,c)$，则有效特征值为 $1,16c$，稳定区间是

$$
0<\eta<\frac2{\max(1,16c)}.
$$

取 $c=1/16$ 时两特征值相等，条件数降为 1。取 $c=1/4$ 时条件数为 4，虽然没有完全拉平，也已经比原来的 16 小。

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
