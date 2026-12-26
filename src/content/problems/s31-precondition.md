---
title: "换单位与预条件的稳定区间"
chapter: "3.1–3.2"
order: 302
difficulty: 4
source: "S3.1–3.2 · PDF 第 8、14–19、42 页"
summary: 把预条件矩阵乘入梯度，直接读取两个坐标的公比。
shortTitle: 预条件的稳定步长
basics: ["derivatives", "gradient-descent"]
---

## 题目

沿用 $f(x)=\frac12(x_1^2+16x_2^2)$、$x_0=(3,1.5)$、$H=\operatorname{diag}(1,16)$。

1. 令 $x=Az,A=\operatorname{diag}(1,1/4)$，求新目标及映回原坐标的更新。
2. 独立给定 $P=\operatorname{diag}(1,c),c>0$，求稳定步长与有效条件数最小的 $c$（第 42 页第 2 问）。
3. 计算 $c=1/4,\eta=0.4$ 的轨迹；再计算 $c=1/16,\eta=1$ 的一步结果（第 19 页第 4 问）。

## 解题过程

### 1. 代入换坐标公式

$x_1=z_1,x_2=z_2/4$，所以 $\widetilde f(z)=\frac12(z_1^2+16z_2^2/16)=\frac12(z_1^2+z_2^2)$。
链式法则给出 $\nabla_z\widetilde f=A^\top\nabla_xf$。在新坐标更新后乘回 $A$：
$$
x^+=A(z-\eta A^\top\nabla f)=x-\eta AA^\top\nabla f.
$$

因此换坐标对应 $P=AA^\top=\operatorname{diag}(1,1/16)$，不是 $\operatorname{diag}(1,1/4)$。

### 2. 对一般的 c 求稳定范围

$Pg=(x_1,16cx_2)$，故
$$
x_{t+1,1}=(1-\eta)x_{t,1},\quad x_{t+1,2}=(1-16c\eta)x_{t,2}.
$$

要求两个公比绝对值均小于1，得到
$$
0<\eta<\min\{2,2/(16c)\}=\frac2{\max(1,16c)}.
$$

有效 Hessian 为 $P^{1/2}HP^{1/2}=\operatorname{diag}(1,16c)$。条件数是最大特征值除以最小特征值：
$$
\kappa_{\rm eff}=\frac{\max(1,16c)}{\min(1,16c)}\ge1.
$$

两者相等时取到最小值1，所以最佳 $c=1/16$。

### 3. 代入两组数值

$c=1/4$ 时有效曲率为1和4，稳定范围 $0<\eta<1/2$。取 $\eta=0.4$ 得公比 $0.6,-0.6$：
$$
x_t=(3(0.6)^t,1.5(-0.6)^t),\qquad x_1=(1.8,-0.9).
$$
$c=1/16,\eta=1$ 时两个公比都为零，任意初值一步到原点。

## 考场自查

若换成 $c=1$，应恢复普通梯度下降的范围 $0<\eta<1/8$。不要把参数变换矩阵 $A$ 直接当成预条件矩阵 $P$。
