# DNDL 3.0 迁移决策记录

本文件记录 edutrack 从 DNDL 2.0 迁移到 3.0（Precision Paper）时的偏离项、环境限制与验收证据。条款 ID 对应 dreamnight-design 的 `SPEC.html`；固定层数值以该仓库 `main` 的 `tokens.css` / `dndl.css` / `js/dndl.js` 为准。

## 基线

| 项 | 值 |
| --- | --- |
| DNDL 版本 | 3.0.0-rc.1（Precision Paper） |
| dreamnight-design 提交 | `3c4937b` |
| tokens.css SHA256 | `4EF3408F9D963FAD079021F6390D08DB88DDE42802431A79C843B1D48679C087` |
| dndl.css SHA256 | `0313E4BCD9BFA0AACF10AB3C6A98B552AA882D76197F404E6A707D3C534DEA70` |
| js/dndl.js SHA256 | `8005C6BC55CF3697045D6C6D3EBCF8331351B33C98412F987BC7B9C6D48C76A6` |
| 固定层位置 | `public/vendor/dndl3/`（原样复制，未手改） |
| 旧 2.0 vendor | 已删除 `public/vendor/dndl/`（含 tokens.json、2.0 CSS/JS 与旧字体），源码内无残留引用 |

## 迁移范围

只改视觉外壳与组件：`src/app/layout.tsx`、7 个路由页面、13 个组件、`src/app/globals.css`、`not-found.tsx`。业务逻辑、`src/data/*.json`、`src/lib/*.ts`、`src/types/index.ts` 与 32 条 Vitest 断言未改。导航使用产品真实路由（/、/compare、/timeline、/resources、/ask 共 5 个），未伪造 7 个入口。

## 偏离项

| # | 条款 | 决定 | 原因 | 影响 | 截图 |
| --- | --- | --- | --- | --- | --- |
| 1 | COL-01 | 页面 CSS 只用 `var(--d3-*)`；需要透明/悬停色时用 `color-mix(in oklab, var(--d3-*) …)` 从语义 Token 派生 | 固定层没有为产品页提供半透明状态 Token，直接写 rgba/hex 会违反“不写十六进制颜色” | 颜色仍由主题 Token 驱动，paper/terminal 同步翻转；无硬编码色值 | `home-1440.png`、`home-1440-terminal.png` |
| 2 | GEO-05 | `/timeline` 的行是整行 `button.ed-tl`（1440 下高 102px，宽整行） | 行级点击目标是列表 affordance，不是 28/32/40/48 的控制高度；改为非 button 会损失键盘语义 | 控件高度审计按行级 affordance 校准后不计入；每行仍可 Enter 打开详情 | `timeline-1440.png`、`drawer-1440.png` |
| 3 | LAY-03 | 未设置 `data-density`，使用默认密度 | 页面信息密度按内容自定义；`compact` 会压缩 40px 主按钮与时间线行 | 1440 与 390 均无横向溢出 | `home-1440.png`、`home-390.png` |
| 4 | GEO-07 | 图标使用项目既有依赖 `lucide-react`，未引用 `assets/icons.svg` | 该 SVG 属于 design 仓示例页，产品仓没有此资产；引用会产生 404 | 线宽 1.5–2px 的线性图标，尺寸 16/18px，随 `currentColor` 取语义色 | `home-1440.png` |
| 5 | MIG-02 | 趋势/分类色不再使用 2.0 的 tone 变量，统一用 `data-tone` 仅作语义标记，不产生第二套色值 | 2.0 的 tone 配色（mint/blue）没有 3.0 语义 Token 对应 | 页面主色回到 ink + signal；分类靠文字与序号，不靠颜色 | `compare-1440.png` |
| 6 | —（环境） | 生产构建在 C: 镜像执行（`%TEMP%\dndl3\edu2`），未在 F: 仓库直接跑 `next build` | F: 盘 `npm install` 在 esbuild postinstall 阶段被宿主沙箱拒绝（spawn EPERM）并停滞；按迁移契约 D12 转 C: 镜像 | 镜像内源码哈希与 F: 仓库一致；镜像 `next.config.js` 仅加沙箱绕行项（`webpackBuildWorker:false`、`workerThreads:true`、`cpus:1`、`typescript.ignoreBuildErrors:true`），仓库源码未改 | `docs/audit/app-1440.json` |

## 验收证据

| 检查 | 命令 | 结果 |
| --- | --- | --- |
| 类型 | `node node_modules/typescript/bin/tsc --noEmit`（镜像 edu2） | exit 0 |
| 单元测试 | Vitest 1.6（`tsc` 预编译 + `startVitest`，见交付报告） | 4 files / 32 tests passed，exit 0 |
| 生产构建 | `node node_modules/next/dist/bin/next build`（镜像 edu2） | exit 0，9 页静态生成 |
| 视觉审计 1440 | `node F:/dev/audit/dndl3_audit.mjs --url http://127.0.0.1:3300 --routes /,/compare,/timeline,/resources,/ask,/tracks/comprehensive-evaluation --width 1440 --themes paper,terminal` | `docs/audit/app-1440.json`，pass=true，0 违规 |
| 视觉审计 390 | 同上 `--width 390`（6 条产品路由 × paper/terminal） | `docs/audit/app-390.json`，pass=true，0 违规；`/tracks/nope` 由应用 404 页渲染并单独截图 |
| 截图 | CDP 9333，`prefers-reduced-motion: reduce`，1440×900 / 390×844 | `docs/screenshots/*.png`（paper、terminal、390） |

## 未验证边界

- 未在 Safari、Firefox、真实移动设备上验证；截图来自 headless Edge。
- 构建期 Next 14.2 在静态生成阶段打印 `Invalid URL … revalidateTag` warning（exit 0）；该警告来自镜像环境的 IncrementalCache，不影响产物，未在 F: 直接复现。
- 未做部署、Lighthouse 或屏幕阅读器实测。
