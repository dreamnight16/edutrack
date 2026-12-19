# DNDL 4.0 迁移决策记录

本文件记录 edutrack 迁移到 DNDL 4.0（Arknights interface language）时的结构改动、偏离项、环境限制与验收证据。规则依据为 dreamnight-design 的 `SPEC.md`、`SKILL.md`、`AGENTS.md`；固定层数值以该仓库 `dndl-4.0` 分支的 `tokens.css`、`dndl.css`、`js/dndl.js` 与 `assets/` 为准。迁移前的 3.0 决策记录保留在 Git 历史（提交 `d1891ce`），不再作为执行依据。

## 基线

| 项 | 值 |
| --- | --- |
| DNDL 版本 | 4.0（Arknights interface language） |
| dreamnight-design 提交 | `44ae52b`（`fix(dndl): make drawer close button transparent on ink header`；仅 `dndl.css` 抽屉头部按钮两行，其余文件与 `5a03c98` 一致） |
| tokens.css SHA256 | `211673D5C41E0CCF4B546F543DA29C0EF545FFD0CB921155BA00BD0A17AC8F92` |
| dndl.css SHA256 | `CDA01DD2A4ED6D01903EBDD8DBE315F8796F58C682C1B96A26F600B6B605042D` |
| js/dndl.js SHA256 | `C8F1EF54DA518A1460E7A276F2950AF12F0931C38D8F42AFB0E36B30C9631072` |
| assets/icons.svg SHA256 | `C6A77DF5D0B39CB6FB1B8E24C5A587D76E7739EDA8D99EEACB05C2939380B96B` |
| assets/favicon.svg SHA256 | `AA6D92781A7E2C8735AC80CBFBB49B6813B71B9A1C4FF3B4F2FA170FF60B48EB` |
| 固定层位置 | `public/vendor/dndl4/`（整目录原样复制，共 10 个文件，未手改） |
| 字体 | `assets/fonts/noto-sans-sc-sub.woff2`、`saira-var.ttf`、`plex-mono.woff2`、`Saira-OFL.txt` |
| 旧 vendor | 已删除旧版固定层目录；源码与样式中无旧前缀或旧 Token 引用 |

## 迁移范围

- 外壳与页面：`src/app/layout.tsx`、7 个路由页面、`not-found.tsx`、`src/app/globals.css`（重写，634 行）、`src/app/icon.svg`、`tailwind.config.ts` 注释。
- 组件：修改 20 个组件，新增 `src/components/shared/Icon.tsx`，删除 `TopBar.tsx`、`LoadingSkeleton.tsx`、`TagBadge.tsx`。
- 主题数据：`src/lib/theme.ts` 移除 3.0 的分类 tone 映射，只保留分类/类型/费用/年级标签与排序。
- 依赖：移除不再使用的 `lucide-react`；图标改用固定层 `assets/icons.svg` 雪碧图。
- 文档产物：删除旧 3.0 截图与 `docs/audit/`，重写本文件与 `docs/dndl-object-map.md`，四语言 README 更新截图引用与设计说明。
- 未改：`src/data/*.json`、`src/types/index.ts`、`src/lib/{tracks,resources,timeline,trackView,ask,site}.ts`、4 个测试文件 32 条断言、5 个导航路由与 URL。

## 结构决定与偏离项

