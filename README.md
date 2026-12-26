# math4ai · Math for AI

[在线题库](https://momoyeyu.github.io/math4ai/)

《人工智能数学方法》的课件例题、题解、随堂练习和知识词典。每题标明课件页码。补充算例和课件笔误在相应位置说明。

## 怎么复习

赶时间可以[只练期中前的一、二星题](https://momoyeyu.github.io/math4ai/?scope=pre&view=stars&level=basic)，共 14 题。

初次打开默认看「期中前」。在顶部切换「期中前」「期中后」「全部」，题库、基础速查和词典会同步更新，共用的数学基础在两个范围内都可以查。切换范围不清空进度。手动选择的范围和深浅色保存在当前浏览器，链接中指定的范围优先。

- [期中前复习路线](https://momoyeyu.github.io/math4ai/?scope=pre&view=path)按期中练习的六组考点选出 22 道题。点每组题号打开对应的[解题要点](https://momoyeyu.github.io/math4ai/common/midterm/?scope=pre)。题号对应练习卷考点，列表里的练习沿用各自课件的题设。
- [从易到难](https://momoyeyu.github.io/math4ai/?scope=pre&view=stars)列出当前范围的所有题。1 星直接代入，2 星基础手算，3 星多步计算，4 星综合推导，5 星长证明或复杂计算。星级只估计做题难度。
- [按课件](https://momoyeyu.github.io/math4ai/?scope=all&view=chapter)按原始出处展示全库。可以叠加关键词、星级和未掌握筛选。点「下一题」或返回列表时会保留范围和筛选。
- [期中后](https://momoyeyu.github.io/math4ai/?scope=post&view=chapter)保留迭代优化、Adam、Shampoo 等练习。

题库暂按练习卷中的考点划分复习范围，模块三是否全部在考试范围内仍待确认。当前「期中前」包括 S1、S2 和两道涉及 Hessian 判别、梯度 Lipschitz 常数的跨章练习，共 27 题。「期中后」有 39 题。如果想补齐第三模块，可直接打开[模块三题目](https://momoyeyu.github.io/math4ai/?scope=all&view=chapter&q=模块三)。这里统计的是题库已收录的内容。

先试着写第一行，卡住就点「第一步提示」或带虚线的词。看懂后收起解答，独立重做并完成随堂练习。换个数字还能算对，再在题目页或题单左侧标记为已掌握。

## 本地运行与部署

需要 Node.js 22、npm 和 Make。在题库目录运行 `make dev`，打开终端输出的本地地址。首次运行或锁文件更新时，Make 会用 `npm ci` 安装依赖。

| 命令 | 用途 |
| --- | --- |
| `make` | 查看可用命令 |
| `make install` | 安装依赖 |
| `make dev` | 启动开发服务器 |
| `make check` | 检查类型、内容结构和自动化测试 |
| `make build` | 生成静态文件 |
| `make preview` | 构建并预览产物 |
| `make deploy` | 先检查，再生成可部署的 `dist/` |

推送到 `master` 后，GitHub Actions 检查并构建站点，再发布到 GitHub Pages。如需本地检查 Pages 子路径，运行 `MATH4AI_PAGES=1 make preview`，再打开终端显示的 `/math4ai/` 地址。

分数、矩阵与多行公式在构建时由 KaTeX 生成。已掌握标记存在当前浏览器中。「复制提问」会带上题目、课件页码和你写下的疑问。

## 维护内容

- `src/content/problems/` 每题一篇 Markdown。同一题干的子问或重复讲解放在同一篇。可选字段 `shortTitle` 供题单使用，详情页仍显示完整标题，长短标题均可检索。
- `src/content/common/` 基础速查，由题目的 `basics` 字段连接。
- `src/content/cards/` 维护知识卡片，一张一份 Markdown。填写 `title`、`category`、`source` 和简短的 `summary`。可选 `aliases` 指定别名，可选 `formula` 放一条不带美元分隔符的 TeX 公式。Markdown 正文写详情页的原理、完整公式和例子。
- `src/content.config.ts` 校验元数据。新增题需填写题名、章节、章内顺序、来源、整数星级 `difficulty`（1–5）、第一步提示 `summary` 和基础索引 `basics`。
- 题目采用「题目」「解题过程」「考场自查」三段。补充算例要注明。行内公式用单个美元符号，块公式用独占行的双美元符号，多行公式用 KaTeX 的 aligned 环境。
- `src/lib/review.ts` 维护复习路线、星级、范围和筛选。新增题自动进入按课件和从易到难视图。调整期中分界时修改 periodOf 及对应路线，同时复查 src/lib/reference.ts 内的词卡、速查归属。
- `src/lib/practice.ts` 按题目文件名维护随堂练习，每题包含一道变式、三个选项、从 0 开始的正确选项索引和解析。
- `src/components/examples/` 维护驻点截线、投影、内积与迭代图解。静态页面生成正文与公式，图解和随堂练习进入视野后再启用交互。

首页「词典」可搜索词条与别名。题解和基础速查中的普通文字会自动匹配卡片标题与别名。点虚线词条打开速查弹窗，再点「查看详情」看原理与例子。已有链接、代码和数学公式中的文字会跳过。重叠关键词优先匹配较长的词，同一个别名只能属于一张卡片。

## 课件范围

2026-11-22 从北邮云邮教学空间的「人工智能数学方法」课程主页下载。该页列出模块一至三。后续课件可以照相同格式继续加入。题页以 PDF 的物理页码标注出处。

| 课程页文件 | 本地原件 | 页数 |
| --- | --- | ---: |
| AImath-S1.pdf | sources/S1.pdf | 138 |
| AImath-S2(1).pdf | sources/S2.pdf | 129 |
| AImath-S3.1-3.2.pdf | sources/S31-32.pdf | 43 |
| AImath-S3.3(2).pdf | sources/S33.pdf | 57 |
| AImath-S3.4(1).pdf | sources/S34.pdf | 31 |

当前 3.4 以 Shampoo 为主题。课件原件放在本地 `sources/`，由 Git 忽略。
