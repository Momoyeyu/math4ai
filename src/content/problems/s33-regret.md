---
title: "AdaGrad regret 界与在线到批量转换"
chapter: "3.3"
order: 329
difficulty: 5
source: "S3.3 · PDF 第 8–9、30–38 页"
summary: 先从投影最优性写单步界，再分别累加距离项和梯度平方项。
shortTitle: AdaGrad 的遗憾界
basics: ["derivatives", "gradient-descent"]
---

## 题目

设非空闭凸集 $\mathcal X\subset\mathbb R^d$ 满足 $\sup_{x,y\in\mathcal X}\|x-y\|_\infty\le D$。每步损失 $f_t$ 凸，$g_t\in\partial f_t(x_t)$ 是次梯度，即满足 $f_t(u)\ge f_t(x_t)+g_t^\top(u-x_t)$。令
$$
s_{t,i}=\sqrt{\delta^2+\sum_{k=1}^tg_{k,i}^2},\quad A_t=\operatorname{diag}(s_{t,i}),\quad\delta>0.
$$

固定 $\eta>0$，用加权投影更新；固定比较点 $u\in\mathcal X$，定义 $R_T(u)=\sum_{t=1}^T[f_t(x_t)-f_t(u)]$。

1. 从局部最小化问题推出投影形式与单步界。
2. 处理变化的 $A_t$，求和得到距离项上界。
3. 控制梯度平方和，保留 $\delta$ 常数项，再取 $\eta=D/\sqrt2$。
4. 假设 $\|g_t\|_2\le G$，写出依赖 $d,D,\delta,G,T$ 的显式界。
5. 在独立同分布采样下，证明平均迭代点的期望函数误差界。

## 解题过程

### 1. 写清算法与加权范数

记 $\|z\|_A^2=z^\top Az$。课件的一步为
$$
x_{t+1}=\arg\min_{x\in\mathcal X}\left\{g_t^\top(x-x_t)+\frac1{2\eta}\|x-x_t\|_{A_t}^2\right\}.
$$

乘 $2\eta$ 并配方，关于 $x$ 的部分为 $\|x-(x_t-\eta A_t^{-1}g_t)\|_{A_t}^2$，其余与 $x$ 无关。所以
$$
\begin{aligned}
x_{t+1}&=\Pi_{\mathcal X}^{A_t}(x_t-\eta A_t^{-1}g_t),\\
\Pi_{\mathcal X}^{A}(z)&=\arg\min_{x\in\mathcal X}\|x-z\|_A^2.
\end{aligned}
$$

无约束时投影消失，但本题证明使用有界可行域和投影。

### 2. 把单步损失差变成距离差

这一小步暂记 $A=A_t,g=g_t,x^+=x_{t+1}$。最优点沿可行方向的导数非负，因此
$$
\langle\eta g+A(x^+-x_t),u-x^+\rangle\ge0.
$$

先将 $x_t-u=(x_t-x^+)+(x^+-u)$ 拆开，再用上式：
$$
\begin{aligned}
\eta g^\top(x_t-u)&\le\eta g^\top(x_t-x^+)\\
&\quad+(x^+-x_t)^\top A(u-x^+).
\end{aligned}
$$

展开三个平方范数可核对
$$
\begin{aligned}
&2(x^+-x_t)^\top A(u-x^+)\\
&=\|x_t-u\|_A^2-\|x^+-u\|_A^2\\
&\quad-\|x^+-x_t\|_A^2.
\end{aligned}
$$

对第一个内积，令 $a=\eta A^{-1/2}g,b=A^{1/2}(x_t-x^+)$，由 $0\le\|a-b\|^2$ 得
$$
\eta g^\top(x_t-x^+)\le\frac{\eta^2}2\|g\|_{A^{-1}}^2+\frac12\|x_t-x^+\|_A^2.
$$

距离项相消，除以 $\eta$，再用次梯度不等式，得到
$$
\begin{aligned}
&f_t(x_t)-f_t(u)\\
&\le\frac{\|x_t-u\|_{A_t}^2-\|x_{t+1}-u\|_{A_t}^2}{2\eta}\\
&\quad+\frac\eta2\|g_t\|_{A_t^{-1}}^2.
\end{aligned}
$$

### 3. 单独累计变化度量下的距离项

令 $z_t=x_t-u$。把相邻项按同一个 $z_t$ 重新组合：
$$
\begin{aligned}
S_T&=\sum_{t=1}^T(\|z_t\|_{A_t}^2-\|z_{t+1}\|_{A_t}^2)\\
&=\|z_1\|_{A_1}^2-\|z_{T+1}\|_{A_T}^2\\
&\quad+\sum_{t=2}^Tz_t^\top(A_t-A_{t-1})z_t.
\end{aligned}
$$

