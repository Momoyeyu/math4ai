---
title: Taylor 展开
aliases: [Taylor公式, Taylor 公式, 泰勒展开, 泰勒公式, 二阶近似]
---

一元函数在 $x$ 附近的二阶展开：
$$
f(x+h)=f(x)+f'(x)h+\tfrac12 f''(x)h^2+o(h^2).
$$
例如 $e^h=1+h+\tfrac12h^2+O(|h|^3)$。在多元情形，把一次项换成梯度、二次项换成 Hessian：
$$
f(x+p)=f(x)+g^\top p+\tfrac12p^\top Hp+o(\|p\|^2).
$$
