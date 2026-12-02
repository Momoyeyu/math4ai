# math4ai · Math for AI

[在线题库](https://momoyeyu.github.io/math4ai/)

人工智能数学方法的课件例题、题解和知识词典。按模块查题，也可以直接搜 SVD、Hessian、Adam 或 Shampoo。先写出第一步，再用题解补齐推导。每题附「考场自查」，用来检查是否能脱稿完成。

## 本地运行与部署

需要 Node.js 22、npm 和 Make。在题库目录运行 `make dev`，打开终端输出的本地地址。首次运行或锁文件更新时，Make 会用 `npm ci` 安装依赖。

| 命令 | 用途 |
| --- | --- |
| `make` | 查看可用命令 |
| `make install` | 安装依赖 |
| `make dev` | 启动开发服务器 |
| `make check` | 检查类型和内容结构 |
| `make build` | 生成静态文件 |
| `make preview` | 构建并预览产物 |
| `make deploy` | 先检查，再生成可部署的 `dist/` |

推送到 `master` 后，GitHub Actions 检查并构建站点，再发布到 GitHub Pages。如需本地检查 Pages 子路径，运行 `MATH4AI_PAGES=1 make preview`，再打开终端显示的 `/math4ai/` 地址。

分数、矩阵与多行公式在构建时由 KaTeX 生成。已掌握标记存在当前浏览器中。「复制提问」会带上题目、课件页码和你写下的疑问。

## 维护内容

- `src/content/problems/` 每题一篇 Markdown。同一题干的子问或重复讲解放在同一篇。
- `src/content/common/` 基础速查，由题目的 `basics` 字段连接。
- `src/content/cards/` 维护知识卡片，一张一份 Markdown。填写 `title`、`category`、`source` 和简短的 `summary`。可选 `aliases` 指定别名，可选 `formula` 放一条不带美元分隔符的 TeX 公式。Markdown 正文写详情页的原理、完整公式和例子。
- `src/content.config.ts` 校验元数据。新增题需要题名、章节、章内顺序、来源、解题入口和基础索引。
- 题目采用「题目」「解题过程」「考场自查」三段。补充算例要注明。行内公式用单个美元符号，块公式用独占行的双美元符号，多行公式用 KaTeX 的 aligned 环境。
- 静态页面负责正文与公式，React 处理搜索、掌握标记和提问复制。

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
