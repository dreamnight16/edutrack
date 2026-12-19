**語言 / Language:** [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-Hant.md) | [日本語](README.ja.md)

# 世界線（Worldline）— 三條已收錄的升學路徑

世界線呈現中國高中生實際在走的三條升學路徑：資訊學競賽、強基計畫與綜合評價招生。每條路都給出時間線、資源清單，以及適合與不適合的條件。站內所有數字都由倉庫裡五個 JSON 檔計算得出，執行時不抓取任何資料。

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![DNDL](https://img.shields.io/badge/DNDL-4.0-0098DC)](https://github.com/dreamnight16/dreamnight-design)
[![Tests](https://img.shields.io/badge/tests-Vitest-17764D)](https://vitest.dev/)

![世界線首頁，1440×900](docs/screenshots/dndl4/home-1440.png)

*首頁生產建置，1440×900，2026-12-19 由本倉庫程式碼建置並截圖。*

## 已實作的部分

- 三條賽道：資訊學競賽（競賽）、強基計畫（招生）、綜合評價招生（招生）。
- 八筆資源，帶類型、費用、連結與所屬賽道。
- 十一個時間線節點，涵蓋六個年級時段，可依年級篩選。
- 並排對照頁把三條賽道放在同一組欄位上；結構化院校紀錄為 0、專業欄位為 0，因為資料裡確實沒有這兩類內容。
- 快速查找頁在瀏覽器內用關鍵詞比對內建的賽道與資源文字。不需要模型、API Key，也不發出網路請求。
- 404 頁，以及篩選與搜尋無結果時的空狀態。

## 資料規模與邊界

| 賽道 | 類型 | 關鍵節點 | 資源 | 資料涵蓋範圍 |
|---|---|---|---|---|
| 資訊學競賽 | 競賽 | 6 | 3 | CSP-J/S 到 NOI，含訓練與省份差異說明 |
| 強基計畫 | 招生 | 6 | 2 | 政策概述與報考時間線 |
| 綜合評價招生 | 招生 | 4 | 2 | 院校示例與報考時間線 |

資源庫中免費 6 筆、部分免費 2 筆、付費 0 筆；依類型是官方 3 筆、工具 2 筆、文章 1 筆、社群 1 筆、課程 1 筆。

表中「資源」欄統計各賽道檔案內列出的項目。並排對照頁另會依 URL 合併資源庫，因此資訊學競賽在那裡顯示 4 筆，多出的一筆是 AcWing。

強基概述寫著「由39所雙一流高校招生」。這句話來自來源 JSON 文字，倉庫裡沒有這 39 所的名單，也沒有單校資料。並排對照頁把這個缺口顯示為 0，不補造院校或專業欄位。

## 頁面與狀態

![並排對照頁，1440×900](docs/screenshots/dndl4/compare-1440.png)

*並排對照頁：三條賽道使用同一組欄位，呈現起點、終點、節點數量與資源成本。*

![強基計畫詳情頁，1440×900](docs/screenshots/dndl4/track-strong-base-1440.png)

*賽道詳情：背景、六個關鍵節點、適合與不適合的條件、兩筆資源、四個共享時間線節點。*

| 行動端：資源無匹配 | 行動端：404 |
| --- | --- |
| ![資源空狀態，390×844](docs/screenshots/dndl4/resources-empty-390.png) | ![404 頁，390×844](docs/screenshots/dndl4/not-found-390.png) |

更多截圖：[行動端首頁](docs/screenshots/dndl4/home-390.png)、[資源庫](docs/screenshots/dndl4/resources-1440.png)、[行動端資源庫](docs/screenshots/dndl4/resources-390.png)、[時間線](docs/screenshots/dndl4/timeline-1440.png)、[時間線節點詳情](docs/screenshots/dndl4/timeline-dialog-1440.png)、[行動端時間線](docs/screenshots/dndl4/timeline-390.png)、[快速查找](docs/screenshots/dndl4/ask-1440.png)、[行動端快速查找](docs/screenshots/dndl4/ask-390.png)、[行動端並排對照](docs/screenshots/dndl4/compare-390.png)、[行動端導覽抽屜](docs/screenshots/dndl4/nav-drawer-390.png)。

## 設計

介面使用 DNDL 4.0（明日方舟本體介面語言）。固定層按位元組放在 `public/vendor/dndl4/`（`tokens.css`、`dndl.css`、`js/dndl.js`、`assets/icons.svg`、`assets/mark.svg`、`assets/favicon.svg` 與 `assets/fonts/`），來自 dreamnight-design 提交 `44ae52b`。產品 CSS 只消費 `var(--dndl-*)` 語意 Token，不就地改數值。遷移決策與偏離項記錄在 [docs/DNDL-DECISIONS.md](docs/DNDL-DECISIONS.md)。

外殼由 ink 頂欄（含導覽與行動端抽屜）、紙面頁面列和 ink 頁尾組成；首頁以 ink hero 開場，下接三條賽道的目錄。字型分三角色：中文用 Noto Sans SC，拉丁展示字與數字用 Saira，時間、日期與中繼資料用 IBM Plex Mono。圓角為 0，陰影已移除，黃色只用於填色與狀態，紅色只給錯誤。圖示全部來自固定層雪碧圖。

各頁保留自己的構圖：資源庫是帶篩選欄的目錄，並排對照是檔案式表格，快速查找是表單面板，時間線是清單加原生詳情對話框，賽道詳情是檔案面板格線。時間線詳情與行動端導覽都是原生 dialog：Enter 開啟，焦點進入其中；Esc 關閉並把焦點還給觸發元素。

頁面的物件模型記錄在 [docs/dndl-object-map.md](docs/dndl-object-map.md)：Track、ResourceEntry、GlobalTimelineNode、Query、Comparison，以及它們的屬性、關係、動作與空間規則。

## 技術棧

| 層 | 實作 |
|---|---|
| 框架 | Next.js 14.2.35（App Router） |
| 介面 | React 18、TypeScript 5.5、Tailwind CSS 3.4 |
| 測試 | Vitest 1.6 |
| 資料 | src/data 下的靜態 JSON；無資料庫、API 或執行時抓取 |
| 設計 | 倉庫內固定的 DNDL 4.0 固定層（tokens、CSS、JS、圖示、字型） |

## 本地執行

需要 Node.js 18.17 或更新版本，以及 npm。

    git clone https://github.com/dreamnight16/edutrack.git
    cd edutrack
    npm install
    npm run dev

瀏覽器開啟 http://localhost:3000。

生產建置：

    npm run build
    npm run start

檢查：

    npm test
    npm run typecheck

## 驗證結果

2026-12-19 在本地 Windows 工作副本上執行。由於 F: 磁碟（exFAT）上 `npm install` 停滯，命令與截圖在 C: 鏡像 `C:\dev\edutrack-deps` 中執行；鏡像原始碼與本倉庫同步，F: 工作副本不含 `node_modules`。以下是本地結果，不是 CI 或部署結果。

| 檢查 | 命令 | 結果 |
|---|---|---|
| 單元測試 | `npm test`（Vitest 1.6.1） | 4 個檔案、32 個測試通過，退出碼 0 |
| 型別檢查 | `npm run typecheck`（`tsc --noEmit`） | 退出碼 0 |
| 生產建置 | `npm run build`（`next build`） | 退出碼 0；產生 8 個路由與 `/icon.svg`（9/9）；共享 First Load JS 87.3 kB |
| DNDL 4.0 審計 | `node F:/dev/tools/audit-dndl4.mjs F:/dev/repos/edutrack` | 退出碼 0；0 個錯誤；1 則警告（`CHANGELOG.md` 0.3.0 節的歷史舊版固定層記錄，未改寫） |
| 執行時截圖 | `next start` 後執行 `node F:/dev/tools/shot.mjs` | `docs/screenshots/dndl4/` 共 15 張；字型載入成功、`failed=[]`、1440 與 390 皆無頁面橫向溢出；皆取自最終建置 |
| 互動檢查 | headless Edge 下的 CDP 腳本 | 33 項通過、0 項失敗；0 個外部請求；僅有的主控台錯誤是刻意造訪 `/tracks/nope` 的 404 回應 |

## 限制

- 資料是靜態的。新增賽道或資源要改 JSON 再重新建置；沒有後台或擷取管線。
- 目前只有三條賽道。藝考、體育、出國、職教沒有資料，篩選後顯示空狀態。
- 「39 所雙一流高校」不是結構化名單；沒有院校紀錄和專業欄位可查。
- 介面只有簡體中文。其他語言的 README 描述同一套軟體，不改變介面語言。
- 截圖使用無頭 Chromium（Edge），尺寸 1440×900 與 390×844；未測試 Safari、Firefox 和實機。
- 未做部署、統計、使用者測試或壓力測試。
- 沒有執行時主題切換：頁面使用紙面表面，頂欄、頁尾與首頁 hero 固定為 ink 表面。

## 專案結構

    src/app/                 路由：/、/compare、/resources、/timeline、/tracks/[id]、/ask、not-found
    src/components/          layout、home、resources、timeline、track、ask、shared
    src/data/                三個賽道檔案、資源索引、時間線索引
    src/lib/                 資料載入、賽道檢視合併、查找、標籤
    public/vendor/dndl4/     固定版本的 DNDL 4.0 tokens、CSS、JS、圖示、字型
    docs/                    物件表、遷移決策與截圖
    docs/screenshots/dndl4/  本 README 使用的生產建置截圖

## 相關專案

- [歧點（Divergence）](https://github.com/dreamnight16/career-compass) — 大學生職涯規劃

## License

[MIT](./LICENSE)