| # | 条款 | 决定 | 原因 | 影响 | 截图 |
| --- | --- | --- | --- | --- | --- |
| 1 | COL/级联 | 固定层两份 CSS 由 `src/app/globals.css` 顶部 `@import url("/vendor/dndl4/tokens.css")` 与 `@import url("/vendor/dndl4/dndl.css")` 引入，不再在 `<head>` 手写 `<link>` | Next.js 开发模式把注入的 `app/layout.css` 排在手写 `<link>` 之前，同优先级的固定层 `.dndl-card` 覆盖了产品 `.ed-route`，路线卡被压成单列 | 固定层始终先于产品规则进入级联；`layout.tsx` 不再手写样式表标签；固定层文件未改 | `home-1440.png` |
| 2 | COL-01 | 页面 CSS 颜色全部来自 `var(--dndl-*)` 语义 Token；不写十六进制、`rgb()`/`hsl()`、`color-mix()` 与 `!important`；圆角 0，阴影仅固定层 `none` | 4.0 的纸面与 ink 表面通过 Token 切换，产品层不需要第二套色值 | 分类不再带独立颜色，只用标签与计数区分；纸面与 ink 区域同步可读 | `home-1440.png`、`compare-1440.png` |
| 3 | GEO-07 | 图标统一走 `Icon` 组件引用 `/vendor/dndl4/assets/icons.svg#i-*` 中的固定层符号，全部 `aria-hidden="true"` | 固定层随 vendor 一并交付，产品不再保留外部图标依赖 | `lucide-react` 从依赖移除；图标颜色跟随 `currentColor` | `resources-1440.png`、`home-1440.png` |
| 4 | 表面/主题 | 交付以纸面 light 为底；深色 ink 表面通过 `data-surface="ink"` 用于顶栏、页脚、首页 hero、首页 CTA 与移动导航抽屉，不使用运行时 `data-theme` 切换 | 4.0 以纸面主体加 ink 命令区表达层次；3.0 的主题切换按钮随旧工具栏一并移除；抽屉声明 ink 表面与顶栏保持同一材质，固定层 `44ae52b` 已将抽屉头部按钮背景设为透明，页面不写按钮级颜色覆盖 | 没有用户可见的主题开关；ink 区内文字使用 header/ink 语义 Token | `home-1440.png`、`home-390.png`、`nav-drawer-390.png` |
| 5 | GEO-05 / 控件 | `/timeline` 的行保持整行 `button.ed-node`（月份、标题、说明、标签与截止标注）；移动端（≤639px）筛选 chip 提升到 44px；`/ask` 输入框与提交按钮 48px | 时间线行是列表级点击目标，不是工具栏按钮；保留 Enter 打开与 `aria-expanded` 语义 | 行高不是 24/30/36/44/48 之一；其余 chip 30px、输入 36px、按钮按固定层档位 | `timeline-1440.png`、`timeline-390.png` |
| 6 | TYPE | 固定层中带中文的 11px 拉丁小标签（`.dndl-stat__label`、`.dndl-panel__meta`、`.dndl-rail__title`、页脚标题与底栏等）在产品作用域内提升到 `--dndl-fs-12` | 中文 11px 不可读，规则要求中文不小于 12px；不能改固定层 | 仅产品自有选择器内覆盖字号，不改固定层文件 | `home-1440.png`、`resources-1440.png` |
| 7 | 构图 | 总览：ink hero + 目录式路线卡 + 阅读指南；资源库：目录（`dndl-shell__body` + `dndl-rail` + 搜索）；并排对照：档案式表格 + 数据边界；快速查找：表单面板；时间线：按键行列表 + 原生对话框；赛道详情：档案面板栅格；404：空态 | 各产品保留独立信息架构，统一 4.0 语法 | URL、数据流与业务逻辑未变 | `resources-1440.png`、`ask-1440.png`、`track-strong-base-1440.png` |
| 8 | 浮层与焦点 | 移动导航用 `dialog.dndl-drawer` 与 `data-dndl-drawer-open`/`data-dndl-dialog-close`；节点详情用原生 `dialog.dndl-dialog` 的 `showModal()`，`onCancel` 阻止默认并交给 React 卸载 | 使用固定层原生实现，不另写浮层脚本 | Esc 关闭；关闭后焦点回到触发行（`.ed-node`）或导航开关（`.ed-nav-toggle`） | `timeline-dialog-1440.png`、`nav-drawer-390.png` |
| 9 | —（环境） | 依赖安装、类型检查、测试、生产构建与截图在 C: 镜像 `C:\dev\edutrack-deps` 执行，源码与 F: 仓库逐文件同步 | F: 盘为 exFAT，`npm ci` 写入 `node_modules` 极慢且停滞；F: 仓库不含 `node_modules` | 镜像 `next.config.js` 与仓库一致，未加沙箱绕行项；以下命令均在镜像执行 | — |

## 验收证据

2026-12-19 在 C: 镜像 `C:\dev\edutrack-deps`（源码由 F: 仓库同步）执行，并用该构建启动 `next start -p 4490` 做截图与交互检查：

| 项 | 命令 | 结果 |
| --- | --- | --- |
| 类型检查 | `npm run typecheck` | 退出码 0 |
| 单元测试 | `npm test` | Vitest 1.6.1，4 个文件 32 条断言通过，退出码 0 |
| 生产构建 | `npm run build` | 退出码 0；`Compiled successfully`，生成 9/9 页面（8 个路由与 `/icon.svg`）；共享 First Load JS 87.3 kB |
| 静态审计 | `node F:/dev/tools/audit-dndl4.mjs F:/dev/repos/edutrack` | 退出码 0；0 ERROR；1 WARN：`CHANGELOG.md` 0.3.0 节的历史旧版固定层记录（历史变更不改写） |
| 运行时截图 | `node F:/dev/tools/shot.mjs`（生产服务） | 15 张 PNG 存于 `docs/screenshots/dndl4/`；全部 `fonts=loaded`、`failed=[]`；1440 与 390 页面无横向溢出（`sw` ≤ 视口）；`/compare` 390 的宽表格仅在 `.dndl-table-wrap` 内滚动；`/tracks/nope` 的控制台错误为预期的 404 响应 |
| 交互检查 | headless Edge CDP 脚本（`C:\dev\edutrack-interact.cjs`，临时脚本，未入库） | 33 项 PASS / 0 FAIL：首页筛选与空态、资源库搜索/类型/费用/空态/清空、时间线年级筛选与对话框 Esc/关闭按钮及焦点归还、查找示例/无结果/空提交、对照表 3 列 7 行、详情页 6 节点/2 资源/4 共享节点、404 状态码、移动端抽屉 Esc 与焦点归还、7 个路由 390 宽度无页面溢出、0 个外部请求 |

逐张查看截图后修正了两处：移动抽屉增加 ink 表面声明（固定层 `44ae52b` 同时把抽屉头部按钮背景改为透明，两者不冲突）；390 的路线卡隐藏箭头，避免起止时间的换行留下孤立箭头。交互检查在固定层 `44ae52b` 刷新前的同一源码构建上执行；刷新后固定层只改 `dndl.css` 的两行抽屉头部按钮规则，已重新构建、类型检查、测试、审计并整体重拍 15 张截图（14 张字节一致，仅 `nav-drawer-390.png` 随透明按钮变化）。

## 未验证边界

- 未在 Safari、Firefox、真实移动设备上验证；截图来自 headless Edge。
- 未做部署、Lighthouse、屏幕阅读器实测或真实用户测试。
- 生产构建的字体加载依赖 `public/vendor/dndl4/assets/fonts/` 的相对路径；如调整 vendor 目录结构需同步验证字体请求。
