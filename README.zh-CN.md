**语言 / Language:** [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-Hant.md) | [日本語](README.ja.md)

# 世界线（Worldline）— 三条已收录的升学路

世界线展示中国高中生实际在走的三条升学路径：信息学竞赛、强基计划和综合评价招生。每条路给出时间线、资源清单和适合/不适合的条件。站内所有数字都由仓库里的五个 JSON 文件计算得出，运行时不抓取任何数据。

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![DNDL](https://img.shields.io/badge/DNDL-4.0-0098DC)](https://github.com/dreamnight16/dreamnight-design)
[![Tests](https://img.shields.io/badge/tests-Vitest-17764D)](https://vitest.dev/)

![世界线首页，1440×900](docs/screenshots/dndl4/home-1440.png)

*首页生产构建，1440×900，2026-12-19 由本仓库代码构建并截图。*

## 已经实现的部分

- 三条赛道：信息学竞赛（竞赛）、强基计划（招生）、综合评价招生（招生）。
- 八条资源，带类型、费用、链接和所属赛道。
- 十一个时间线节点，覆盖六个年级时段，可按年级筛选。
- 并排对照页把三条赛道放在同一组字段上；结构化院校记录为 0、专业字段为 0，因为数据里确实没有这两类内容。
- 快速查找页在浏览器内用关键词匹配内置的赛道和资源文本。不需要模型、API Key，也不发网络请求。
- 404 页，以及筛选与搜索无结果时的空态。

## 数据规模与边界

| 赛道 | 类型 | 关键节点 | 资源 | 数据覆盖 |
|---|---|---|---|---|
| 信息学竞赛 | 竞赛 | 6 | 3 | CSP-J/S 到 NOI，含训练与省份差异说明 |
| 强基计划 | 招生 | 6 | 2 | 政策概述与报考时间线 |
| 综合评价招生 | 招生 | 4 | 2 | 院校示例与报考时间线 |

资源库中免费 6 条、部分免费 2 条、付费 0 条；按类型是官方 3 条、工具 2 条、文章 1 条、社区 1 条、课程 1 条。

表中“资源”列统计各赛道文件内列出的条目。并排对照页还会按 URL 合并资源库，因此信息学竞赛在那里显示 4 条，多出的一条是 AcWing。

强基概述里写着“由39所双一流高校招生”。这句话来自源 JSON 文本，仓库里没有这 39 所的名单，也没有单校数据。并排对照页把这个缺口显示为 0，不补造院校或专业字段。

## 页面与状态

![并排对照页，1440×900](docs/screenshots/dndl4/compare-1440.png)

*并排对照页：三条赛道使用同一组字段，展示起点、终点、节点数量和资源成本。*

![强基计划详情页，1440×900](docs/screenshots/dndl4/track-strong-base-1440.png)

*赛道详情：背景、六个关键节点、适合与不适合的条件、两条资源、四个共享时间线节点。*

| 移动端：资源无匹配 | 移动端：404 |
| --- | --- |
| ![资源空态，390×844](docs/screenshots/dndl4/resources-empty-390.png) | ![404 页，390×844](docs/screenshots/dndl4/not-found-390.png) |

更多截图：[移动端首页](docs/screenshots/dndl4/home-390.png)、[资源库](docs/screenshots/dndl4/resources-1440.png)、[移动端资源库](docs/screenshots/dndl4/resources-390.png)、[时间线](docs/screenshots/dndl4/timeline-1440.png)、[时间线节点详情](docs/screenshots/dndl4/timeline-dialog-1440.png)、[移动端时间线](docs/screenshots/dndl4/timeline-390.png)、[快速查找](docs/screenshots/dndl4/ask-1440.png)、[移动端快速查找](docs/screenshots/dndl4/ask-390.png)、[移动端并排对照](docs/screenshots/dndl4/compare-390.png)、[移动端导航抽屉](docs/screenshots/dndl4/nav-drawer-390.png)。

## 设计

界面使用 DNDL 4.0（明日方舟本体界面语言）。固定层按字节放在 `public/vendor/dndl4/`（`tokens.css`、`dndl.css`、`js/dndl.js`、`assets/icons.svg`、`assets/mark.svg`、`assets/favicon.svg` 与 `assets/fonts/`），来自 dreamnight-design 提交 `44ae52b`。产品 CSS 只消费 `var(--dndl-*)` 语义 Token，不就地改数值。迁移决策与偏离项记录在 [docs/DNDL-DECISIONS.md](docs/DNDL-DECISIONS.md)。

外壳由 ink 顶栏（含导航与移动端抽屉）、纸面页面列和 ink 页脚组成；首页以 ink hero 开场，下接三条赛道的目录。字体分三角色：中文用 Noto Sans SC，拉丁展示字与数字用 Saira，时间、日期与元数据用 IBM Plex Mono。圆角为 0，阴影已移除，黄色只用于填充与状态，红色只给错误。图标全部来自固定层雪碧图。

各页保留自己的构图：资源库是带筛选栏的目录，并排对照是档案式表格，快速查找是表单面板，时间线是列表加原生详情对话框，赛道详情是档案面板栅格。时间线详情与移动端导航都是原生 dialog：Enter 打开，焦点进入其中；Esc 关闭并把焦点还给触发元素。

页面的对象模型记录在 [docs/dndl-object-map.md](docs/dndl-object-map.md)：Track、ResourceEntry、GlobalTimelineNode、Query、Comparison，以及它们的属性、关系、动作和空间规则。

## 技术栈

| 层 | 实现 |
|---|---|
| 框架 | Next.js 14.2.35（App Router） |
| 界面 | React 18、TypeScript 5.5、Tailwind CSS 3.4 |
| 测试 | Vitest 1.6 |
| 数据 | src/data 下的静态 JSON；无数据库、API 或运行时抓取 |
| 设计 | 仓库内固定的 DNDL 4.0 固定层（tokens、CSS、JS、图标、字体） |

## 本地运行

要求 Node.js 18.17 或更高版本，以及 npm。

    git clone https://github.com/dreamnight16/edutrack.git
    cd edutrack
    npm install
    npm run dev

浏览器打开 http://localhost:3000。

生产构建：

    npm run build
    npm run start

检查：

    npm test
    npm run typecheck

## 验证结果

2026-12-19 在本地 Windows 工作副本上执行。由于 F: 盘（exFAT）上 `npm install` 停滞，命令与截图在 C: 镜像 `C:\dev\edutrack-deps` 中执行；镜像源码与本仓库同步，F: 工作副本不含 `node_modules`。以下是本地结果，不是 CI 或部署结果。

| 检查 | 命令 | 结果 |
|---|---|---|
| 单元测试 | `npm test`（Vitest 1.6.1） | 4 个文件、32 个测试通过，退出码 0 |
| 类型检查 | `npm run typecheck`（`tsc --noEmit`） | 退出码 0 |
| 生产构建 | `npm run build`（`next build`） | 退出码 0；生成 8 个路由与 `/icon.svg`（9/9）；共享 First Load JS 87.3 kB |
| DNDL 4.0 审计 | `node F:/dev/tools/audit-dndl4.mjs F:/dev/repos/edutrack` | 退出码 0；0 个错误；1 条警告（`CHANGELOG.md` 0.3.0 节的历史旧版固定层记录，未改写） |
| 运行时截图 | `next start` 后运行 `node F:/dev/tools/shot.mjs` | `docs/screenshots/dndl4/` 共 15 张；字体加载成功、`failed=[]`、1440 与 390 均无页面横向溢出；均取自最终构建 |
| 交互检查 | headless Edge 下的 CDP 脚本 | 33 项通过、0 项失败；0 个外部请求；仅有的控制台错误是特意访问 `/tracks/nope` 的 404 响应 |

## 限制

- 数据是静态的。新增赛道或资源要改 JSON 再重新构建；没有后台或采集管线。
- 目前只有三条赛道。艺考、体育、出国、职教没有数据，筛选后显示空态。
- “39 所双一流高校”不是结构化名单；没有院校记录和专业字段可查。
- 界面只有简体中文。其他语言的 README 描述同一套软件，不改变界面语言。
- 截图使用无头 Chromium（Edge），尺寸 1440×900 与 390×844；未测试 Safari、Firefox 和真机。
- 未做部署、统计、用户测试或压力测试。
- 没有运行时主题切换：页面使用纸面表面，顶栏、页脚与首页 hero 固定为 ink 表面。

## 项目结构

    src/app/                 路由：/、/compare、/resources、/timeline、/tracks/[id]、/ask、not-found
    src/components/          layout、home、resources、timeline、track、ask、shared
    src/data/                三个赛道文件、资源索引、时间线索引
    src/lib/                 数据加载、赛道视图合并、查找、标签
    public/vendor/dndl4/     固定版本的 DNDL 4.0 tokens、CSS、JS、图标、字体
    docs/                    对象表、迁移决策与截图
    docs/screenshots/dndl4/  本 README 使用的生产构建截图

## 相关项目

- [歧点（Divergence）](https://github.com/dreamnight16/career-compass) — 大学生职业规划

## License

[MIT](./LICENSE)
