# 元件與頁面規格

## 元件原則

- 元件先服務任務，再服務展示。
- 同一資訊只顯示一次，不用 badge、圖示與標題重複表達。
- 互動狀態至少包含 default、hover、focus-visible、active、disabled、loading、error。
- Loading 不改變版面尺寸；結果出現時不推動主要控制離開視線。
- 元件文字需要支援中文較長詞組與英文句子，不以固定寬度裁切核心資訊。

## Header

全站採頂部 Navbar，不使用 Sidebar。Navbar 是首頁、工具目錄、工具頁、Docs、Privacy、Terms 與 Request a Tool 的共同主要導覽。

### 桌面

- 左側：`0png / tools`。
- 中間：Tools、Categories、Docs、Request a Tool。
- 右側：搜尋快捷鍵、語言切換、主題切換。
- 高度 64–72px，背景可輕微半透明，但內容捲動時必須保持可讀。
- 首頁與內頁使用同一套浮動面板骨架；相同 viewport 與 locale 下的 shell 寬度、頂部距離、高度、padding、品牌與控制項 baseline 必須完全一致。內頁只允許調整不影響 geometry 的陰影強度。
- 浮動版使用 1280px Wide shell，距視窗頂端 16px；內距約 24–32px。
- 導覽項目間距 28–36px；Logo 與導覽、導覽與右側控制之間使用彈性空區，不平均撐開每一項。
- Header 下方到首頁 Hero 的距離為 128–200px；工具內頁縮至 72–112px。

### 手機

- 左側標誌，右側依序保留搜尋、主題、menu。
- 語言與完整導覽放入 menu。
- 當 desktop 導覽與右側控制在中小 viewport 無法保持間距時，提早切換 compact header，不壓縮或重疊文字導覽。
- Compact theme control 使用單一圖示按鈕循環 System／Light／Dark，按鈕需同步更新 accessible name；完整三段文字控制仍保留在 desktop。
- 最窄手機可隱藏品牌的 `/ tools` suffix，但 `0png` 主品牌、Search、Theme、Menu 都必須保留。
- Menu 展開後使用實心 Surface，不用模糊背景承載長文字。
- Menu 是由 Navbar 觸發的暫時性 overlay／popover；關閉後不保留側欄占位，也不改變主要內容 grid。

## Command Search

這是全站最重要的共用元件。

### 外觀

- 桌面高度 64px，手機 56px。
- 左側搜尋圖示，中間輸入，右側顯示 Command/Ctrl + K。
- Hero 版本放在 Panel 中，可附一句隱私提示。
- Header 版本可縮成 icon + shortcut，但點擊後開啟相同搜尋面板。
- Hero 版本最大寬度約 760–820px；不要和 1280px shell 一樣寬。
- 輸入文字與 icon 間距 12–16px；shortcut 與右邊界約 16–20px。
- 搜尋結果面板與輸入框左右邊界完全一致，結果 row 高度 56–64px。

### 行為

- 輸入 2 個字元後呼叫 Worker `/api/search`；中文單字也可開始搜尋。
- 150–250ms debounce；新請求發出時取消舊請求。
- 鍵盤支援上下選擇、Enter 開啟、Esc 關閉。
- 結果最多先顯示 8 筆，末尾可前往完整工具目錄。
- 無結果時提供清除搜尋與 Request a Tool，不要只顯示空白。
- 網路錯誤時顯示重試；不可偷偷回退為搜尋前端靜態 JSON。

## Tool Card

### 必要內容

- 分類 icon。
- 工具名稱。
- 一句描述，最多約兩行。
- `LOCAL`、`NO UPLOAD`、`BETA` 等必要狀態。
- 右上角 Arrow Up Right 只作為視覺提示，整張卡片是同一連結。

### 視覺規則

- 一般目錄卡最小高度 220px、padding 24px，三欄 gutter 20–24px。
- 工具名稱比描述高一個層級，不使用巨大圖示。
- Hover 最多上移 3px，邊框加強；不做 3D 翻面。
- Featured 卡片可以跨兩欄並包含一個低對比工具示意圖。
- Featured grid 使用 1216px Content grid 與固定 16px gutter；一般卡 4 欄、大卡 8 欄。
- 狀態 metadata 固定靠近卡片底部；描述長度不同時用中段留白補齊，不改 metadata 基線。
- 卡片上方 visual stage 與下方 copy 分區，不把 icon、標題、描述散落在整張卡片。

