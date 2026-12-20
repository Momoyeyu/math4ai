---
title: "稳定项在根号内外"
chapter: "3.3"
order: 322
difficulty: 3
source: "S3.3 · PDF 第 45 页"
summary: 分别让分母里的两项同量级，求出稳定项开始主导的梯度大小。
basics: ["derivatives", "gradient-descent"]
---

## 题目

比较 $p_{\rm out}=-\eta g/(|g|+\epsilon)$ 与 $p_{\rm in}=-\eta g/\sqrt{g^2+\epsilon}$。两处稳定项的数值都取 $10^{-4}$、$\eta>0$。求转折尺度，比较极小梯度的位移，并说明量纲为何不同。

## 解题过程

### 1. 根号外比较梯度与稳定项

当 $|g|\gg\epsilon$，$|p_{\rm out}|/\eta=|g|/(|g|+\epsilon)\approx1$；当 $|g|\ll\epsilon$，该比值约为 $|g|/\epsilon$。转折发生在 $|g|\approx\epsilon=10^{-4}$。

### 2. 根号内比较梯度平方与稳定项

这次比较的是 $g^2$ 与 $\epsilon$。当 $g^2\gg\epsilon$，位移幅度约为 $\eta$；当 $g^2\ll\epsilon$，幅度约为 $\eta|g|/\sqrt\epsilon$。转折在 $|g|\approx\sqrt\epsilon=10^{-2}$，比上一种大100倍。

### 3. 代一个小梯度核对差别

取 $|g|=10^{-4}$（用于代入检查），根号外的归一化位移为
$$
\frac{|p_{\rm out}|}{\eta}=\frac{10^{-4}}{10^{-4}+10^{-4}}=\frac12.
$$

根号内为
$$
\frac{|p_{\rm in}|}{\eta}=\frac{10^{-4}}{\sqrt{10^{-8}+10^{-4}}}=\frac1{\sqrt{10001}}\approx0.0099995.
$$

同一个数值稳定项并不产生相近更新。

### 4. 检查相加项量纲

根号外 $|g|+\epsilon$ 要求 $\epsilon$ 与梯度同量纲；根号内 $g^2+\epsilon$ 要求 $\epsilon$ 与梯度平方同量纲。若记梯度量纲为 $[G]$，两者分别为 $[G]$ 与 $[G]^2$。因此不能把一个实现的稳定项数值原封不动搬到另一个实现。

## 考场自查

当 $g=0$，两个位移都为0。当 $|g|=10^{-2}$，根号内比值恰为 $1/\sqrt2$，根号外为 $100/101$，可据此检查转折点。
