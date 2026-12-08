**语言 / Language:** [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-Hant.md) | [日本語](README.ja.md)

# 世界线（Worldline）— 三条已收录的升学路

世界线展示中国高中生实际在走的三条升学路径：信息学竞赛、强基计划和综合评价招生。每条路给出时间线、资源清单和适合/不适合的条件。站内所有数字都由仓库里的五个 JSON 文件计算得出，运行时不抓取任何数据。

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![DNDL](https://img.shields.io/badge/DNDL-3.0-4238FF)](https://github.com/dreamnight16/dreamnight-design)
[![Tests](https://img.shields.io/badge/tests-Vitest-6E9F18)](https://vitest.dev/)

![世界线首页，1440×900](docs/screenshots/home-1440.png)

*首页生产构建，1440×900，2026-12-08 由本仓库代码构建并截图。*

## 已经实现的部分

- 三条赛道：信息学竞赛（竞赛）、强基计划（招生）、综合评价招生（招生）。
- 八条资源，带类型、费用、链接和所属赛道。
- 十一个时间线节点，覆盖六个年级时段，可按年级筛选。
- 对比页把三条赛道放在同一组字段上；结构化院校记录为 0、专业字段为 0，因为数据里确实没有这两类内容。
- 快速查找页在浏览器内用关键词匹配内置的赛道和资源文本。不需要模型、API Key，也不发网络请求。
- 404 页，以及搜索无结果时的空态。

## 数据规模与边界

| 赛道 | 类型 | 关键节点 | 资源 | 数据覆盖 |
|---|---|---|---|---|
| 信息学竞赛 | 竞赛 | 6 | 3 | CSP-J/S 到 NOI，含训练与省份差异说明 |
| 强基计划 | 招生 | 6 | 2 | 政策概述与报考时间线 |
| 综合评价招生 | 招生 | 4 | 2 | 院校示例与报考时间线 |

资源库中免费 6 条、部分免费 2 条、付费 0 条；按类型是官方 3 条、工具 2 条、文章 1 条、社区 1 条、课程 1 条。

强基概述里写着“由39所双一流高校招生”。这句话来自源 JSON 文本，仓库里没有这 39 所的名单，也没有单校数据。对比页把这个缺口显示为 0，不补造院校或专业字段。

## 页面与状态

![对比页，1440×900](docs/screenshots/compare-1440.png)

*对比页：三条赛道使用同一组字段，展示起点、终点、节点数量和资源成本。*

![强基计划详情页，1440×900](docs/screenshots/track-strong-base-1440.png)

*赛道详情：背景、六个关键节点、适合与不适合的条件、两条资源、四个共享时间线节点。*

| 移动端：资源无匹配 | 移动端：404 |
| --- | --- |
| ![资源空态，390×844](docs/screenshots/resources-empty-390.png) | ![404 页，390×844](docs/screenshots/not-found-390.png) |

更多截图：[移动端首页](docs/screenshots/home-390.png)、[资源库](docs/screenshots/resources-1440.png)、[时间线](docs/screenshots/timeline-1440.png)、[时间线抽屉](docs/screenshots/drawer-1440.png)、[移动端对比](docs/screenshots/compare-390.png)、[终端主题首页](docs/screenshots/home-1440-terminal.png)、[终端主题时间线](docs/screenshots/timeline-1440-terminal.png)。

## 设计

界面使用 DNDL 3.0（Precision Paper）。固定层按字节放在 `public/vendor/dndl3/`（`tokens.css`、`dndl.css`、`js/dndl.js` 与 `assets/fonts/`），来自 dreamnight-design 提交 3c4937b（3.0.0-rc.1）。产品 CSS 只消费 `var(--d3-*)` Token，不就地改数值。迁移决策与偏离项记录在 [docs/DNDL-DECISIONS.md](docs/DNDL-DECISIONS.md)。

![终端主题首页](docs/screenshots/home-1440-terminal.png)

*同一构建的终端主题：固定层翻转画布与墨色，不改变构图。*

页面的对象模型记录在 [docs/dndl-object-map.md](docs/dndl-object-map.md)：Track、ResourceEntry、GlobalTimelineNode、Query、Comparison，以及它们的属性、关系、动作和空间规则。

外壳由 rail、顶栏和页列组成。标题用宋体，正文与控件用无衬线，计数用窄体，日期与标识用等宽。圆角为 0，控件高 28/32/40/48，青色只标状态。时间线抽屉可用键盘操作：Enter 打开，焦点进入标题；Esc 关闭并把焦点还给触发行。下图是同一构建的终端主题。

## 技术栈

| 层 | 实现 |
|---|---|
| 框架 | Next.js 14.2.35（App Router） |
| 界面 | React 18、TypeScript 5.5、Tailwind CSS 3.4、lucide-react 0.400 |
| 测试 | Vitest 1.6 |
| 数据 | src/data 下的静态 JSON；无数据库、API 或运行时抓取 |
| 设计 | 仓库内固定的 DNDL 3.0 固定层（tokens、CSS、JS、字体） |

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

2026-12-08 在本地 Windows 工作副本上执行。受 F: 盘安装停滞与宿主沙箱子进程限制，构建、类型和测试命令在 C: 镜像副本中执行；镜像源码与本仓库一致。以下是本地结果，不是 CI 或部署结果。

| 检查 | 命令 | 结果 |
|---|---|---|
| 单元测试 | Vitest 1.6（预编译测试） | 4 个文件、32 个测试通过，退出码 0 |
| 类型检查 | `tsc --noEmit` | 退出码 0 |
| 生产构建 | `next build` | 生成 9 个页面，退出码 0 |
| 视觉审计 | `dndl3_audit.mjs` + Edge，生产服务器 | 1440 下 12 个路由/主题组合、390 下 12 个：0 违规；未知赛道的 404 页由应用渲染并单独截图 |
| 控制台 | 审计脚本 | 被检查路由无 console error |
| 键盘抽屉 | Playwright | Enter 打开对话框，焦点进入标题；Esc 关闭，焦点回到时间线行 |

## 限制

- 数据是静态的。新增赛道或资源要改 JSON 再重新构建；没有后台或采集管线。
- 目前只有三条赛道。艺考、体育、出国、职教没有数据，筛选后显示空态。
- “39 所双一流高校”不是结构化名单；没有院校记录和专业字段可查。
- 界面只有简体中文。其他语言的 README 描述同一套软件，不改变界面语言。
- 截图使用无头 Chromium（Edge），尺寸 1440×900 与 390×844；未测试 Safari、Firefox 和真机。
- 未做部署、统计、用户测试或压力测试。

## 项目结构

    src/app/                 路由：/、/compare、/resources、/timeline、/tracks/[id]、/ask、not-found
    src/components/          layout、home、resources、timeline、track、ask、shared
    src/data/                三个赛道文件、资源索引、时间线索引
    src/lib/                 数据加载、赛道视图合并、查找、主题
    public/vendor/dndl3/     固定版本的 DNDL 3.0 tokens、CSS、JS、字体
    docs/                    对象表、迁移决策与截图
    docs/screenshots/        本 README 使用的生产构建截图

## 相关项目

- [歧点（Divergence）](https://github.com/dreamnight16/career-compass) — 大学生职业规划

## License

[MIT](./LICENSE)
