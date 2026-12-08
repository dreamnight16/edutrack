**語言 / Language:** [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-Hant.md) | [日本語](README.ja.md)

# 世界線（Worldline）— 三條已收錄的升學路徑

世界線呈現中國高中生實際在走的三條升學路徑：資訊學競賽、強基計畫與綜合評價招生。每條路都給出時間線、資源清單，以及適合與不適合的條件。站內所有數字都由倉庫裡五個 JSON 檔計算得出，執行時不抓取任何資料。

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![DNDL](https://img.shields.io/badge/DNDL-3.0-4238FF)](https://github.com/dreamnight16/dreamnight-design)
[![Tests](https://img.shields.io/badge/tests-Vitest-6E9F18)](https://vitest.dev/)

![世界線首頁，1440×900](docs/screenshots/home-1440.png)

*首頁生產建置，1440×900，2026-12-08 由本倉庫程式碼建置並截圖。*

## 已實作的部分

- 三條賽道：資訊學競賽（競賽）、強基計畫（招生）、綜合評價招生（招生）。
- 八筆資源，帶類型、費用、連結與所屬賽道。
- 十一個時間線節點，涵蓋六個年級時段，可依年級篩選。
- 對比頁把三條賽道放在同一組欄位上；結構化院校紀錄為 0、專業欄位為 0，因為資料裡確實沒有這兩類內容。
- 快速查找頁在瀏覽器內用關鍵詞比對內建的賽道與資源文字。不需要模型、API Key，也不發出網路請求。
- 404 頁，以及搜尋無結果時的空態。

## 資料規模與邊界

| 賽道 | 類型 | 關鍵節點 | 資源 | 資料涵蓋範圍 |
|---|---|---|---|---|
| 資訊學競賽 | 競賽 | 6 | 3 | CSP-J/S 到 NOI，含訓練與省份差異說明 |
| 強基計畫 | 招生 | 6 | 2 | 政策概述與報考時間線 |
| 綜合評價招生 | 招生 | 4 | 2 | 院校示例與報考時間線 |

資源庫中免費 6 筆、部分免費 2 筆、付費 0 筆；依類型是官方 3 筆、工具 2 筆、文章 1 筆、社群 1 筆、課程 1 筆。

強基概述寫著「由39所雙一流高校招生」。這句話來自來源 JSON 文字，倉庫裡沒有這 39 所的名單，也沒有單校資料。對比頁把這個缺口顯示為 0，不補造院校或專業欄位。

## 頁面與狀態

![對比頁，1440×900](docs/screenshots/compare-1440.png)

*對比頁：三條賽道使用同一組欄位，呈現起點、終點、節點數量與資源成本。*

![強基計畫詳情頁，1440×900](docs/screenshots/track-strong-base-1440.png)

*賽道詳情：背景、六個關鍵節點、適合與不適合的條件、兩筆資源、四個共享時間線節點。*

| 行動端：資源無匹配 | 行動端：404 |
| --- | --- |
| ![資源空態，390×844](docs/screenshots/resources-empty-390.png) | ![404 頁，390×844](docs/screenshots/not-found-390.png) |

更多截圖：[行動端首頁](docs/screenshots/home-390.png)、[資源庫](docs/screenshots/resources-1440.png)、[時間線](docs/screenshots/timeline-1440.png)、[時間線抽屜](docs/screenshots/drawer-1440.png)、[行動端對比](docs/screenshots/compare-390.png)、[終端主題首頁](docs/screenshots/home-1440-terminal.png)、[終端主題時間線](docs/screenshots/timeline-1440-terminal.png)。

## 設計

介面使用 DNDL 3.0（Precision Paper）。固定層按位元組放在 `public/vendor/dndl3/`（`tokens.css`、`dndl.css`、`js/dndl.js` 與 `assets/fonts/`），來自 dreamnight-design 提交 3c4937b（3.0.0-rc.1）。產品 CSS 只消費 `var(--d3-*)` Token，不就地改數值。遷移決策與偏離項記錄在 [docs/DNDL-DECISIONS.md](docs/DNDL-DECISIONS.md)。

![終端主題首頁](docs/screenshots/home-1440-terminal.png)

*同一建置的終端主題：固定層翻轉畫布與墨色，不改變構圖。*

頁面的物件模型記錄在 [docs/dndl-object-map.md](docs/dndl-object-map.md)：Track、ResourceEntry、GlobalTimelineNode、Query、Comparison，以及它們的屬性、關係、動作與空間規則。

外殼由 rail、頂欄與頁列組成。標題用宋體，正文與控件用無襯線，計數用窄體，日期與標識用等寬。圓角為 0，控件高 28/32/40/48，青色只標狀態。時間線抽屜可用鍵盤操作：Enter 開啟，焦點進入標題；Esc 關閉並把焦點還給觸發列。

## 技術棧

| 層 | 實作 |
|---|---|
| 框架 | Next.js 14.2.35（App Router） |
| 介面 | React 18、TypeScript 5.5、Tailwind CSS 3.4、lucide-react 0.400 |
| 測試 | Vitest 1.6 |
| 資料 | src/data 下的靜態 JSON；無資料庫、API 或執行時抓取 |
| 設計 | 倉庫內固定的 DNDL 3.0 固定層（tokens、CSS、JS、字型） |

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

2026-12-08 在本地 Windows 工作副本上執行。受 F: 磁碟安裝停滯與宿主沙箱子程序限制，建置、型別與測試命令在 C: 鏡像副本中執行；鏡像原始碼與本倉庫一致。以下是本地結果，不是 CI 或部署結果。

| 檢查 | 命令 | 結果 |
|---|---|---|
| 單元測試 | Vitest 1.6（預編譯測試） | 4 個檔案、32 個測試通過，退出碼 0 |
| 型別檢查 | `tsc --noEmit` | 退出碼 0 |
| 生產建置 | `next build` | 產生 9 個頁面，退出碼 0 |
| 視覺審計 | `dndl3_audit.mjs` + Edge，生產伺服器 | 1440 下 12 個路由/主題組合、390 下 12 個：0 違規；未知賽道的 404 頁由應用渲染並單獨截圖 |
| 主控台 | 審計腳本 | 被檢查路由無 console error |
| 鍵盤抽屜 | Playwright | Enter 開啟對話框，焦點進入標題；Esc 關閉，焦點回到時間線列 |

## 限制

- 資料是靜態的。新增賽道或資源要改 JSON 再重新建置；沒有後台或擷取管線。
- 目前只有三條賽道。藝考、體育、出國、職教沒有資料，篩選後顯示空態。
- 「39 所雙一流高校」不是結構化名單；沒有院校紀錄和專業欄位可查。
- 介面只有簡體中文。其他語言的 README 描述同一套軟體，不改變介面語言。
- 截圖使用無頭 Chromium（Edge），尺寸 1440×900 與 390×844；未測試 Safari、Firefox 和實機。
- 未做部署、統計、使用者測試或壓力測試。

## 專案結構

    src/app/                 路由：/、/compare、/resources、/timeline、/tracks/[id]、/ask、not-found
    src/components/          layout、home、resources、timeline、track、ask、shared
    src/data/                三個賽道檔案、資源索引、時間線索引
    src/lib/                 資料載入、賽道檢視合併、查找、主題
    public/vendor/dndl3/     固定版本的 DNDL 3.0 tokens、CSS、JS、字型
    docs/                    物件表、遷移決策與截圖
    docs/screenshots/        本 README 使用的生產建置截圖

## 相關專案

- [歧點（Divergence）](https://github.com/dreamnight16/career-compass) — 大學生職涯規劃

## License

[MIT](./LICENSE)
