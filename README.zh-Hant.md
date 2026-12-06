**語言 / Language:** [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-Hant.md) | [日本語](README.ja.md)

# 世界線（Worldline）— 看見同齡人的路

> 高中生資訊破壁 · 看見同齡人的升學賽道

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind](https://img.shields.io/badge/Tailwind-3-06B6D4)](https://tailwindcss.com/)

---

## 這是什麼

高考不是唯一的出路——競賽保送、強基計畫、綜合評價、藝考、體育單招、出國留學、高職單招……每條路都有不同的時間節點、資源需求和風險報酬。

小紅書和知乎上充斥著「逆襲」敘事，但沉默的大多數是怎麼走路的，你根本看不到。

世界線做的事很簡單：**把全國同齡人真實在走的升學賽道展示出來**——每條賽道有什麼關鍵節點、適合誰、不適合誰、需要什麼資源。不替你判斷，只幫你看到全貌。

快速查找頁直接使用內建的賽道與資源資料做本地關鍵詞比對，不需要 AI 模型、API Key 或網路。

---

## 賽道

| 賽道 | 類型 | 說明 |
|------|------|------|
| 資訊學競賽 | 競賽 | CSP-J/S → NOIP → 省選 → NOI → 國家集訓隊 |
| 強基計畫 | 招生 | 39 所雙一流高校的基礎學科拔尖招生 |
| 綜合評價 | 招生 | 高考成績 + 校測 + 學考的綜合錄取方式 |

> 更多賽道持續新增中。

---

## 執行前提

- [Node.js](https://nodejs.org/) 18.17 或更新版本（建議 20.x LTS）
- npm（隨 Node.js 安裝）

## 快速開始

```bash
git clone https://github.com/dreamnight16/edutrack.git
cd edutrack
npm install
npm run dev
```

在瀏覽器開啟 [http://localhost:3000](http://localhost:3000)。

## 生產建置

```bash
npm run build
npm run start
```

## 測試

```bash
npm test
```

---

## 技術棧

| 技術 | 用途 |
|------|------|
| Next.js 14 | 全棧框架 |
| TypeScript | 類型安全 |
| Tailwind CSS | 樣式 |
| Vitest | 測試 |

---

## 相關專案

- [歧點（Divergence）](https://github.com/dreamnight16/career-compass) — 大學生職業規劃
- [Maven](https://github.com/dreamnight16/maven) — 共享核心庫

---

## License

[MIT](./LICENSE)
