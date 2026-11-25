---
title: "最小二乘：数据微扰为何放大"
chapter: '2'
order: 80
source: 'S2 · PDF 第 89–92 页'
summary: "先算正规方程，再用奇异值解释扰动。"
basics: [least-squares, linear-algebra]
---

## 题目

给定 $X=\begin{bmatrix}1&1&1\\1&1&0.9\end{bmatrix}$，$y=(1,0,-1)^\top$。求最小二乘参数，并将标签换为 $y\prime=(0.9,-0.1,-0.8)^\top$ 重算，解释参数变化。

## 解题过程

为方便计算，重列数据，$\boldsymbol{x}_i \in \mathbb{R}^2$，其中第一维恒为 $1$ 作为截距项：

$$
\boldsymbol{X} = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 0.9 \end{bmatrix} \in \mathbb{R}^{2\times 3}, \qquad \boldsymbol{y} = \begin{bmatrix} 1 \\ 0 \\ -1 \end{bmatrix},
$$

即三个数据点 $(1,1)\!\to\!1$、$(1,1)\!\to\!0$、$(1,0.9)\!\to\!{-1}$。用最小二乘法求最佳拟合线性模型 $f(\boldsymbol{x}) = \boldsymbol{w}^{\top}\boldsymbol{x}$。

先算 $\boldsymbol{X}\boldsymbol{X}^{\top}$ 与 $\boldsymbol{X}\boldsymbol{y}$：

$$
\boldsymbol{X}\boldsymbol{X}^{\top} = \begin{bmatrix} 3 & 2.9 \\ 2.9 & 2.81 \end{bmatrix}, \qquad \boldsymbol{X}\boldsymbol{y} = \begin{bmatrix} 0 \\ 0.1 \end{bmatrix}.
$$

$\det(\boldsymbol{X}\boldsymbol{X}^{\top}) = 3\times 2.81 - 2.9^2 = 8.43 - 8.41 = 0.02$，求逆：

$$
\big(\boldsymbol{X}\boldsymbol{X}^{\top}\big)^{-1} = \frac{1}{0.02}\begin{bmatrix} 2.81 & -2.9 \\ -2.9 & 3 \end{bmatrix} = \begin{bmatrix} 140.5 & -145 \\ -145 & 150 \end{bmatrix}.
$$

于是

$$
\boldsymbol{w} = \big(\boldsymbol{X}\boldsymbol{X}^{\top}\big)^{-1}\boldsymbol{X}\boldsymbol{y} = \begin{bmatrix} 140.5 & -145 \\ -145 & 150 \end{bmatrix}\begin{bmatrix} 0 \\ 0.1 \end{bmatrix} = \begin{bmatrix} -14.5 \\ 15 \end{bmatrix}.
$$

即拟合直线 $y = -14.5 + 15x$。

**例（续）**：现在把 $\boldsymbol{y}$ 做一个**非常微小**的扰动：

$$
\boldsymbol{y}' = \boldsymbol{y} - \begin{bmatrix} 0.1 \\ 0.1 \\ -0.2 \end{bmatrix} = \begin{bmatrix} 0.9 \\ -0.1 \\ -0.8 \end{bmatrix}.
$$

重新求解：$\boldsymbol{X}\boldsymbol{y}' = \begin{bmatrix} 0 \\ 0.08 \end{bmatrix}$，

$$
\boldsymbol{w}' = \big(\boldsymbol{X}\boldsymbol{X}^{\top}\big)^{-1}\boldsymbol{X}\boldsymbol{y}' = \begin{bmatrix} -145 \times 0.08 \\ 150 \times 0.08 \end{bmatrix} = \begin{bmatrix} -11.6 \\ 12 \end{bmatrix}.
$$

对比两次结果：

$$
\|\boldsymbol{y}' - \boldsymbol{y}\|_2 = \sqrt{0.1^2 + 0.1^2 + 0.2^2} = \sqrt{0.06} \approx 0.245,
$$

$$
\|\boldsymbol{w}' - \boldsymbol{w}\|_2 = \big\|\begin{bmatrix} 2.9 \\ -3 \end{bmatrix}\big\|_2 = \sqrt{8.41 + 9} = \sqrt{17.41} \approx 4.173.
$$

**对 $\boldsymbol{y}$ 仅 $0.245$ 的扰动，导致解变化了 $4.173$——放大了约 17 倍！** 拟合直线从 $y = -14.5+15x$ 变成 $y = -11.6+12x$，斜率面目全非。这不是算错了，而是最小二乘本身在这个数据上"病态"了。

观察 $\boldsymbol{X}$ 的两个行向量 $[1\;1\;1]$ 和 $[1\;1\;0.9]$——它们**几乎共线**，只差最后一个分量 $1$ 对 $0.9$。所以虽然 $\boldsymbol{X}$ 严格意义上行满秩，从数值角度看它非常接近秩亏：$\det(\boldsymbol{X}\boldsymbol{X}^{\top}) = 0.02$ 几乎为零。

用奇异值分解看得更清楚。设 $\boldsymbol{X} = \boldsymbol{U}\boldsymbol{\Sigma}\boldsymbol{V}^{\top}$ 为其 SVD，$\boldsymbol{U} \in \mathbb{R}^{d\times d}$、$\boldsymbol{V} \in \mathbb{R}^{n\times n}$ 正交，$\boldsymbol{\Sigma} \in \mathbb{R}^{d\times n}$ 的对角元为奇异值 $\sigma_1 \geq \cdots \geq \sigma_d > 0$。代入解的表达式：