## Category Filter

- 使用橫向可捲動 chips 或 desktop tab row。
- Active 狀態同時具有底色、文字權重與可讀狀態，不只改色。
- URL 應反映選定分類，便於分享與返回。
- 行動版不使用難以操作的 hover submenu。

## Tool Workspace

### 結構

1. Input zone
2. Options
3. Primary action（只有工具無法即時處理時才需要）
4. Progress / status
5. Result zone

### 檔案工具

- Drop zone 同時支援拖放與檔案選擇。
- 清楚列出支援格式、單檔／多檔、大小限制。
- 檔案選取後顯示名稱、大小、類型與移除按鈕。
- 若完全本地處理，在 drop zone 附近顯示 `Processed locally`，不是藏在頁尾。
- 下載完成後不要自動清除結果；讓使用者能再次下載或處理下一個檔案。

### 文字工具

- 桌面使用左右分割 input/output；手機改為上下排列。
- Formatter 類工具使用單一共用 frame、對齊的 pane header、editor 與固定狀態列，不把輸入、操作與輸出拆成互相漂浮的卡片。
- 主要操作緊鄰輸入區，Copy 固定在輸出 header；成功、錯誤與空狀態不可造成 editor 或 toolbar 位移。
- Copy、Clear、Swap 等操作使用標準圖示並提供 tooltip。
- 輸入區保持原始文字，錯誤位置要可定位，不只顯示「格式錯誤」。

#### Base64 文字工具

- Plain text 一律先以 UTF-8 轉成 bytes，Unicode、emoji、combining mark 與 BOM 必須可 exact round-trip；不完整 surrogate 必須拒絕，不可靜默換成 replacement character。
- Decode 只忽略 ASCII whitespace，接受省略尾端 padding，但拒絕 Base64URL、錯置 padding、非 canonical pad bits 與非 UTF-8 binary output。
- 切換模式、輸入變動或驗證失敗時，舊 output、copy、download、swap 必須立即失效，避免操作過期內容。

#### Color Converter

- Canonical model 使用 sRGB RGBA：RGB channel 為 0–255 整數，alpha 為 0–1；HEX 支援 3／4／6／8 位，HSL 使用 CSS sRGB 公式。
- HEX6 ↔ RGB 必須 bit-exact；RGB → 顯示 HSL → RGB 的每個 channel 誤差不超過 1；HEX8 alpha round-trip 誤差不超過 0.002。
- 原生 color input 只能是輔助；HEX、RGB、HSL 與 alpha 必須都有 visible label 的鍵盤輸入。無效輸入保留上一個有效 preview 與 raw value，不 silent clamp。

## Button

### 等級

- Primary：每個工作區最多一個，Accent 背景。
- Secondary：Surface 背景與 Border。
- Ghost：導覽、次要文字操作。
- Danger：只用於清除不可逆資料或取消流程。

### 尺寸

- Small：32px，表格或 compact toolbar。
- Medium：40px，一般介面。
- Large：48px，Hero 與主要工具操作。
- 觸控目標至少 44 × 44px；視覺尺寸較小時用透明 hit area 補足。

## Form Field

- Label 永遠顯示，不用 placeholder 取代。
- Helper text 放在輸入下方；錯誤發生時由 error text 取代或並列。
- 必填與選填用文字說明，不只用星號。
- Focus ring 2px，與背景具有充分對比。
- 表單送出時鎖定重複提交，但不可清除已填內容。

## Status、Toast 與 Progress

- Toast 適合「已複製」、「設定已儲存」等短暫結果。
- 需要使用者處理的錯誤放在相關元件旁，不只放 Toast。
- 本地快速處理不要製造假的進度條。
- 能測量的長任務才顯示百分比；否則顯示具體階段文字。
- 成功狀態應聚焦在下一個可行操作，例如 Download 或 Copy。

## Privacy Badge

允許狀態：

- Local processing
- No upload
- Direct P2P
- Server-assisted

每個狀態都必須有 tooltip 或可展開說明。`Server-assisted` 不使用警告色，重點是透明說明實際資料流。

## 首頁規格

### Hero

