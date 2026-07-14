# 視覺設計系統

## 設計方向

名稱：Precision Workbench／精密工作台。

介面應像一套被長期使用、持續打磨的個人工具，而不是一般 SaaS landing page。整體保持理性、安靜、可信任；以橘紅色短暫標記焦點，以技術網格和等寬標籤帶出 0png 的個人風格。

## 品牌識別

### 建議標誌

第一階段使用文字標誌 `0png / tools`，避免在產品方向未穩定前投入複雜 logo 系統。

- `0png` 使用主要字體粗體。
- `/ tools` 使用等寬字體與次要文字色。
- 小尺寸 favicon 可使用抽象的 `0/` 符號。
- 標誌不可套漸層、發光或多色描邊。

### 主要記憶元素

- 橘紅訊號色。
- 搜尋框／命令面板式首頁入口。
- 以細線、座標點與角標組成的工作台卡片。
- `LOCAL`、`NO UPLOAD`、`BETA` 等短等寬狀態標籤。

## 色彩系統

### 亮色主題

| Token | 色碼 | 用途 |
|---|---:|---|
| Canvas | `#F3F0E8` | 全站暖白背景 |
| Surface | `#FAF8F2` | 卡片、工作區 |
| Surface Raised | `#FFFFFF` | 浮層、搜尋結果 |
| Surface Strong | `#E8E1D4` | 次要面板、hover 底色 |
| Ink | `#171714` | 標題、主要文字 |
| Ink Muted | `#68665F` | 次要文字 |
| Ink Faint | `#8C8980` | metadata、placeholder |
| Border | `#D7D1C5` | 一般邊框 |
| Border Strong | `#BDB5A6` | focus 以外的強分隔 |
| Accent | `#FF5C35` | 主要 CTA、活動狀態 |
| Accent Hover | `#E94B27` | 主要 CTA hover |
| Accent Soft | `#FFE0D4` | 標籤與選取背景 |
| Accent Ink | `#9F2D16` | 亮底上的橘紅文字 |
| Link | `#2459C4` | 文字連結 |
| Success | `#247452` | 成功狀態 |
| Warning | `#966018` | 警告狀態 |
| Danger | `#B83C35` | 錯誤與破壞性操作 |

### 暗色主題

| Token | 色碼 | 用途 |
|---|---:|---|
| Canvas | `#090A0B` | 全站背景 |
| Surface | `#111315` | 卡片、工作區 |
| Surface Raised | `#181B1F` | 浮層、搜尋結果 |
| Surface Strong | `#20242A` | 次要面板、hover 底色 |
| Ink | `#F5F2EA` | 標題、主要文字 |
| Ink Muted | `#AAA79F` | 次要文字 |
| Ink Faint | `#7E807F` | metadata、placeholder |
| Border | `#2B2E32` | 一般邊框 |
| Border Strong | `#41464C` | focus 以外的強分隔 |
| Accent | `#FF6B47` | 主要 CTA、活動狀態 |
| Accent Hover | `#FF825F` | 主要 CTA hover |
| Accent Soft | `#3A1D16` | 標籤與選取背景 |
| Accent Ink | `#FF9A7F` | 暗底上的橘紅文字 |
| Link | `#84A7FF` | 文字連結 |
| Success | `#62C69A` | 成功狀態 |
| Warning | `#E2AE5C` | 警告狀態 |
| Danger | `#FF817A` | 錯誤與破壞性操作 |

### 色彩使用規則

- Accent 面積原則上不超過單一畫面的 10%。
- 大段正文永遠使用 Ink 或 Ink Muted，不使用 Accent。
- 主要按鈕可使用 Accent 背景搭配近黑文字；實作時必須再次做 WCAG 對比驗證。
- Focus ring 使用 Link 色，不能只靠 Accent 或陰影。
- 成功、警告、錯誤不可只靠顏色，必須同時有圖示與文字。
- 漸層只允許出現在首屏低對比環境光，不用於按鈕或文字填色。

