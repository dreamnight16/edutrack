**语言 / Language:** [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-Hant.md) | [日本語](README.ja.md)

# 世界线（Worldline）— 看见同龄人的路

> 高中生信息破壁 · 看见同龄人的升学赛道

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind](https://img.shields.io/badge/Tailwind-3-06B6D4)](https://tailwindcss.com/)

---

## 这是什么

高考不是唯一的出路——竞赛保送、强基计划、综合评价、艺考、体育单招、出国留学、高职单招……每条路都有不同的时间节点、资源需求和风险回报。

小红书和知乎上充斥着"逆袭"叙事，但沉默的大多数怎么走的路你根本看不到。

世界线做的事很简单：**把全国同龄人真实在走的升学赛道展示出来**——每条赛道有什么关键节点、适合谁、不适合谁、需要什么资源。不替你判断，只帮你看到全貌。

快速查找页直接使用内置赛道和资源数据进行本地关键词匹配，不需要 AI 模型、API Key 或网络。

---

## 赛道

| 赛道 | 类型 | 说明 |
|------|------|------|
| 信息学竞赛 | 竞赛 | CSP-J/S → NOIP → 省选 → NOI → 国家集训队 |
| 强基计划 | 招生 | 39 所双一流高校的基础学科拔尖招生 |
| 综合评价 | 招生 | 高考成绩 + 校测 + 学考的综合录取方式 |

> 更多赛道持续添加中。

---

## 运行前提

- [Node.js](https://nodejs.org/) 18.17 或更高版本（推荐 20.x LTS）
- npm（随 Node.js 安装）

## 快速开始

```bash
git clone https://github.com/dreamnight16/edutrack.git
cd edutrack
npm install
npm run dev
```

在浏览器打开 [http://localhost:3000](http://localhost:3000)。

## 生产构建

```bash
npm run build
npm run start
```

## 测试

```bash
npm test
```

---

## 技术栈

| 技术 | 用途 |
|------|------|
| Next.js 14 | 全栈框架 |
| TypeScript | 类型安全 |
| Tailwind CSS | 样式 |
| Vitest | 测试 |

---

## 相关项目

- [歧点（Divergence）](https://github.com/dreamnight16/career-compass) — 大学生职业规划
- [Maven](https://github.com/dreamnight16/maven) — 共享核心库

---

## License

[MIT](./LICENSE)
