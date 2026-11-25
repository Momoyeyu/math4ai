---
title: "双阱函数：Newton、正定修正与回溯"
chapter: "3.1–3.2"
order: 309
source: "S3.1–3.2 · PDF 第 33、36–38、42 页"
summary: 算出 Newton 如何走向极大点，再用正定修正和回溯改步长。
basics: ["derivatives", "gradient-descent"]
---

## 题目

$q(x)=\frac14(x^2-1)^2$。从 $1.4$ 出发计算 Newton 迭代；从 $0.2$ 出发复算失败的 Newton 步，以 $B=H+1$ 修正，再用 $c=10^{-4},\beta=0.5$ 做 Armijo 回溯。

## 解题过程


设 $\nabla f(\boldsymbol x_\star)=0$、$\nabla^2f(\boldsymbol x_\star)\succ0$，且 Hessian 在其附近 Lipschitz 连续。初值充分接近时，精确 Newton 迭代满足

$$
\|\boldsymbol x_{t+1}-\boldsymbol x_\star\|\le C\|\boldsymbol x_t-\boldsymbol x_\star\|^2.
$$

“二次”指误差平方关系，不是目标必须为二次函数。当误差很小时，下一步通常能显著增加有效数字。

**证明思路。** 令 $\boldsymbol e=\boldsymbol x-\boldsymbol x_\star$，由梯度积分公式

$$
\boldsymbol g(\boldsymbol x)=\int_0^1\boldsymbol H(\boldsymbol x_\star+s\boldsymbol e)\boldsymbol e\,ds.
$$

Newton 更新后

$$
\boldsymbol e^+=\boldsymbol H(\boldsymbol x)^{-1}\int_0^1\left[\boldsymbol H(\boldsymbol x)-\boldsymbol H(\boldsymbol x_\star+s\boldsymbol e)\right]\boldsymbol e\,ds.
$$

若附近 $\|\boldsymbol H^{-1}\|\le K$、Hessian 的 Lipschitz 常数为 $M$，则 $\|\boldsymbol e^+\|\le KM\|\boldsymbol e\|^2/2$。取足够小邻域即可让迭代保持在其中并收敛。

**例：双阱函数。**

$$
q(x)=\frac14(x^2-1)^2,\qquad q'(x)=x(x^2-1),\qquad q''(x)=3x^2-1.
$$

Newton 迭代为

$$
x^+=x-\frac{x(x^2-1)}{3x^2-1}.
$$

从 $x_0=1.4$ 出发，$x_2\approx1.01805$，$x_4\approx1.00000033$，很快接近局部极小点 1。远离极小点时，这个保证不适用。


仍看双阱函数，从 $x=0.2$ 出发：

$$
g=-0.192,\qquad H=-0.88,\qquad p_N=-g/H\approx-0.21818.
$$

新点 $x^+\approx-0.01818$，损失由 $0.2304$ 升到约 $0.249835$。由于 $H<0$，局部二次模型开口向下；Newton 方程找到的是模型的极大点，参数被推向中间的山顶。


用

$$
\boldsymbol B=\boldsymbol H+\lambda\boldsymbol I\succ0,\qquad\boldsymbol B\boldsymbol p=-\boldsymbol g
$$

代替原 Newton 方程。由于特征值全部平移 $\lambda$，需要取 $\lambda\ge0$ 且

$$
\lambda>-\lambda_{\min}(\boldsymbol H).
$$

若原 Hessian 已正定，可以取 $\lambda=0$。仅仅说“加个正数”不够，平移量必须超过负曲率的幅度。只要 $\boldsymbol g\ne0$，

$$
\boldsymbol g^\top\boldsymbol p=-\boldsymbol g^\top\boldsymbol B^{-1}\boldsymbol g<0.
$$

双阱例取 $\lambda=1$，则 $B=0.12$、$p=1.6$。方向已经下降，但全步跳到 $1.8$，损失反而变为 $1.2544$。因此还要控制距离。


给定下降方向 $\boldsymbol p$，寻找满足 **Armijo 充分下降条件**的 $\alpha$：

$$
f(\boldsymbol x+\alpha\boldsymbol p)\le f(\boldsymbol x)+c\alpha\boldsymbol g^\top\boldsymbol p,\qquad0<c<1.
$$

从 $\alpha=1$ 开始，失败就乘上 $0<\beta<1$，逐次缩短。这叫回溯线搜索。右边要求实际下降量至少达到一阶预测下降量的比例 $c$。

课件取 $c=10^{-4},\beta=0.5$：

| $\alpha$ | 新位置 $0.2+1.6\alpha$ | $q$ 值 | 判定 |
|---|---|---|---|
| 1 | 1.8 | 1.2544 | 拒绝 |
| 0.5 | 1 | 0 | 接受 |

可微性保证 $f(\boldsymbol x+\alpha\boldsymbol p)=f(\boldsymbol x)+\alpha\boldsymbol g^\top\boldsymbol p+o(\alpha)$。因 $\boldsymbol g^\top\boldsymbol p<0$，充分小的正步长一定满足 Armijo 条件。

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
