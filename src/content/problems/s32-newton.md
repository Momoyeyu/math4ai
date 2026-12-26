---
title: 'Newton 法：为什么一步就能到谷底？'
chapter: "3.1–3.2"
order: 308
difficulty: 2
source: "S3.1–3.2 · PDF 第 30–31 页"
summary: '先把起点代入梯度。再用 Hessian 乘位移等于负梯度，逐行解方程。'
shortTitle: Newton 法为何能一步到达
basics: ["derivatives", "gradient-descent"]
---

## 题目

给定 $f(x)=\frac12(x_1^2+16x_2^2)$。

1. 从 $(3,1.5)$ 出发，求 Newton 位移和更新后的点。
2. 证明对一般正定二次函数，取单位步长时 Newton 法一步到达最优点。

## 解题过程

### 1. 求导并写出方程

$g=(x_1,16x_2)^\top$，$H=\operatorname{diag}(1,16)$。当前位置梯度为 $(3,24)^\top$。
Newton 最小化关于位移 $p$ 的二次模型 $m(p)=f(x)+g^\top p+\frac12p^\top Hp$。求导为 $\nabla_pm=g+Hp$，令其为零得 $Hp=-g$。

### 2. 逐行解出位移

$$
\begin{pmatrix}1&0\\0&16\end{pmatrix}\begin{pmatrix}p_1\\p_2\end{pmatrix}=\begin{pmatrix}-3\\-24\end{pmatrix}.
$$

所以 $p_1=-3,p_2=-24/16=-1.5$。新点为 $x^+=x+p=(0,0)$。
比较同一起点的普通梯度下降，取 $\eta=0.1$ 时，位移为 $-0.1(3,24)=(-0.3,-2.4)$。两个方向用了同一个系数。Newton 法分别除以各自的曲率 1 和 16，第二个坐标就不会走过头。

### 3. 对一般正定二次目标证明

将目标写成 $f(x)=f_\star+\frac12(x-x_\star)^\top H(x-x_\star)$，其中 $x_\star$ 为最优点、$f_\star=f(x_\star)$、$H\succ0$ 为常矩阵。
$$
g=H(x-x_\star),\quad Hp=-H(x-x_\star).
$$
$H$ 可逆，消去 $H$ 得 $p=-(x-x_\star)$，于是 $x+p=x_\star$。
正定还保证二次模型确有最低点；仅可逆只保证方程能解。这里的一步结论使用精确二次函数、精确解和单位步长。

## 考场自查

换起点为 $(2,-1)$，梯度为 $(2,-16)$，Newton 位移为 $(-2,1)$。代回 $Hp=-g$ 后应成立，新点仍为0。
