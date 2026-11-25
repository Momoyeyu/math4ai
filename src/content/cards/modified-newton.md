---
title: "修正 Newton"
aliases: ["正定修正", "阻尼修正"]
category: "optimization"
summary: "给 Hessian 加足够大的对角平移，使局部模型成为碗形，再配合线搜索控制步长。"
source: "S3.1–3.2 · PDF 第 36–39 页"
formula: |-
  B=H+\lambda I\succ0,\qquad Bp=-g
---

须取 $\lambda\ge0$ 且 $\lambda>-\lambda_{\min}(H)$；若原 Hessian 已正定可取零。非零梯度时 $g^\top p=-g^\top B^{-1}g<0$。

双阱 $q(x)=(x^2-1)^2/4$ 在 $x=.2$ 处 $g=-.192,H=-.88$，原 Newton 步为 $-.21818$，反向爬向山顶。加 $\lambda=1$ 得 $B=.12,p=1.6$，方向正确，但全步到1.8仍过远。因此还要回溯。
