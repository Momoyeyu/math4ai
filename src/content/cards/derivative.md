---
title: "偏导数"
aliases: ["偏导", "求导公式", "一元求导"]
category: calculus
summary: "对 x 求偏导，只让 x 变化，其余字母都按常数处理。比如 3xy 对 x 求导得 3y，单独的 y 求导得 0。"
source: "高数基础"
formula: |-
  \frac{\partial}{\partial x}(ax^2+bx+c)=2ax+b
---

## 遇到多项式

$f_x$ 和 $\partial f/\partial x$ 是同一个量。把其他变量当常数，每一项独立求导，再相加。

$$
\begin{aligned}
f(x,y)&=x^2y+xy^2,\\
f_x&=(2x)y+1\cdot y^2,\\
f_y&=x^2\cdot1+x(2y).
\end{aligned}
$$

在 $(1,2)$ 处，$f_x=2\cdot1\cdot2+2^2=8$，$f_y=1^2+2\cdot1\cdot2=5$。先求导再代数值。

## 常用公式

| 原式 | 导数 |
| --- | --- |
| 常数 $c$ | $0$ |
| $x^n$，$n$ 为正整数 | $nx^{n-1}$ |
| $e^x$ | $e^x$ |
| $\ln x$，$x>0$ | $1/x$ |
| $\sin x$ | $\cos x$ |
| $\cos x$ | $-\sin x$ |
| $uv$ | $u'v+uv'$ |
| $u/v$，$v\ne 0$ | $(u'v-uv')/v^2$ |
| $f(g(x))$ | $f'(g(x))g'(x)$ |

## 这个数表示什么

只沿第 $i$ 个坐标轴移动 $h$，用函数值的变化除以 $h$，再让 $h$ 趋于零。记 $e_i$ 为第 $i$ 个坐标是 1、其余坐标为 0 的单位向量。

$$
\frac{\partial f}{\partial x_i}
=\lim_{h\to0}\frac{f(x+he_i)-f(x)}h.
$$

偏导存在只说明沿坐标轴的变化率存在，不能单凭这一点断定函数连续或可微。
