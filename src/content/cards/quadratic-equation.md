---
title: 一元二次方程
aliases: [求根公式, 判别式, 二重根, 配方法, 完全平方]
category: calculus
summary: 先试因式分解。一般情形用判别式看有几个实根，再代求根公式。
formula: |-
  \Delta=b^2-4ac,\qquad x=\frac{-b\pm\sqrt{\Delta}}{2a}
source: 基础代数 · 课件特征方程与驻点计算的前置
---

对 $ax^2+bx+c=0,\ a\ne0$，乘上 $4a$ 并配方：
$$
4a^2x^2+4abx+4ac=0
\iff
(2ax+b)^2=b^2-4ac.
$$
右侧记作判别式 $\Delta$。$\Delta>0$ 有两个不同实根，$\Delta=0$ 有一个二重实根，$\Delta<0$ 无实根。例 $x^2-5x+6=(x-2)(x-3)$，所以两个实根是 $2,3$。

作为二次函数配方时，
$$
ax^2+bx+c=a\left(x+\frac{b}{2a}\right)^2+c-\frac{b^2}{4a}.
$$
当 $a>0$，最小值发生在括号等于零处。
