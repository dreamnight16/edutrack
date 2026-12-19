# 页面对象表

实现依据：`dreamnight-design` 的 DNDL 4.0 固定层（提交 `44ae52b`）。固定层按字节放在 `public/vendor/dndl4/`（`tokens.css`、`dndl.css`、`js/dndl.js`、`assets/`），页面只消费语义 `--dndl-*` Token，不复制或手改固定层数值。

本文记录页面实际消费的对象。数据来自 `src/data` 静态文件，对象之间没有写操作，也没有远程请求。

## 对象

| 对象 | 字段 | 页面 | 缺什么 |
| --- | --- | --- | --- |
| 赛道 Track | id, name, category, oneLiner, overview, suitableFor[], notSuitableFor[], keyNodes[], resources[] | 首页路线索引、/compare、/tracks/[id] | 没有院校列表、专业列表、录取分数、名额、学费 |
| 资源 ResourceEntry | id, name, url, description, type, cost, tracks[], gradeRange[], tags[] | /resources、赛道档案的配套资源 | 没有价格数值，只有 free / freemium / paid |
| 时间线节点 GlobalTimelineNode | grade, month, event, action, tracks[], deadline? | /timeline、赛道档案的关键节点与共享时间线、节点详情对话框 | 没有来源链接、更新时间、官方公告原文 |
| 查询 Query | 用户输入的字符串（临时状态） | /ask | 不落库，不跨页面保留 |
| 对照 Comparison | 由 Track 与 ResourceEntry 在渲染时计算 | /compare | 不是持久对象，没有推荐分、排名或录取概率 |

## 属性

- 赛道分类是固定枚举：`competition`、`enrollment`、`art`、`sport`、`overseas`、`vocational`。页面同时显示中文标签和英文拉丁名；不靠颜色区分，当前只有 competition 与 enrollment 有赛道。
- 资源类型是 `book`、`course`、`tool`、`community`、`official`、`article`、`video`；费用是 `free`、`paid`、`freemium`。费用同时有文字和符号（■ / ◧ / □），不只靠颜色。
- 时间线年级是六个学期加两个整学年写法。排序使用 `gradeRank`，整学年节点在学期节点之前。
- 赛道档案里的 facts 直接来自对象长度：关键节点数、配套资源数、共享节点数。没有综合评分。

## 关系

- `Track.keyNodes` 是赛道自己的关键节点；`GlobalTimelineNode.tracks` 决定一个节点出现在哪些赛道的共享时间线上。两者不是同一数组，页面不合并成一份数据。
- `Track.resources` 是赛道内联资源；资源库是另一份条目。赛道档案按 URL 合并两份，并用“已在资源库”标记来源，见 `src/lib/trackView.ts`。
- 首页分类筛选只改变可见赛道，不改变节点或资源总数；/compare 的对照列始终来自全部赛道。
- /ask 用本地关键词分别匹配赛道与资源，返回两个列表；按命中位置排序，不调用模型或网络。

## 院校与专业

当前仓库没有院校对象，也没有专业字段。

- 院校只出现在强基计划 `overview` 的一句文本里：“由39所双一流高校招生”。没有院校 id、名称数组、地区、批次或链接。
- 专业没有结构化字段。页面不提供专业筛选、专业对照或选科要求。
- 因此 /compare 的“结构化院校”和“专业字段”两项固定显示 0，并在页面下方说明这一边界；不补造名单，不用文本假装成列表。
- 后续若要增加院校或专业对象，需要先补数据和关系，再改页面，不能只改展示。

## 动作

| 动作 | 触发 | 结果 |
| --- | --- | --- |
| 切换赛道分类 | 首页分类 chip（`aria-pressed`） | 过滤路线索引；空分类显示空状态 |
| 筛选资源 | 资源库侧栏类型/费用按钮、搜索框 | 组合过滤；无结果显示空状态并给出清空动作 |
| 切换年级 | 时间线 chip（`aria-pressed`） | 过滤节点；无节点时给出回到全部的动作 |
| 打开节点详情 | 时间线行按钮（`aria-expanded`） | 原生 `dialog.dndl-dialog` 模态框显示时间、截止、动作、关联赛道；Esc 关闭并把焦点还给触发按钮 |
| 切换移动导航 | 顶栏菜单按钮 | 打开右侧 `dialog.dndl-drawer`；Esc 或关闭按钮关闭并归还焦点 |
| 查询 | /ask 表单或示例 chip | 本地匹配赛道与资源，不发网络请求 |
| 进入对照 | 导航或首页按钮 | /compare 展示同一组字段 |

## 空间

- 外壳：ink 顶栏（56px，含品牌、五个路由、版本号与移动端菜单按钮）+ 主内容 `max-width: 1240px` + ink 页脚。旧 3.0 的左侧 rail 与主题切换已移除；纸面是默认表面，ink 用于顶栏、首屏主视觉、页尾、首页 CTA 与移动导航抽屉。资源库保留目录侧栏（`dndl-rail`），但它是页面内筛选器而非全局 rail。
- 首屏（/）：ink 表面的主视觉 + 四项统计，下面接线路索引与阅读方式侧栏；对照页用表格式构图，资源库用 `dndl-shell__body` 侧栏筛选 + 结果列表，赛道档案用 7/5 分栏，/ask 用表单面板 + 结果列表。
- 移动（≤900px/≤639px）：固定层把导航收为抽屉、侧栏转横向换行；首页首屏统计变两列，对照表在 `dndl-table-wrap` 内横向滚动，不产生页面级横向溢出。
- 页面主体只保留一个 `main`；对话框与抽屉是覆盖层，不把第二份正文塞进背景。
- 动效只解释状态与 hover；`js/dndl.js` 在 `prefers-reduced-motion` 下移除位移。无渐变、玻璃、模糊、圆角或投影。

## 不在对象表里

用户画像、推荐结果、录取概率、院校名单、专业目录、实时排名都没有数据，也没有在页面中伪造。