所有 $|z_{t,i}|\le D$，且累计平方保证 $s_{t,i}-s_{t-1,i}\ge0$。丢掉负的末项后，
$$
\begin{aligned}
S_T&\le D^2\sum_i s_{1,i}\\
&\quad+D^2\sum_{t=2}^T\sum_i(s_{t,i}-s_{t-1,i})\\
&=D^2\sum_i s_{T,i}.
\end{aligned}
$$

不能直接说全部距离项相消：中间还有度量变化项。

### 4. 梯度项用平方差分解

因为 $s_{0,i}=\delta$ 且 $s_{t,i}^2-s_{t-1,i}^2=g_{t,i}^2$，
$$
\frac{g_{t,i}^2}{s_{t,i}}=(s_{t,i}-s_{t-1,i})\frac{s_{t,i}+s_{t-1,i}}{s_{t,i}}\le2(s_{t,i}-s_{t-1,i}).
$$

因此
$$
\sum_{t=1}^T\|g_t\|_{A_t^{-1}}^2=\sum_i\sum_t\frac{g_{t,i}^2}{s_{t,i}}\le2\sum_i(s_{T,i}-\delta).
$$

合并第2–4步，得到保留常数项的界
$$
R_T(u)\le\frac{D^2}{2\eta}\sum_i s_{T,i}+\eta\sum_i(s_{T,i}-\delta).
$$

若 $D>0$，取 $\eta=D/\sqrt2$，整理为
$$
R_T(u)\le\sqrt2D\sum_i s_{T,i}-\frac{Dd\delta}{\sqrt2}\le\sqrt2D\sum_i s_{T,i}.
$$

最后一步将负的常数项去掉，得到课件正文给出的略松上界。$D=0$ 时可行域只有一个点，$R_T(u)=0$，无需取零步长。

### 5. 加上梯度界，得到统一的 T 阶数

Cauchy–Schwarz 用于向量 $(1,\ldots,1)$ 和 $(s_{T,1},\ldots,s_{T,d})$：
$$
\begin{aligned}
\sum_i s_{T,i}&\le\sqrt{d\sum_i s_{T,i}^2}\\
&=\sqrt{d\left(d\delta^2+\sum_{t=1}^T\|g_t\|_2^2\right)}\\
&\le\sqrt{d(d\delta^2+TG^2)}.
\end{aligned}
$$

所以
$$
\begin{aligned}
R_T(u)&\le\sqrt2D\sqrt{d(d\delta^2+TG^2)}-\frac{Dd\delta}{\sqrt2}\\
&=O(\sqrt T).
\end{aligned}
$$

这里 $d,D,\delta,G$ 固定。算法更新本身不需要预先知道 $G$，这个统一阶数需要有界梯度假设。

### 6. 用条件期望把在线损失换成总体损失

设 $\xi_t$ 独立同分布，$f_t(x)=\ell(x;\xi_t)$，$F(x)=E\ell(x;\xi)$ 凸且相关量可积。$x_t$ 只由过去样本决定，记过去信息为 $\mathcal F_{t-1}$。于是
$$
E[f_t(x_t)\mid\mathcal F_{t-1}]=F(x_t),\quad E[f_t(u)]=F(u).
$$

再取总期望：$E[f_t(x_t)]=E[F(x_t)]$。因此
$$
ER_T(u)=\sum_{t=1}^TE[F(x_t)-F(u)].
$$

这里 $u$ 固定，不依赖这批随机样本。

### 7. 对平均点用凸性并代入显式界

令 $\bar x_T=T^{-1}\sum_t x_t$。可行域凸，故平均点可行；$F$ 凸，故
$$
F(\bar x_T)\le\frac1T\sum_tF(x_t).
$$

减去 $F(u)$、取期望，再代入上一步，得到
$$
\begin{aligned}
&E[F(\bar x_T)-F(u)]\le\frac{ER_T(u)}T\\
&\le\frac{\sqrt2D\sqrt{d(d\delta^2+TG^2)}-Dd\delta/\sqrt2}{T}\\
&=O(T^{-1/2}).
\end{aligned}
$$

上面使用 $\|g_t\|_2\le G$ 几乎处处成立。这是平均点的界，不是最后点的界。

## 考场自查

取 $T=1$ 时距离和只能有 $\|z_1\|_{A_1}^2-\|z_2\|_{A_1}^2$，中间求和为空。取所有梯度为零，则 $s_{T,i}=\delta$，第 4 步梯度项恰为0。检查最后的界是否还保留 $d\delta^2$，不能凭空丢掉稳定项。
