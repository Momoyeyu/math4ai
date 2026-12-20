// Each question changes one number or one condition from its worked example.
interface Checkpoint {
  prompt: string;
  choices: [string, string, string];
  correct: 0 | 1 | 2;
  explanation: string;
}

export const practice: Record<string, Checkpoint> = {
  's2-linear': {
    prompt: '把函数换成 4x − 7y + 9。梯度的第二个分量是多少？',
    choices: ['4', '−7', '9'], correct: 1,
    explanation: '第二个分量是对 y 的偏导。4x 和 9 看成常数，只有 −7y 贡献 −7。',
  },
  's33-curvature': {
    prompt: 'f(x) = 3x²。在 x = 2 时，二阶导数是多少？',
    choices: ['12', '6', '144'], correct: 1,
    explanation: '一次导数是 6x，再求导是 6。12 是该点的一阶导，144 是它的平方。',
  },
  's2-hessian': {
    prompt: '把 −xy 改为 +5xy。Hessian 的第 1 行第 2 列变成多少？',
    choices: ['0', '10', '5'], correct: 2,
    explanation: '对 x 求导得 5y，再对 y 求导就得到 5。第 2 行第 1 列也应为 5。',
  },
  's2-stationary': {
    prompt: '某驻点的 Hessian 是对角矩阵，对角元为 −4 和 3。怎样分类？',
    choices: ['极小点', '鞍点', '极大点'], correct: 1,
    explanation: '两个特征值异号。沿一条方向上升，沿另一条下降，所以是鞍点。',
  },
  's2-lagrange': {
    prompt: '仍要最小化 x² + 2y²，若约束改成 x + y = 6，最优点在哪？',
    choices: ['(3, 3)', '(4, 2)', '(2, 4)'], correct: 1,
    explanation: '消去乘子得 2x = 4y，所以 x = 2y。代入 x + y = 6 得 y = 2，x = 4。',
  },
  's34-gram-exercise': {
    prompt: '矩阵的两行为 (1, 2) 和 (3, −1)。行 Gram 矩阵右上角填多少？',
    choices: ['10', '5', '1'], correct: 2,
    explanation: '取第一行和第二行的内积，得到 1 × 3 + 2 × (−1) = 1。另两个数来自自己与自己的内积。',
  },
  's1-quadratic-form': {
    prompt: '二次型 x² − 8xy + y² 写成对称矩阵，右上角填多少？',
    choices: ['−8', '4', '−4'], correct: 2,
    explanation: '交叉项由右上角和左下角共同产生。两个数相同且相加等于 −8，所以各填 −4。',
  },
  's2-quadratic': {
    prompt: '若 y = xᵀAx，A 对称且右上角为 3，Hessian 的右上角是多少？',
    choices: ['6', '1.5', '3'], correct: 0,
    explanation: 'H = A + Aᵀ = 2A。题目给的是矩阵元素，求二阶导时要乘 2。',
  },
  's1-pca-centering': {
    prompt: '两点改为 (2, 3)、(2, 7)。用竖直向上的单位方向投影，第一个点中心化后的坐标是多少？',
    choices: ['−2', '−4', '3'], correct: 0,
    explanation: '均值是 (2, 5)。第一个点减均值得 (0, −2)，与 (0, 1) 做内积得到 −2。',
  },
  's33-sheet-31': {
    prompt: '对 f(x) = (x + 1)²，从 x = 3 用学习率 0.25 走一步，新位置是多少？',
    choices: ['1', '−1', '2'], correct: 0,
    explanation: '梯度为 2(3 + 1) = 8。新点是 3 − 0.25 × 8 = 1。2 是这一步移动的距离。',
  },
  's31-quadratic': {
    prompt: '某坐标每步乘 −0.8，初值为 10。两步后这个坐标是多少？',
    choices: ['−6.4', '8', '6.4'], correct: 2,
    explanation: '第一步变成 −8，第二步再乘 −0.8 得 6.4。来回换边也可以收敛。',
  },
  's32-newton': {
    prompt: '在一维问题中，梯度是 12，二阶导数是 4。Newton 位移是多少？',
    choices: ['−3', '−12', '−48'], correct: 0,
    explanation: '解 4p = −12，得到 p = −3。这是位移，新位置还要加上起点。',
  },
  's33-adagrad': {
    prompt: '学习率是 1，稳定项为 0。某坐标的梯度只取 0 或 1，第 9 次出现 1 时，移动距离是多少？',
    choices: ['1/9', '1/3', '1'], correct: 1,
    explanation: '累计平方和是 9，分母是 √9 = 3，当步梯度为 1，所以移动距离为 1/3。',
  },
  's33-sheet-35': {
    prompt: '全批量、无动量的 RMSProp 在一个梯度恰为零的点，稳定项为正。下一步怎样？',
    choices: ['沿旧梯度移动', '必然跳出鞍点', '停在当前位置'], correct: 2,
    explanation: '分子就是当前梯度 0，分母为正，更新量等于 0。',
  },
  's1-evd': {
    prompt: '某个二阶块的特征值是 −3 和 5。它的行列式是多少？',
    choices: ['−15', '2', '15'], correct: 0,
    explanation: '行列式等于特征值的乘积，(−3) × 5 = −15。2 是两个特征值的和，即矩阵的迹。',
  },
  's1-svd-tall': {
    prompt: '若 AAᵀ 的特征值为 25、4、0，最大的奇异值是多少？',
    choices: ['25', '5', '625'], correct: 1,
    explanation: 'AAᵀ 的特征值是奇异值的平方。取非负平方根得到 5、2，最大的是 5。',
  },
  's2-ill-conditioned': {
    prompt: '最小奇异值改成 0.2。若标签只沿对应的右奇异方向变动 0.1，参数的变化长度是多少？',
    choices: ['0.02', '0.5', '5'], correct: 1,
    explanation: '这个方向的放大倍数是 1/0.2 = 5。参数变化长度是 0.1 × 5 = 0.5。',
  },
  's33-adam': {
    prompt: 'Adam 从零初始化，首步梯度 −4，学习率 0.1，忽略稳定项。首步位移是多少？',
    choices: ['0.4', '0.1', '−0.1'], correct: 1,
    explanation: '两份修正矩分别是 −4 和 16。位移为 −0.1 × (−4) / √16 = 0.1。',
  },
  's1-gram-schmidt': {
    prompt: '把 (3, 1) 投到 (1, 1) 的方向，投影向量是多少？',
    choices: ['(4, 4)', '(1, −1)', '(2, 2)'], correct: 2,
    explanation: '投影系数是 (3 + 1) / (1 + 1) = 2，再乘 (1, 1)。剩下的 (1, −1) 才是正交残差。',
  },
  's1-rotation': {
    prompt: '把向量 (2, 1) 绕原点逆时针旋转 90°，得到什么？',
    choices: ['(1, 2)', '(−1, 2)', '(1, −2)'], correct: 1,
    explanation: '取 cos 90° = 0、sin 90° = 1，旋转把 (x, y) 送到 (−y, x)。新旧长度都是 √5。',
  },
  's1-elimination': {
    prompt: '两行分别是 x + y = 3 和 2x − y = 0。第二行减去第一行的两倍，剩下哪个方程？',
    choices: ['−3y = 0', 'y = −6', '−3y = −6'], correct: 2,
    explanation: '左边是 2x − y − 2(x + y) = −3y，右边也要减两倍，得到 0 − 2 × 3 = −6。',
  },
  's1-svd-inverse': {
    prompt: '可逆方阵的两个奇异值为 5 和 2。逆矩阵的最大奇异值是多少？',
    choices: ['1/2', '1/5', '5'], correct: 0,
    explanation: '取倒数得到 1/5 和 1/2，再按从大到小排列。原来的最小奇异值对应逆矩阵的最大奇异值。',
  },
  's1-dictionary': {
    prompt: '三个奇异值为 9、4、3。仅保留第一项，重构误差的 Frobenius 范数是多少？',
    choices: ['25', '7', '5'], correct: 2,
    explanation: '舍掉 4 和 3，误差平方是 4² + 3² = 25。题目问范数，再开平方得到 5。',
  },
  's1-image-compression': {
    prompt: '一张 100 × 100 的单通道图，取 k = 10。按相同精度存两个因子，共存几个数？',
    choices: ['2 000', '1 000', '10 000'], correct: 0,
    explanation: '两个因子的尺寸分别为 100 × 10 与 10 × 100，需要把它们的元素数相加。',
  },
  's1-similarity': {
    prompt: '若 Aα₂ = 3α₁ − 2α₃，矩阵 B 的第二列从上到下怎样填？',
    choices: ['3，−2，0', '3，0，−2', '0，3，−2'], correct: 1,
    explanation: '按 α₁、α₂、α₃ 读系数。等式右边没有 α₂，所以中间是 0。',
  },
  's1-svd-rank-deficient': {
    prompt: '若正奇异值依次是 6、3、2，取秩 2 截断，平方重构误差为多少？',
    choices: ['4', '2', '13'], correct: 0,
    explanation: '只舍弃了奇异值 2 对应的一项。平方误差就是 2² = 4。',
  },
  's2-chain': {
    prompt: '若 h = xy，x = u²，y = u + 1，求 u = 1 时 h 对 u 的导数。',
    choices: ['5', '1', '4'], correct: 0,
    explanation: '两条路径的贡献是 y × 2u 与 x × 1。代入 u = 1 得 4 + 1 = 5。',
  },
  's2-gaussian': {
    prompt: '两个独立高斯观测的噪声方差分别为 1 和 4。加权平方误差里，第一项权重是第二项的几倍？',
    choices: ['2 倍', '1/4 倍', '4 倍'], correct: 2,
    explanation: '残差权重与方差的倒数成正比，1 除以 1/4 等于 4。',
  },
  's2-jacobian': {
    prompt: '若 f = u² + v²，u = x + y，v = 2x − y，在 (x, y) = (1, 0) 处，f 对 x 的偏导为多少？',
    choices: ['10', '2', '6'], correct: 0,
    explanation: '此处 u = 1、v = 2。两条路径相加得到 2u × 1 + 2v × 2 = 10。',
  },
  's2-minimum-norm': {
    prompt: '在 w₁ + w₂ = 6 的全部解里，哪个向量的二范数最小？',
    choices: ['(3, 3)', '(2, 4)', '(6, 0)'], correct: 0,
    explanation: '写成 (3 + t, 3 − t)，平方范数为 18 + 2t²。在 t = 0 时最小。',
  },
  's2-pca': {
    prompt: '协方差矩阵的特征值为 6、3、1。保留前两个方向能保留多少方差？',
    choices: ['90%', '60%', '30%'], correct: 0,
    explanation: '保留下来的两个特征值相加，再除以总和，得到 (6 + 3) / (6 + 3 + 1) = 90%。',
  },
  's2-ridge': {
    prompt: '原正规方程为 4w = 12。若系数 λ = 2，加入岭正则项后 w 为多少？',
    choices: ['6', '2', '3'], correct: 1,
    explanation: '在左边矩阵上加 λI，得到 (4 + 2)w = 12，解为 2。',
  },
  's2-saddle': {
    prompt: '原点是驻点。沿 (t, t) 和 (t, −t) 各走任意小的一步，前者损失变小，后者变大。原点是什么点？',
    choices: ['极小点', '鞍点', '极大点'], correct: 1,
    explanation: '从这个驻点出发，任意近处同时有较高值和较低值，故为鞍点。',
  },
  's31-metric': {
    prompt: '度量矩阵的对角元是 1 和 9。若只沿第二个坐标移动，加权长度为 1 的位移大小是多少？',
    choices: ['1/3', '1/9', '3'], correct: 0,
    explanation: '将第一坐标置零，约束变成 9p₂² = 1。开平方后得到 |p₂| = 1/3。',
  },
  's31-momentum': {
    prompt: '按课件的 Heavy-ball 约定，旧动量是 2，保留比例为 0.5，新梯度是 −1。新动量是多少？',
    choices: ['0', '0.5', '−1'], correct: 0,
    explanation: '新动量为 0.5 × 2 + (−1) = 0。这里新梯度前的系数是 1。',
  },
  's31-positive-direction': {
    prompt: '若某坐标的损失为 8x²，初值为 1，用步长 1 沿负梯度走，新坐标是多少？',
    choices: ['0', '−15', '15'], correct: 1,
    explanation: '当前梯度为 16，原值减去它得到 1 − 16 = −15。走得过远，平方误差反而增大。',
  },
  's31-precondition': {
    prompt: '二次函数主方向曲率为 1 和 25。若只给第二个梯度分量乘 c，要让两个有效曲率相等，c 取多少？',
    choices: ['5', '1/25', '1/5'], correct: 1,
    explanation: '两个方向的有效曲率为 1 和 25c。令 25c = 1 得 c = 1/25。',
  },
  's31-sgd-noise': {
    prompt: '独立有放回采样，批量从 4 增到 36。平均梯度的标准差变成原来的多少？',
    choices: ['3 倍', '1/3', '1/9'], correct: 1,
    explanation: '批量增大 9 倍，方差缩小为 1/9。标准差再开平方，得到 1/3。',
  },
  's32-condition': {
    prompt: '正定二次函数的最小、最大曲率分别为 2 和 8。最优固定步长是多少？',
    choices: ['1/4', '1/8', '1/5'], correct: 2,
    explanation: '让两端收缩因子等幅反号，1 − 2η = 8η − 1，所以 η = 2/10。',
  },
  's32-degenerate': {
    prompt: '在原点，x⁴ + y² 与 −x⁴ + y² 的 Hessian 相同。两者在原点分别是什么点？',
    choices: ['都是鞍点', '都是极小点', '极小点、鞍点'], correct: 2,
    explanation: '第一式非负且只在原点取零。第二式沿 x 轴为负、沿 y 轴为正，必须看回四次项。',
  },
  's32-double-well': {
    prompt: '一维局部模型的曲率为 −0.8。要让修正后的曲率严格为正，下面哪个 λ 可用？',
    choices: ['0.1', '0.8', '1'], correct: 2,
    explanation: '修正后的曲率是 −0.8 + λ，必须大于零。取 0.8 只得到零。',
  },
  's33-amsgrad': {
    prompt: 'ρ = 0.5，初始为零，前两次梯度平方是 8、0。第二步历史最大值是多少？',
    choices: ['4', '2', '8'], correct: 0,
    explanation: '移动平均先为 4，再变成 2。历史最大值保留较大的 4。',
  },
  's33-ascent': {
    prompt: '旧动量为 1，当前梯度为 −2，β₁ = 0.9。Adam 更新参数往哪走？',
    choices: ['负方向', '正方向', '不动'], correct: 0,
    explanation: '新动量 0.9 × 1 + 0.1 × (−2) = 0.7 为正，最终位移还带负号。',
  },
  's33-constant': {
    prompt: '每步梯度为 2，初始 m₀ = 0，β₁ = 0.5。第二步修正后的一阶矩为多少？',
    choices: ['1.5', '2', '1'], correct: 1,
    explanation: 'm₁ = 1，m₂ = 1.5。修正时除以 1 − 0.5² = 0.75，结果为 2。',
  },
  's33-decay': {
    prompt: '某坐标的预条件系数是 0.2，ηλ = 0.1，数据梯度为零。让 L2 梯度经过预条件后，参数每步乘几？',
    choices: ['0.98', '0.8', '0.9'], correct: 0,
    explanation: '代入 1 − ηλP，得到 1 − 0.1 × 0.2 = 0.98。解耦衰减才统一乘 0.9。',
  },
  's33-ema': {
    prompt: '旧的平方梯度平均为 1，下一次梯度平方为 9，ρ = 0.5。更新后是多少？',
    choices: ['9', '5', '4'], correct: 1,
    explanation: '新旧各占一半，得到 0.5 × 1 + 0.5 × 9 = 5。',
  },
  's33-epsilon': {
    prompt: '稳定项 ε = 0.0001 放在根号里。梯度绝对值为多少时，梯度平方正好等于 ε？',
    choices: ['0.0001', '0.01', '1'], correct: 1,
    explanation: '解 g² = 0.0001 得 |g| = 0.01。稳定项在根号外时才直接比较 |g| 与 ε。',
  },
  's33-moments': {
    prompt: '随机梯度的均值为 3，方差为 4。它的二阶矩是多少？',
    choices: ['7', '13', '9'], correct: 1,
    explanation: '二阶矩等于均值的平方加方差，3² + 4 = 13。',
  },
  's33-regret': {
    prompt: '若累计遗憾的上界是 C√T，平均到每轮后，上界是多少？',
    choices: ['C/T', 'C√T', 'C/√T'], correct: 2,
    explanation: '把累计量除以轮数 T。在线到批量的误差保证还需要凸性、独立抽样等条件。',
  },
  's33-rotation': {
    prompt: 'Adam 从零启动，学习率为 1，忽略稳定项。梯度是 (−2, 3)，首步位移是多少？',
    choices: ['(2, −3)', '(−1, 1)', '(1, −1)'], correct: 2,
    explanation: '逐分量用梯度除以自己的绝对值，再取负号，得到 (1, −1)。',
  },
  's33-scaling': {
    prompt: '参数满足 x = 4y，忽略稳定项。想让 Adam 在 y 坐标下的首步映回 x 后相同，学习率应怎样取？',
    choices: ['乘 4', '保持不变', '除以 4'], correct: 2,
    explanation: '首步只看梯度的符号，映回时位移还要乘 4，所以 y 的学习率要除以 4。',
  },
  's33-sheet-32': {
    prompt: '一维高斯函数 f(x) = exp(−x²/2) 在 0 处的二阶导数是多少？',
    choices: ['−1', '1', '0'], correct: 0,
    explanation: '二阶导为 (x² − 1)f(x)。代入 x = 0 和 f(0) = 1，得到 −1。',
  },
  's33-sheet-33': {
    prompt: '对 f(x) = x⁴ 从 x₀ = 2 开始，哪一个学习率能让第一步就到 0？',
    choices: ['1/8', '1/4', '1/16'], correct: 2,
    explanation: '梯度是 4 × 2³ = 32。解 2 − 32η = 0，得到 η = 1/16。',
  },
  's33-sheet-34': {
    prompt: 'μ = 2，L = 8，采用步长 1/L。强凸收敛界中，函数差每步至多乘多少？',
    choices: ['1/8', '1/4', '3/4'], correct: 2,
    explanation: '代入 1 − μ/L = 1 − 2/8 = 3/4。1/8 是步长。',
  },
  's33-weights': {
    prompt: '总梯度能量为 (4, 9)，权重和为 1。第一个坐标的最优权重是多少？',
    choices: ['2/5', '4/13', '3/5'], correct: 0,
    explanation: '按平方根分配，先得到 2 和 3，再归一化。第一个权重是 2/(2 + 3)。',
  },
  's34-blocking-exercise': {
    prompt: '把 512 × 768 的矩阵切成 256 × 256 的方块，一共有几块？',
    choices: ['5', '6', '12'], correct: 1,
    explanation: '沿行分 2 份，沿列分 3 份。相乘得到 6 块，左右两份统计量不参与块数计算。',
  },
  's34-cached-root': {
    prompt: '若方向的范数为 8，要把它的长度嫁接成 2，应给方向乘几？',
    choices: ['1/2', '1/4', '4'], correct: 1,
    explanation: '目标长度除以原长度，2/8 = 1/4。乘正数只改变长度。',
  },
  's34-exponent': {
    prompt: '三阶张量沿三个维度做对称修正，每侧指数取多少才能在标量情形合成 −1/2？',
    choices: ['−1/3', '−1/4', '−1/6'], correct: 2,
    explanation: '将总指数 −1/2 平分给 3 个维度，得到 −1/6。',
  },
  's34-instant-svd': {
    prompt: '只看当前梯度且不加阻尼。一个正奇异值是 9，经过左右两侧修正后变成多少？',
    choices: ['3', '9', '1'], correct: 2,
    explanation: '左右各缩放 9 的负二分之一次幂，即 1/3。结果为 (1/3) × 9 × (1/3) = 1。',
  },
  's34-kfac-bridge': {
    prompt: '输入长度 3，输出长度 2。单样本权重梯度 δaᵀ 的形状是什么？',
    choices: ['6 × 6', '3 × 2', '2 × 3'], correct: 2,
    explanation: '反传量 δ 是 2 行 1 列，aᵀ 是 1 行 3 列，相乘得到 2 行 3 列。',
  },
  's34-memory': {
    prompt: '权重矩阵是 4 × 4。仅存 Shampoo 两侧统计量，一共多少个数？',
    choices: ['32', '256', '16'], correct: 0,
    explanation: '左右各一张 4 × 4 方阵，合计 32。完整矩阵按 16 × 16 存才是 256。',
  },
  's34-rotated-valley': {
    prompt: '曲率为 2 和 18。若两个方向的曲率都缩小为原来的一半，新的条件数是多少？',
    choices: ['1', '9', '4.5'], correct: 1,
    explanation: '缩放后为 1 和 9。两个方向乘相同倍数，不改变它们的比。',
  },
  's34-row-column': {
    prompt: 'G 有 2 行 3 列。左统计 GGᵀ 的形状是什么？',
    choices: ['2 × 2', '2 × 3', '3 × 3'], correct: 0,
    explanation: '用 2 × 3 乘 3 × 2，结果为 2 × 2，记录两行之间的内积。',
  },
  's34-scale-exercise': {
    prompt: '所有梯度都放大 3 倍。若想保持相同的 Shampoo 更新，原来的正阻尼要乘几？',
    choices: ['3', '1', '9'], correct: 2,
    explanation: '每个 Gram 矩阵都含两个梯度因子，因此累计项放大 9 倍，阻尼也要同比例缩放。',
  },
  's34-two-steps': {
    prompt: '若某格旧参数为 0，修正梯度为 −0.05，学习率为 0.1，新参数是多少？',
    choices: ['0.005', '−0.05', '−0.005'], correct: 0,
    explanation: '参数减去学习率乘修正梯度，0 − 0.1 × (−0.05) = 0.005。',
  },
  's34-vec-descent': {
    prompt: '矩阵第一行为 (1, 2)，第二行为 (3, 4)。按列向量化后，顺序是什么？',
    choices: ['1, 2, 3, 4', '4, 3, 2, 1', '1, 3, 2, 4'], correct: 2,
    explanation: '按列堆叠，先收集第一列 1、3，再接第二列 2、4。',
  },
};