$$
\begin{aligned}
\big(\boldsymbol{X}\boldsymbol{X}^{\top}\big)^{-1}\boldsymbol{X}
&= \big(\boldsymbol{U}\boldsymbol{\Sigma}\boldsymbol{\Sigma}^{\top}\boldsymbol{U}^{\top}\big)^{-1}\boldsymbol{U}\boldsymbol{\Sigma}\boldsymbol{V}^{\top}
= \boldsymbol{U}\big(\boldsymbol{\Sigma}\boldsymbol{\Sigma}^{\top}\big)^{-1}\boldsymbol{U}^{\top}\boldsymbol{U}\boldsymbol{\Sigma}\boldsymbol{V}^{\top} \\
&= \boldsymbol{U}\,\boldsymbol{\Sigma}^{\top\dagger}\,\boldsymbol{V}^{\top}
= \sum_{i=1}^{d} \frac{1}{\sigma_i}\,\boldsymbol{u}_i\boldsymbol{v}_i^{\top},
\end{aligned}
$$

其中 $\boldsymbol{\Sigma}^{\top\dagger} = (\boldsymbol{\Sigma}\boldsymbol{\Sigma}^{\top})^{-1}\boldsymbol{\Sigma}$ 是对 $\boldsymbol{\Sigma}$ 中所有非零元取倒数得到的"对角"矩阵，$\boldsymbol{u}_i \in \mathbb{R}^d$、$\boldsymbol{v}_i \in \mathbb{R}^n$ 分别是 $\boldsymbol{X}$ 的左、右奇异向量。

> **伪逆（Moore–Penrose pseudoinverse）**：上面这个 $\sum_i \frac{1}{\sigma_i}\boldsymbol{u}_i\boldsymbol{v}_i^{\top}$ 正是"对奇异值取倒数"的操作，它是对非方阵或奇异矩阵定义的**广义逆**，在无法直接求逆时提供类似逆矩阵的功能，是求解线性方程组与最小二乘问题的统一工具，对 $\boldsymbol X^\top$ 应记作 $(\boldsymbol X^\top)^\dagger$。行满秩时 $(\boldsymbol{X}^{\top})^{\dagger} = (\boldsymbol{X}\boldsymbol{X}^{\top})^{-1}\boldsymbol{X}$，正好就是最小二乘解中的那个矩阵。

**关键观察**：$(\boldsymbol{X}\boldsymbol{X}^{\top})^{-1}\boldsymbol{X}$ 的"放大倍数"是 $\frac{1}{\sigma_i}$——$\boldsymbol{y}$ 沿 $\boldsymbol{v}_i$ 方向的分量会被放大 $\frac{1}{\sigma_i}$ 倍后映射到 $\boldsymbol{u}_i$ 方向。**最小奇异值 $\sigma_d$ 越小，沿 $\boldsymbol{v}_d$ 方向的扰动被放大得越狠。**

考虑一种最坏情况：$\boldsymbol{y}$ 本身恰好与最大奇异值对应的右奇异向量 $\boldsymbol{v}_1$ 同向，即 $\boldsymbol{v}_1^{\top}\boldsymbol{y} = \|\boldsymbol{y}\|_2$、其余分量全为零；扰动 $\delta\boldsymbol{y}$ 恰好沿最小奇异值对应的 $\boldsymbol{v}_d$ 方向，即 $\boldsymbol{v}_d^{\top}\delta\boldsymbol{y} = \|\delta\boldsymbol{y}\|_2$。利用奇异向量的正交性 $\boldsymbol{v}_i^{\top}\boldsymbol{v}_j = \delta_{ij}$，这里 $\delta_{ij}$ 是 Kronecker 符号，$i=j$ 时取 $1$、$i\neq j$ 时取 $0$：

$$
\begin{aligned}
\big(\boldsymbol{X}\boldsymbol{X}^{\top}\big)^{-1}\boldsymbol{X}\,(\boldsymbol{y} + \delta\boldsymbol{y})
&= \sum_{i=1}^{d}\frac{1}{\sigma_i}\boldsymbol{u}_i\boldsymbol{v}_i^{\top}(\boldsymbol{y}+\delta\boldsymbol{y}) \\
&= \frac{1}{\sigma_1}\|\boldsymbol{y}\|_2\,\boldsymbol{u}_1 + \frac{1}{\sigma_d}\|\delta\boldsymbol{y}\|_2\,\boldsymbol{u}_d.
\end{aligned}
$$

即 $\boldsymbol{y}$ 本身只被 $\frac{1}{\sigma_1}$ 这一小倍数作用，而扰动 $\delta\boldsymbol{y}$ 却被 $\frac{1}{\sigma_d}$ 这一巨大倍数放大。**信号被压缩、噪声被放大**——这就是解对扰动极其敏感的根源。

**数值验证**：本例中 $\boldsymbol{X}\boldsymbol{X}^{\top}$ 的特征值约为 $\lambda_1 \approx 5.807$、$\lambda_2 \approx 0.00345$，对应奇异值 $\sigma_1 = \sqrt{\lambda_1}\approx 2.41$、$\sigma_2 = \sqrt{\lambda_2} \approx 0.0587$，故最大放大倍数 $\frac{1}{\sigma_2} \approx 17$——与观察到的 $4.173 / 0.245 \approx 17$ 完全吻合！

---

## 考场自查

X 为 2×3；标签扰动发生在三维观测空间，最坏方向应取 X 的右奇异向量。
