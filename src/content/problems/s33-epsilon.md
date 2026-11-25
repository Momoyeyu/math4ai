---
title: "稳定项在根号内外"
chapter: "3.3"
order: 322
source: "S3.3 · PDF 第 45 页"
summary: 比较稳定项放在根号里和根号外时，什么大小的梯度会被它主导。
basics: ["derivatives", "gradient-descent"]
---

## 题目

比较 $-\eta g/(|g|+\epsilon)$ 与 $-\eta g/\sqrt{g^2+\epsilon}$，两处 $\epsilon=10^{-4}$，求转折尺度与量纲。

## 解题过程


比较

$$
p_{\rm out}=-\eta\frac g{|g|+\epsilon},\qquad
p_{\rm in}=-\eta\frac g{\sqrt{g^2+\epsilon}}.
$$

转折尺度分别为 $|g|\approx\epsilon$ 与 $|g|\approx\sqrt\epsilon$。若两者数值都写 $10^{-4}$，转折点分别在 $10^{-4}$ 和 $10^{-2}$。根号外的稳定项与梯度同量纲，根号内的与梯度平方同量纲。

## 考场自查

核对初始化、步长与矩阵正定条件；把结果代回原更新式。
