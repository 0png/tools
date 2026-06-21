# 分階段實作計畫

本文件定義下一階段的執行順序與完成條件，目前不包含程式碼。

## Phase 0：決策確認

開始實作前確認：

- 首批 Demo tools：建議 JSON Formatter、Base64 Encode/Decode、Color Converter。
- 英文預設 `/`、繁中 `/zh-tw/`。
- 文字標誌 `0png / tools` 可先作為正式首版標誌。
- 環境變數命名固定採 `docs/development-baseline.md` 與 `.env.example`。
- Cloudflare account、Worker name、KV namespace、Turnstile site 與 Discord Webhook 可延後填入真實值，不阻擋本地開發與 Phase 1 骨架建立。

完成條件：所有未決項有明確 owner 與決定，不在實作期間反覆改資料模型。

## Phase 1：基礎骨架與 Design Tokens

範圍：

- Astro + TypeScript 基礎專案。
- Cloudflare deployment adapter。
- 全站 light／dark／system theme。
- 色彩、字體、空間、圓角、邊框 tokens。
- Base layout、Header、Footer、Button、Form、Badge、Card。
- 全站頂部 Navbar 與 mobile menu；不建立 persistent Sidebar。
- 0png signature Footer 的 homepage／compact 兩種版本。
- 繁中與英文路由／字串系統。

完成條件：

- Theme 首屏無明顯閃爍。
- 中文與英文切換到對應頁面。
- 所有基礎元件有 keyboard focus、disabled、loading、error 狀態。
- 主要色彩通過 WCAG AA 對比檢查。
- Tools、Docs 與工具頁都能只靠 Navbar、breadcrumb、搜尋及頁內目錄完成導覽。
- Footer 保留透視網格與大字識別，但 reduced motion 下完全靜止。

## Phase 2：Worker API First

範圍：

- Tool metadata server module。
- `/api/tools`。
- `/api/search`。
- `/api/stats`。
- 固定錯誤格式、request ID 與 cache headers。
- Frontend API client 與 abort／retry 行為。

完成條件：

- 工具目錄與搜尋沒有任何前端靜態 JSON fallback。
- 搜尋支援中英文名稱與 tags。
- planned／disabled 工具不出現在一般結果。
- API error 時顯示可理解的中英文狀態。
- 更換 Worker 內 metadata 來源不需要改前端介面。

## Phase 3：首頁與工具目錄

範圍：

- Search-first Hero。
- Command Search dialog。
- Featured tools bento grid。
- Category filter 與分頁。
- Trust／local processing 區段。
- 真實 stats 顯示與 unavailable 狀態。

完成條件：

- Command/Ctrl + K、方向鍵、Enter、Escape 完整可用。
- 手機、平板、桌面沒有水平溢出。
- API loading skeleton 尺寸穩定，沒有明顯 layout shift。
- 首屏主操作在 JavaScript 延遲時仍有可理解 fallback。

## Phase 4：Demo Tools

建議順序：

1. JSON Formatter：驗證文字工具 layout、錯誤定位、copy flow。
2. Base64 Encode/Decode：驗證 tab／swap、長文字與下載。
3. Color Converter：驗證即時輸入、多格式結果與視覺 preview。

每個工具都需具備：

- 繁中／英文頁面 metadata。
- 清楚的 Local processing badge。
- 主工作區、結果、錯誤、清除與複製／下載流程。
- How it works、limits、FAQ、related tools。
- 任務完成後匿名 track-use；track-use 失敗不影響結果。

完成條件：不經網路也能完成核心處理，Network 面板中不出現使用者輸入或結果內容。

## Phase 5：Request a Tool 與統計

範圍：

- Turnstile。
- Honeypot、schema、payload limit、rate limit。
- Worker Discord Webhook proxy。
- KV counters 與誠實捨入的 stats。

完成條件：

- Webhook URL 不出現在 browser bundle、HTML 或 network response。
- 重複提交與 bot request 被合理限制。
- Discord mention／markdown 不可由使用者任意觸發。
- API 失敗時表單內容保留。

## Phase 6：Docs、Privacy、Terms 與 SEO

範圍：

- Docs index、API、local processing、P2P、request tool。
- Privacy、Terms。
- 每工具獨立 title、description、canonical、hreflang。
- Sitemap、robots、Open Graph。
- 結構化資料只加入能正確維護的類型。

完成條件：

- 中文與英文 canonical／hreflang 對應正確。
- Privacy 文案與實際 Network 行為一致。
- 工具頁可從靜態 HTML 取得有意義的標題與說明。
- 404、API error 與 maintenance 狀態都有品牌一致的頁面。

## Phase 7：GSAP 漸進增強

實作順序：

1. Reduced motion 基礎策略。
2. Hero timeline。
3. Command Search 開關動效。
4. Tool Card 一次性 ScrollTrigger batch reveal。
5. 工具完成／複製等狀態微互動。
6. 真機效能調整與不必要動效刪除。

完成條件：

- 沒有 GSAP 時內容位置與操作仍正確。
- Reduce motion 下無位移、縮放或捲動 reveal。
- 手機快速捲動沒有明顯掉幀。
- 所有 timeline／ScrollTrigger 在頁面卸載時清理。

## Phase 8：P2P Transfer

P2P 比一般本地工具有更高的連線、安全與錯誤處理複雜度，不應與首批 Demo tools 綁在同一里程碑。

範圍：

- 短期 room 與 signaling。
- WebRTC direct transfer。
- 連線狀態、傳輸進度、取消與重試。
- 不提供 TURN 的限制說明。
- 裝置間 pairing 的安全確認。

完成條件：

- Worker 不接收檔案內容。
- 房間資料短期失效且難以猜測。
- 連線失敗不會無限重試或誤導為正在傳輸。
- 使用者能明確確認對方裝置後再傳檔。

## 測試矩陣

### 瀏覽器

- 最新兩個主要版本的 Chrome、Edge、Firefox、Safari。
- iOS Safari 與 Android Chrome 真機。
- P2P 另測同 Wi-Fi、不同網路、企業／校園受限網路。

### 顯示

- 320px、375px、768px、1024px、1440px、超寬螢幕。
- Light、Dark、System。
- 200% zoom。
- Reduced motion。
- Windows High Contrast／forced colors 的基本可用性。

### 互動

- 純鍵盤。
- 螢幕閱讀器基本流程。
- 觸控。
- 慢速網路、API 逾時、離線。
- 大量文字、超長檔名、無效檔案、大小上限。

## 發佈門檻

每個工具上線前必須回答：

- 核心任務是否真的完成，而非只有 UI demo？
- 檔案與內容是否符合頁面宣稱的資料流？
- 錯誤訊息是否告訴使用者如何處理？
- 中英文是否都有完整核心流程？
- 鍵盤、觸控、reduced motion 是否可用？
- tracking、stats、request API 故障時，工具是否仍可用？
- 是否有不必要的登入、阻擋、上傳或假進度？

任何一題無法回答時，工具維持 beta 或不公開索引。

## 暫不實作

- 帳號與同步。
- 收藏與跨裝置歷史。
- Admin dashboard。
- Supabase／Firebase。
- Premium、廣告、付款。
- 伺服器大型檔案處理。
- TURN relay。
- 大量尚未有工具的空分類。
- 為了視覺展示而加入的複雜 3D 或長篇 pinned animation。
