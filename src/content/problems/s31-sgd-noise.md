---
title: "小批量噪声与相同样本预算"
chapter: "3.1–3.2"
order: 304
source: "S3.1–3.2 · PDF 第 11–12、19、42 页"
summary: 展开更新的平方，算出随机噪声导致的长期波动。
basics: ["derivatives", "gradient-descent"]
---

## 题目

$H=\operatorname{diag}(1,16),x_0=(3,1.5)$，随机梯度 $Hx_t+\xi_t$，独立噪声协方差 $I/B$，$\eta=0.08$。求二阶矩递推及稳态；比较 $B=1,16$ 的标准差和相同样本预算。

## 解题过程


每步计算全部 $n$ 个样本的梯度可能很贵。SGD 改用 $B$ 个样本的平均：

$$
\boldsymbol g_t=\frac1B\sum_{j=1}^B\nabla\ell_{i_j}(\boldsymbol x_t),\qquad
\boldsymbol x_{t+1}=\boldsymbol x_t-\eta_t\boldsymbol g_t.
$$

固定当前参数，独立、有放回、均匀抽样时，

$$
\mathbb E[\boldsymbol g_t\mid\boldsymbol x_t]=\nabla f(\boldsymbol x_t),\qquad
\operatorname{Cov}(\boldsymbol g_t\mid\boldsymbol x_t)=\frac{\boldsymbol\Sigma(\boldsymbol x_t)}B.
$$

$\boldsymbol\Sigma$ 是单样本梯度的协方差矩阵。“无偏”表示重复抽样后的平均正确，并不表示每一次采到的方向都下降。批量扩大 16 倍，方差变为 $1/16$，标准差变为 $1/4$。不放回抽样时另有有限总体修正，不能直接套独立抽样公式。


用一维随机二次模型说明。设随机梯度为 $\lambda u_t+\xi_t$，其中噪声与过去独立、均值为零、方差为 $\sigma^2/B$：

$$
u_{t+1}=(1-\eta\lambda)u_t-\eta\xi_t.
$$

对平方取期望，交叉项因零均值与独立性消失：

$$
\mathbb E[u_{t+1}^2]=(1-\eta\lambda)^2\mathbb E[u_t^2]+\frac{\eta^2\sigma^2}B.
$$

在 $0<\eta\lambda<2$ 下，稳态二阶矩为

$$
\lim_{t\to\infty}\mathbb E[u_t^2]=\frac{\eta\sigma^2}{B\lambda(2-\eta\lambda)}.
$$

初始误差会衰减，但持续注入的噪声让参数在零附近波动。减小步长或增大批量能降低这个模型的稳态误差。本题每个特征方向取 $\sigma^2=1$，$\lambda=1,16$；期望损失为 $\frac12(Eu_1^2+16Eu_2^2)$。预算 $N$ 时两者步数分别为 $N$ 与 $\lfloor N/16\rfloor$，不能固定迭代次数宣称计算优势。下面用精确期望递推比较，避免随机运行误差。

| 总样本梯度数 | B=1 的期望损失 | B=16 的期望损失 |
|---|---|---|
| 16 | 0.387136 | 5.223400 |
| 64 | 0.076493 | 2.314271 |
| 256 | 0.076389 | 0.316877 |
| 1024 | 0.076389 | 0.004879 |

小预算时小批量有更多更新机会；大预算时大批量的稳态噪声更低。这是指定二次模型、指定步长的比较，不推广为所有任务的排序。

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