## 字體

### 字體角色

- Display／Latin：`Instrument Sans`，用於英文大標題與數字。
- CJK／Body：`Noto Sans TC`，用於繁體中文與一般正文。
- Technical：`IBM Plex Mono`，用於快捷鍵、檔案資訊、API、狀態標籤與程式資料。

所有字體需採可自行託管的版本，避免第三方字體請求洩漏 IP 或造成顯示阻塞。

### 字級

| 角色 | 桌面 | 手機 | 行高 | 字重 |
|---|---:|---:|---:|---:|
| Hero | 72px | 44px | 1.02 | 650–700 |
| Display | 56px | 38px | 1.06 | 650 |
| H1 | 44px | 34px | 1.12 | 650 |
| H2 | 32px | 28px | 1.2 | 650 |
| H3 | 22px | 20px | 1.3 | 600 |
| Lead | 20px | 18px | 1.55 | 400 |
| Body | 16px | 16px | 1.7 | 400 |
| Small | 14px | 14px | 1.55 | 450 |
| Label | 12px | 12px | 1.4 | 550 |

中文標題不使用過緊字距。英文大標可略微收緊；正文保持正常字距。每行正文理想長度為 48–72 個英文字元，中文約 24–36 字。

## 空間尺度

以 4px 為最小單位，常用間距如下：

| Token | 數值 | 常見用途 |
|---|---:|---|
| 1 | 4px | 圖示微調 |
| 2 | 8px | 圖示與文字、緊密群組 |
| 3 | 12px | 標籤內距、小元件 |
| 4 | 16px | 一般元件間距 |
| 5 | 20px | 卡片小內距 |
| 6 | 24px | 卡片內距、表單欄位 |
| 8 | 32px | 群組間距 |
| 10 | 40px | 區段內層 |
| 12 | 48px | 標題與內容 |
| 16 | 64px | 大群組 |
| 24 | 96px | 手機區段間距 |
| 32 | 128px | 桌面區段間距 |

### 間距組合規則

不要把 spacing token 當成任意選單；相同類型的內容必須使用固定組合：

- 共用 layout token 分成 `grid gap`（16–24px）、`panel inset`（16–24px）、`section gap`（32–48px）、`hero → workspace`（64–88px）與 `major section gap`（96–128px）；頁面不可各自新增相近的 magic number。
- 同一頁面的 H1、主要工作區與後續內容必須選定同一個 shell 左緣；Wide shell 與 Content grid 不可在相鄰段落交錯造成 32px 走位。

- Eyebrow → heading：8–12px。
- Heading → lead：16–24px。
- Lead → primary action：32–40px。
- Section intro → content grid：32–48px。
- Card visual → card copy：24–32px。
- Card title → description：8–12px。
- Description → metadata：由彈性空區吸收，但最少 24px。
- Grid row gap：與 column gap 相同，不在同一 grid 混用多個 gutter。
- Major section → major section：桌面 128px、手機 80–96px。

留白應集中在內容群組之間，而不是平均塞在每一個元素四周。相鄰且語意相關的 label、title、description 必須看起來是一組。

## 網格與容器

- Wide shell：最大 1280px，用於 Header、Hero、頁面標題與左右分欄區。
- Content grid：最大 1216px，用於工具卡、bento、技術圖與主要工作區。
- Reading measure：理想 720px，最大 760px，用於 Docs、FAQ 與長文。
- 桌面：12 欄；bento gutter 16px，一般工具 grid 20–24px，editorial grid 32px。
- 平板：8 欄，20px gutter，外側 32px。
- 手機：4 欄，16px gutter，外側 20px。
- Wide shell 與 Content grid 必須水平置中；裝飾可越界，文字與操作不可越界。
- Header 使用 Wide shell；卡片內容預設使用 Content grid。
- Hero 高度依內容決定，不強制滿螢幕；桌面建議首屏可看見下一區段的起點。