- Eyebrow：`Private tools, without the nonsense.`／`實用工具，不搞多餘的。`
- 主標題控制在兩行內，核心字眼是「工具」與「留在你的裝置」。
- 主操作為 Command Search；次操作為 Browse all tools。
- 一側可放抽象工作台圖形：檔案進入瀏覽器、完成處理、沒有雲端上傳箭頭。
- 首屏不放三個以上 CTA。
- 置中方案的標題最大寬度約 720px、Lead 約 620px；左右方案的文案使用 7 欄、圖形使用 5 欄。
- Eyebrow 到標題 8–12px、標題到 Lead 20–28px、Lead 到搜尋面板 32–40px。
- Hero 不強制 100vh；桌面首屏底部應透露下一區段 24–64px，提示頁面仍可捲動。

### Featured Tools

- 5–7 張 bento cards。
- 至少包含一張大卡，但不要每次載入隨機重排。
- 資料由 `/api/tools` 取得；載入前使用與最終卡片同尺寸的 skeleton。
- Section intro 到 grid 保留 36–48px；grid row／column gap 固定一致。
- 首列可採 8+4 欄，次列 4+4+4 或 4+8；不得每次載入隨機改變版型。

### Trust Section

- 用簡圖解釋 Browser does the heavy work、Worker coordinates only。
- 清楚列出例外：工具請求、匿名計數、WebRTC signaling。
- 提供 Local processing docs 連結。

## 工具目錄頁規格

- H1 與簡短說明。
- Sticky search + filters，只在不遮擋內容時啟用。
- 結果數量以 server response 為準。
- Grid 桌面 3 欄、平板 2 欄、手機 1 欄。
- API loading、empty、error 各有完整狀態。
- Pagination 優先於無限捲動，便於 SEO、返回位置與鍵盤使用。
- 目錄採規律等寬 grid，不使用 bento；bento 只屬於首頁精選內容。
- H1／說明與 search filters 之間 40–56px；filters 與 grid 之間 24–32px。

## 工具頁規格

- 工作區在桌面首屏內盡量可見。
- 標題區不超過總高度三分之一。
- 本地處理 badge 與限制放在操作附近。
- 說明內容在工具之後，不要先要求閱讀教學。
- Related tools 只顯示同類或可自然接續的工具。
- 工具頁 H1、工作區與後續說明統一使用 1216px Content grid，確保標題、操作面板與文章區左緣完全對齊；Navbar 才使用 1280px Wide shell。
- 桌面可用 8+4 欄：主要工作區 8 欄，privacy／limits 4 欄；手機依序堆疊。
- 工作區與說明文章之間至少 96px，避免操作介面與 SEO 內容混成一塊。

## Docs 頁規格

- 不使用左側或右側 navigation sidebar。
- 頂部 Navbar 下方依序放 breadcrumb、文章標題、摘要與頁內目錄。
- 文章置中，寬度 680–760px；較寬的 API table／diagram 可暫時擴至 960px。
- 頁內目錄預設放在文章開頭。長文件可使用 Navbar 下方的 compact sticky section selector，但不可形成永久側欄。
- API method、path、rate limit 使用等寬字。
- 提示框分為 Note、Privacy、Limit、Warning；顏色之外要有標題與圖示。
- 手機頁內目錄收合為文章頁首 selector，不能覆蓋閱讀內容。

## Request a Tool 頁規格

- 表單欄位：Tool name、Category、Why do you need it、Optional contact。
- 頁面明示請求可能送到 Discord review channel。
- Contact 欄位明示是否公開、如何使用與可留空。
- 成功後保留提交摘要，提供回首頁或再提交。
- 失敗後保留所有輸入並提供具體重試方式。

## Footer

Footer 沿用 0png 主站的 signature footer 語言，詳細尺寸、內容與動效見 [Navbar 與 Footer 規格](footer-and-navigation.md)。

- 保留透視網格、中央光束、背景 orb、超大低對比字樣與 GitHub CTA。
- 將內容改為 tools 站的導覽、隱私承諾與 `TOOLS THAT ACTUALLY WORK.`。
- 首頁使用完整 signature 版本；工具與 Docs 內頁使用較短 compact 版本。
- 顯示 `Built by 0png`、目前年份，以及 0png.dev、GitHub、Discord、Tools、Docs、Privacy、Terms。
- 不放 newsletter、社群證言或假企業地址。
