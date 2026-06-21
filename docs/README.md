# tools.0png.dev 文件索引

本目錄將產品方向、視覺語言、互動規則與技術契約整理成下一階段可直接執行的規格。本階段只定義文件，不包含任何程式實作。

## 實作入口

- 開始任何實作前先閱讀根目錄 `AGENTS.md`。
- 實作狀態、任務依賴、必讀文件與驗收條件以根目錄 `TODO.md` 為準。
- 每個 TODO 任務都必須先讀完它列出的文件，完成後回寫狀態與驗證紀錄。

## 已定案

- 產品定位：無登入、無廣告、隱私優先、能在瀏覽器完成就不把檔案送到伺服器。
- 技術方向：Astro、TypeScript、Cloudflare Workers、KV、Turnstile。
- 資料取得：第一版的工具目錄與搜尋就使用 Worker API；前端不直接搜尋靜態 JSON。
- 視覺方向：精密工作台（Precision Workbench），簡潔、具編輯感、帶少量技術網格與橘紅識別色。
- 主題：支援亮色、暗色與跟隨系統三種狀態。
- 語言：首版支援繁體中文與英文。
- 動效：GSAP 只用於有層次的首屏編排、捲動進場與狀態回饋；不做持續干擾操作的裝飾動畫。

## 閱讀順序

1. [參考網站分析](reference-analysis.md)
2. [產品體驗與資訊架構](product-experience.md)
3. [視覺設計系統](visual-design-system.md)
4. [元件與頁面規格](components-and-pages.md)
5. [Navbar 與 Footer 規格](footer-and-navigation.md)
6. [GSAP 動效規格](motion-system.md)
7. [Worker API、i18n 與無障礙契約](platform-contracts.md)
8. [分階段實作計畫](implementation-roadmap.md)
9. [開發與驗證基準](development-baseline.md)

## 文件優先級

發生衝突時，依下列順序判斷：

1. `tools_0png_dev_goal_architecture.md` 的產品與隱私原則
2. `platform-contracts.md` 的 API、i18n、隱私與無障礙要求
3. `visual-design-system.md` 與 `components-and-pages.md` 的 UI 規範
4. `motion-system.md` 的增強效果

動效永遠不能犧牲可用性、效能、可讀性或減少動態偏好。

## 下一階段開始前仍需確認

- 正式品牌標誌是否沿用純文字 `0png`，或另外設計圖形標誌。
- 語言路由預設採英文 `/`、繁體中文 `/zh-tw/`；這樣未來新增更多語言時可維持一致的 locale 前綴策略。若未來調整，必須同步更新 `TODO.md` 與相關契約文件。
- 首批正式上線工具名單與每個工具的可接受檔案大小。