### 12 欄使用方式

- 首頁置中 Hero：文字 6–7 欄，搜尋面板 7–8 欄；其餘欄位作呼吸空間。
- 首頁左右 Hero：文案 7 欄、說明圖 5 欄，中間至少保留 1 個 gutter。
- 工具頁：標題／工作區 8–9 欄，privacy／limits 摘要 3–4 欄。
- 一般 Tool Card：4 欄；Featured Card：8 欄；不可出現 5／7 欄的隨機比例。
- Docs：文章置中 7–8 欄，其餘欄位平均留白；breadcrumb 與頁內目錄放在文章上方，不使用左右 Sidebar。

### 垂直節奏

- 首頁 Header 後到 Hero 主標題：128–200px，依是否有浮動 Header 調整。
- 內頁 Header 後到 H1：72–112px。
- Hero 文案結束到第一個大型工作區：64–88px。
- Section heading 區塊高度不超過其後內容的 1/3。
- 大區段結束後保留完整 96–128px，不用額外分隔線同時切段。

### 卡片幾何

- Compact card padding：20px。
- Standard tool card padding：24px。
- Editorial／request card padding：32px。
- Tool grid 卡片高度允許內容決定，但同一 row 需等高。
- Featured card 的 visual stage 約佔高度 55–65%，文字區固定於下方。
- Metadata 靠近底部對齊；不同描述長度由中段彈性留白吸收，不拉大行距。

## 圓角

| Token | 數值 | 用途 |
|---|---:|---|
| Small | 6px | 標籤、快捷鍵 |
| Control | 10px | 輸入框、按鈕 |
| Card | 14px | 一般卡片 |
| Panel | 18px | Hero 搜尋面板、工具工作區 |
| Pill | 999px | 僅狀態 chip、篩選 chip |

禁止把所有卡片和按鈕都做成大膠囊。功能性控制維持 10px 左右，讓網站保持工具感。

## 邊框與陰影

- 一般卡片使用 1px Border。
- Hover 優先改變 Border Strong、背景與輕微位移，不加大面積陰影。
- 浮層陰影：低透明黑色、大模糊、無明顯色偏。
- 暗色模式依靠 surface 層級與邊框，不使用白色外發光。
- 拖放區 active 可增加 2px Accent 內框，但不能造成 layout shift。

同一個三欄群組如果概念上是一套系統，優先使用共同外框加內部分隔線；只有可以獨立跳轉、排序或重排的項目才使用分離卡片。

## 圖示

- 使用一致的線性 SVG icon library；建議 Lucide。
- 一般尺寸 18–20px，stroke 約 1.75px。
- 狀態圖示 16px，工具分類圖示 22–24px。
- 所有 icon-only button 必須有 tooltip 與可讀的 accessible name。
- 只在圖示無法清楚表意時才搭配文字；不可用 emoji 取代正式介面圖示。

## 背景材質

- 可使用 24px 或 32px 的低對比點陣，但透明度保持極低。
- 技術座標線只出現在 Hero、工具區段標題或空狀態。
- 暗色 Hero 可使用一個橘紅環境光；亮色 Hero 用非常淡的暖橘紙張暈染。
- 禁止使用全站移動噪點、持續閃爍光效或追蹤游標的大型光球。

點陣與座標線應落在 Content grid 外側或卡片 visual stage，避免穿過正文。任何背景紋理在文字後方的明暗差不得高於鄰近 Surface 層級。

## 主題切換

- 三種模式：Light、Dark、System。
- 首次使用跟隨作業系統；使用者選擇後儲存在本機。
- 初始 HTML 繪製前就套用主題，避免亮暗閃爍。
- 切換只做 150–220ms 的顏色過渡；不做全畫面遮罩動畫。
- 高對比與強制色彩模式下，功能必須仍可辨識。
