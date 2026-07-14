# Worker API、i18n 與無障礙契約

## 架構決策

工具目錄與搜尋從第一版就由 Cloudflare Worker API 提供。前端不直接載入並搜尋靜態 JSON。

這不代表第一版需要資料庫。Worker 可以先讀取 repository 內受版本控制的 metadata 模組，之後再將來源換成 KV 或 D1。只要 API 契約不變，前端不需要知道資料實際存放位置。

Node、套件管理器、驗證命令與環境變數命名以 `docs/development-baseline.md` 為準。

## 資料流

### Browser 負責

- 顯示 UI 與雙語內容。
- PDF、圖片、OCR、格式化、計算等可行的本地重任務。
- 檔案驗證、結果預覽與下載。
- WebRTC 實際檔案傳輸。

### Worker 負責

- 工具目錄與搜尋。
- 匿名使用計數與統計。
- Tool request 驗證、rate limit 與 Discord proxy。
- WebRTC signaling。
- Cache headers 與 API 錯誤格式。

Worker 不負責大型檔案轉換、AI inference、檔案儲存或 TURN relay。

## 共通 API 規則

- Base path：`/api`。
- Request／response 採 UTF-8 JSON；檔案工具的內容不經過這些 API。
- 所有 response 都帶 request ID，方便回報問題，但不可包含可識別個人的資料。
- 錯誤格式固定包含：machine-readable code、localized-safe message、request ID。
- 正式環境只允許同站來源；若未來公開 API，再另外定義 CORS。
- GET 可快取；POST 不可被 shared cache 儲存。
- 前端遇到 5xx 不回退至公開靜態 metadata 搜尋。

## Tool 資料模型

| 欄位 | 必要 | 說明 |
|---|---|---|
| id | 是 | 穩定、不可因翻譯改變的 kebab-case ID |
| slug | 是 | 頁面路徑片段 |
| name | 是 | 繁中與英文名稱 |
| description | 是 | 繁中與英文短描述 |
| category | 是 | 固定 category ID，不使用顯示文字 |
| tags | 是 | 搜尋用同義詞，可含中英文 |
| processing | 是 | local、p2p、server-assisted 之一 |
| noUpload | 是 | 是否完全不把使用者檔案送到本站伺服器 |
| status | 是 | available、beta、planned、disabled |
| featured | 是 | 是否為首頁精選 |
| sortOrder | 是 | 穩定排序值 |
| updatedAt | 是 | metadata 更新日期 |

只有 `available` 與明確允許曝光的 `beta` 項目可出現在一般搜尋。`planned` 不應混進可用結果。

## GET /api/tools

用途：工具目錄、首頁 Featured tools、分類頁。

Query：

- locale：`zh-Hant` 或 `en`。
- q：選填；提供目錄頁搜尋時使用，仍由 server 排序與分頁。
- category：選填，固定 category ID。
- status：預設只回傳 available／可曝光 beta。
- featured：選填 boolean。
- page：從 1 開始。
- limit：有 server-side 上限。
- sort：預設依 sortOrder，再依 name。

Response metadata：

- items
- page
- pageSize
- totalItems
- totalPages
- locale
- generatedAt

快取建議：public、約 1 小時；metadata 更新後可主動 purge。

## GET /api/search

用途：Command Search 的快速搜尋。

Query：

- q：必要；去除頭尾空白後才搜尋。
- locale：必要，預設由頁面語言決定。
- category：選填。
- limit：Command Search 預設 8，server 設上限。

搜尋規則：

1. 完整名稱相符。
2. 名稱前綴。
3. localized name 與 tags。
4. category。
5. description 關鍵字。

英文搜尋不區分大小寫；中英文標點與多餘空白先正規化。首版不需要模糊搜尋到容忍任意拼字錯誤，避免不透明排序。

快取 key 必須包含正規化 query、locale、category 與 limit。短期 cache 可接受，但不要記錄完整個人搜尋歷史。

## GET /api/stats

回傳：

- 可用工具數。
- 已完成任務總數或經過誠實捨入的顯示數。
- 已收到工具請求數。
- 更新時間。

統計不是即時要求，可快取 15–60 分鐘。資料無法取得時回傳明確 unavailable 狀態，前端隱藏數值，不顯示假的 0。

## POST /api/track-use

只在工具實際完成一次任務後呼叫。

允許資料：

- toolId
- event version
- 可選的粗粒度 client timestamp

禁止資料：

- 檔案名稱、內容、大小、hash。
- 輸入文字或轉換結果。
- 電子郵件、Discord ID、裝置指紋。
- 可跨站追蹤的 user ID。

