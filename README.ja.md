**言語 / Language:** [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-Hant.md) | [日本語](README.ja.md)

# 世界線（Worldline）— 同世代の道が見える

> 高校生の情報の壁を打ち破る · 同世代の進学レーンを見る

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind](https://img.shields.io/badge/Tailwind-3-06B6D4)](https://tailwindcss.com/)

---

## これは何か

大学入試（高考）だけが進路ではありません——オリンピック競技推薦、強基計画、総合評価、芸術試験（芸考）、スポーツ単独募集、海外留学、高等職業学校単独募集……どの道も異なる時期、異なるリソース、異なるリスクとリターンがあります。

小紅書（シャオホンシュー）や知乎（ヂーフー）には「逆転」の物語があふれていますが、沈黙する大多数が実際にどんな道を歩んでいるのかは見えません。

世界線がやることはシンプルです。**全国の同世代が実際に進んでいる進学レーンを可視化する**——それぞれのレーンにどんな重要なマイルストーンがあり、誰に向いていて、誰に向いておらず、どんなリソースが必要かを示します。判断は代わりにせず、全体像を見せます。

クイック検索ページは同梱の進学レーンとリソースのデータを使ったローカルなキーワード照合で、AI モデル、API キー、ネットワークを必要としません。

---

## 進学レーン

| レーン | タイプ | 説明 |
|--------|--------|------|
| 情報学オリンピック | 競技 | CSP-J/S → NOIP → 省選抜 → NOI → 国家合宿チーム |
| 強基計画 | 入試 | 39 の双一流大学による基礎学科のエリート募集 |
| 総合評価 | 入試 | 高考成績 + 校内試験 + 学力試験を組み合わせた総合選抜 |

> 今後もレーンを追加していきます。

---

## 動作環境

- [Node.js](https://nodejs.org/) 18.17 以上（20.x LTS 推奨）
- npm（Node.js に同梱）

## クイックスタート

```bash
git clone https://github.com/dreamnight16/edutrack.git
cd edutrack
npm install
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

## 本番ビルド

```bash
npm run build
npm run start
```

## テスト

```bash
npm test
```

---

## 技術スタック

| 技術 | 用途 |
|------|------|
| Next.js 14 | フルスタックフレームワーク |
| TypeScript | 型安全性 |
| Tailwind CSS | スタイリング |
| Vitest | テスト |

---

## 関連プロジェクト

- [Divergence（歧點）](https://github.com/dreamnight16/career-compass) — 大学生向けキャリアプランニング
- [Maven](https://github.com/dreamnight16/maven) — 共有コアライブラリ

---

## ライセンス

[MIT](./LICENSE)
