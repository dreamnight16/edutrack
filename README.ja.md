**言語 / Language:** [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-Hant.md) | [日本語](README.ja.md)

# 世界線（Worldline）— 記録済みの進学ルート3本

世界線は、中国の高校生が実際に進む3つの進学ルート、情報学競技（信息学竞赛）、強基計画（强基计划）、総合評価招生（综合评价招生）を扱います。それぞれのルートをタイムライン、リソース一覧、向き・不向きの条件として表示します。画面に出る数字はすべてリポジトリ内の5つの JSON ファイルから計算したもので、実行時に外部から取得するものはありません。

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![DNDL](https://img.shields.io/badge/DNDL-2.0-4238FF)](https://github.com/dreamnight16/dreamnight-design)
[![Tests](https://img.shields.io/badge/tests-Vitest-6E9F18)](https://vitest.dev/)

![世界線のホームページ、1440×900](docs/screenshots/home-1440.png)

*このリポジトリのコードによる本番ビルドのホームページ、1440×900。2026-12-07 に撮影。画面の文言は簡体字中国語です。*

## 実装されているもの

- 3つのルート：情報学競技（競技）、強基計画（入学）、総合評価招生（入学）。
- 8件のリソース。種類、費用、URL、所属ルートを持ちます。
- 11個のタイムラインノード。6つの学年期間にまたがり、学年で絞り込めます。
- 3つのルートを同じ項目に並べる比較ページ。構造化された大学レコードは0件、専攻フィールドも0件です。データに存在しないため、空欄を埋めることはしません。
- クイック検索ページ。入力したキーワードを、同梱のルートとリソースのテキストにブラウザ内で照合します。モデル、API キー、ネットワーク通信は使いません。
- 404ページと、検索結果が0件のときの空状態。

## データの規模と境界

| ルート | 種類 | 主要ノード | リソース | データの範囲 |
|---|---|---|---|---|
| 情報学競技 | 競技 | 6 | 3 | CSP-J/S から NOI まで。訓練と省ごとの違いを含む |
| 強基計画 | 入学 | 6 | 2 | 政策概要と出願スケジュール |
| 総合評価招生 | 入学 | 4 | 2 | 大学の例と出願スケジュール |

リソース集は無料6件、一部無料2件、有料0件です。種類別では公式3件、ツール2件、記事1件、コミュニティ1件、講座1件です。

強基計画の概要には「39校の双一流大学が募集する」と書かれています。これは元の JSON の文章であり、39校の一覧や大学ごとのデータはリポジトリにありません。比較ページはこの欠落を0として表示し、大学や専攻の項目を補いません。

## 画面と状態

![比較ページ、1440×900](docs/screenshots/compare-1440.png)

*比較ページ。3つのルートを同じ項目で並べ、開始、終了、ノード数、リソース費用を示します。*

![強基計画の詳細ページ、1440×900](docs/screenshots/track-strong-base-1440.png)

*ルート詳細。背景、6つの主要ノード、向き・不向きの条件、2件のリソース、4つの共通タイムラインノード。*

| モバイル：該当リソースなし | モバイル：404 |
| --- | --- |
| ![リソースの空状態、390×844](docs/screenshots/resources-empty-390.png) | ![404ページ、390×844](docs/screenshots/not-found-390.png) |

その他の画面：[モバイルのホーム](docs/screenshots/home-390.png)、[リソース一覧](docs/screenshots/resources-1440.png)、[タイムライン](docs/screenshots/timeline-1440.png)、[タイムラインのドロワー](docs/screenshots/drawer-1440.png)、[モバイルの比較](docs/screenshots/compare-390.png)。

## デザイン

画面は DNDL 2.0（DreamNight Design Language）を使います。上流のファイルは public/vendor/dndl にバイト単位でそのまま置き、VERSION で実装 2.0.0、上流リビジョン 72b8eb4 を固定しています。プロダクト側の CSS はトークンを消費するだけで、トークンの値は書き換えません。

ページのオブジェクトモデルは [docs/dndl-object-map.md](docs/dndl-object-map.md) に記録しています。Track、ResourceEntry、GlobalTimelineNode、Query、Comparison と、それぞれの属性、関係、操作、空間のルールです。

補助文字 #696373 のコントラスト比は、ページ背景で 4.81:1、カード上で 5.46:1 です（sRGB の式で計算）。分類色は色の付いたマーカーやカードの辺で示し、9px の色付き小文字には依存しません。タイムラインのドロワーはキーボードで操作できます。Enter で開いてフォーカスが見出しに移り、Esc で閉じて元の行にフォーカスが戻ります。

## 技術スタック

| 層 | 実装 |
|---|---|
| フレームワーク | Next.js 14.2.35（App Router） |
| UI | React 18、TypeScript 5.5、Tailwind CSS 3.4、lucide-react 0.400 |
| テスト | Vitest 1.6 |
| データ | src/data の静的 JSON。データベース、API、実行時のスクレイピングなし |
| デザイン | リポジトリに固定した DNDL 2.0 の CSS/JS と tokens |

## ローカルで動かす

Node.js 18.17 以降と npm が必要です。

    git clone https://github.com/dreamnight16/edutrack.git
    cd edutrack
    npm install
    npm run dev

ブラウザで http://localhost:3000 を開きます。

本番ビルド：

    npm run build
    npm run start

確認：

    npm test
    npm run typecheck

## 検証結果

2026-12-07 にローカルの Windows 作業コピーで実行しました。以下はローカルの結果で、CI やデプロイの結果ではありません。

| 確認 | コマンド | 結果 |
|---|---|---|
| 単体テスト | npm test | 4ファイル、32テスト合格、終了コード 0 |
| 型チェック | npm run typecheck | 終了コード 0 |
| 本番ビルド | npm run build | 9ページを生成、終了コード 0 |
| 1440 と 390 のレイアウト | Playwright + Edge、本番サーバー | 7ルート × 2幅の14回すべてで document 幅が viewport 幅と一致し、横スクロールなし |
| コンソール | Playwright | 確認したルートで console error と失敗レスポンスなし |
| キーボードのドロワー | Playwright | Enter でダイアログが開き見出しにフォーカス、Esc で閉じてタイムラインの行にフォーカスが戻る |

## 制限

- データは静的です。ルートやリソースを増やすには JSON を編集して再ビルドする必要があり、管理画面や取り込み処理はありません。
- 現在は3ルートのみです。芸術、スポーツ、留学、職業教育のデータはなく、絞り込むと空状態になります。
- 「39校の双一流大学」は構造化された一覧ではありません。大学レコードや専攻フィールドはありません。
- 画面の文言は簡体字中国語のみです。他の言語の README は同じソフトウェアを説明しますが、画面の言語は変わりません。
- スクリーンショットはヘッドレスの Chromium（Edge）、1440×900 と 390×844 です。Safari、Firefox、実機では確認していません。
- デプロイ、アクセス解析、ユーザーテスト、負荷テストは行っていません。

## プロジェクト構成

    src/app/                 ルート：/、/compare、/resources、/timeline、/tracks/[id]、/ask、not-found
    src/components/          layout、home、resources、timeline、track、ask、shared
    src/data/                3つのルートファイル、リソース索引、タイムライン索引
    src/lib/                 データ読み込み、ルート表示の合成、検索、テーマ
    public/vendor/dndl/      固定版の DNDL 2.0 CSS、JS、tokens、フォント、VERSION
    docs/                    オブジェクト表とスクリーンショット
    docs/screenshots/        この README で使う本番ビルドのスクリーンショット

## 関連プロジェクト

- [Divergence（歧点）](https://github.com/dreamnight16/career-compass) — 大学生向けのキャリア設計

## ライセンス

[MIT](./LICENSE)