Worker 驗證 toolId、限制 payload 大小並做基本 rate limit。此 endpoint 失敗不可阻擋使用者取得結果。

## POST /api/request-tool

欄位：

- toolName：必要，合理長度限制。
- category：必要，允許值清單。
- reason：必要，設定最低與最高長度。
- contact：選填。
- locale：必要。
- turnstileToken：正式環境必要。
- website：honeypot，正常使用者應保持空白。

處理順序：

1. 檢查 content type 與 payload 大小。
2. honeypot。
3. 欄位 schema。
4. Turnstile。
5. rate limit。
6. 清理 Discord markdown／mention。
7. 由 Worker 發送 Discord Webhook。
8. 回傳中性成功訊息。

前端永遠不可取得 Webhook URL。成功 response 不透露 Discord channel 細節，也不承諾實作日期。

## WebRTC Signaling

- signaling 只交換建立直接連線所需的暫時資料。
- 不儲存檔案，不建立 TURN relay。
- Room ID 必須短期有效、難以猜測並具 rate limit。
- 介面清楚說明某些企業、校園或行動網路可能阻擋直連。
- 連線失敗時提供誠實替代方案，不無限重試。

## KV 使用

建議用途：

- total uses
- per-tool uses
- request count
- 短期 rate limit state
- cached stats
- 暫時 signaling metadata

KV 不用於需要強一致交易的計數，也不應被描述成精準即時統計。若未來需要查詢與審核大量請求，再評估 D1。

## i18n 路由

建議：

- 英文為預設：`/`、`/tools/`、`/docs/`。
- 繁體中文加前綴：`/zh-tw/`、`/zh-tw/tools/`、`/zh-tw/docs/`。
- 工具 slug 第一階段保持英文且跨語言一致。
- 語言切換應前往同一內容的對應 locale，不回到首頁。
- query、category filter 與頁碼在切換語言時保留。

每頁設定正確的 `lang`、canonical 與雙向 hreflang。缺少翻譯的頁面不可假裝已翻譯；應明確 fallback 並避免錯誤 hreflang。

## 翻譯規則

- UI 字串使用穩定 key，不以英文原文當 key。
- metadata 同時保存繁中與英文，不在 client 即時機器翻譯。
- 中文使用台灣／繁體慣用語，但技術名詞可保留常見英文，例如 JSON、WebRTC、Base64。
- 日期、數字與複數依 locale 格式化。
- 錯誤 message 由前端依 error code 翻譯；Worker 不接受任意翻譯字串作為邏輯依據。
- Search tags 可包含跨語言同義詞，讓中文頁搜尋 `compress` 仍可找到壓縮工具。

## Theme 儲存

- 值只有 system、light、dark。
- 儲存在 local storage 或等效本地設定，不上傳 Worker。
- 首次載入 system；使用者明確選擇後覆蓋。
- 伺服器輸出的基本內容在沒有 JavaScript 時仍可閱讀。

## 無障礙基準

目標：WCAG 2.2 AA。

- 所有功能可用鍵盤完成。
- Focus 順序符合視覺順序，focus-visible 清楚。
- 搜尋面板遵循 dialog／combobox 模式，含焦點管理與 Escape。
- 拖放區同時是可操作的檔案選擇控制。
- icon-only button 具 accessible name 與 tooltip。
- 文字對比至少 4.5:1；大型文字至少 3:1；元件邊界與狀態至少 3:1。
- 錯誤與成功由文字、圖示和顏色共同表達。
- 動態結果使用適當 live region，但避免每個按鍵都朗讀整份結果。
- 支援 200% zoom，不產生水平捲動的核心內容。
- 觸控目標至少 44 × 44px。
- 完整遵守 reduced motion。

## 隱私文案要求

每個工具頁必須能回答：

- 檔案是否離開裝置？
- 是否呼叫 Worker？呼叫時送了什麼？
- 結果是否被儲存？
- 有哪些瀏覽器或網路限制？

「Local」只能用於真正完全在瀏覽器處理檔案內容的工具。若 Worker 只接收匿名完成事件，需另行說明，但不可讓 badge 暗示任何檔案上傳。

## 安全與錯誤

- 所有輸入由 Worker 重新驗證，不信任前端。
- 限制 request body、query 長度與回應筆數。
- Discord 內容防止 mention、markdown 注入與 log 洩漏。
- 錯誤畫面不顯示 stack、secret、KV key 或 Webhook 資訊。
- API 逾時提供可重試訊息；本地工具本身不因 stats 或 tracking API 故障而失效。
