# Navbar 與 Footer 規格

## 導覽決策

`tools.0png.dev` 全站使用頂部 Navbar，不使用 Sidebar。

此決策適用於：

- 首頁。
- 工具目錄與分類。
- 單一工具頁。
- Docs 與 API 文件。
- Request a Tool。
- Privacy、Terms 與其他內容頁。

Sidebar 容易讓工具站看起來像後台管理介面，也會壓縮工具工作區。本站以 Navbar、Command Search、水平 filters、breadcrumb 與文章內目錄完成導覽。

## Navbar 資訊架構

### Desktop

由左至右：

1. `0png / tools` 品牌連結。
2. Tools。
3. Categories。
4. Docs。
5. Request a Tool。
6. 彈性空區。
7. Command Search shortcut。
8. Language。
9. Theme。

`Categories` 可開啟 compact mega menu，但只顯示已有可用工具的分類。Menu 由 Navbar 向下展開，不形成左側欄。

### Mobile

由左至右保留：

1. 品牌。
2. Search。
3. Theme。
4. Menu。

Desktop controls 在無法維持既定間距前就切換為 compact header，不等待文字互相重疊。Compact theme control 使用單一圖示按鈕循環 System／Light／Dark，並以 accessible name 回報目前狀態；最窄手機可省略 `/ tools` suffix，但不可移除 `0png`、Search、Theme 或 Menu。

Menu 點擊後開啟暫時性全寬 popover／sheet。它不是 persistent sidebar：

- 關閉後完全移除導覽占位。
- 不推動主內容左右位移。
- Esc、點擊遮罩與明確 Close 都可關閉。
- 關閉後 focus 回到 Menu trigger。

## Navbar 視覺

### 首頁浮動版

- 使用 1280px Wide shell。
- 距視窗頂端 16px。
- 高度 68–72px。
- 左右內距 24–32px。
- 圓角 14–16px。
- 背景比 Canvas 高一層，搭配 1px Border。
- 可使用非常輕的 backdrop blur，但文字對比不可依賴 blur。
- 暗色模式只使用近黑層級與細邊框，不做白色外發光。

### 內頁固定版

- 保持與首頁相同的浮動面板骨架，內容限制在 1280px Wide shell。
- 同一 viewport 與語系下，頂部距離、panel 高度、padding、品牌位置與所有控制 baseline 必須和首頁逐像素一致；active 狀態不得因 font-weight 改變其他項目的位置。
- 可保留 1px Border 與較輕的陰影，但差異只能影響 paint，不得改變 layout geometry。
- Sticky 只在不遮擋工具內容時啟用；向下捲動可保持原高度，不做反覆縮放。

### Active 與 Hover

- Active page 使用 Ink、字重與短底線／狀態點共同表達。
- Hover 只改文字與背景，不讓 nav item 上下跳動。
- Focus-visible 使用 2px Link 色 focus ring。
- Theme／Language／Search icon button 均需 tooltip 與 accessible name。

## Navbar 間距

- Logo 到第一個 nav item：48–72px。
- Nav item 之間：28–36px。
- Icon 與文字：8–10px。
- 右側 icon controls：8px group gap；不同功能群組之間 16–20px。
- Dropdown 與 Navbar：8–12px。
- Dropdown padding：12px 外層、每列 12–16px。

## 無 Sidebar 的替代模式

### 工具目錄

- Navbar 的 Tools／Categories 入口。
- 頁面頂部 Command Search。
- Search 下方水平 category filters。
- 手機 filters 水平捲動或使用單一 Filter popover。

### Docs

- Navbar 的 Docs 入口。
- Breadcrumb。
- 文件標題與摘要。
- 文章開頭的頁內目錄。
- 長文件使用 Navbar 下方 compact sticky section selector。
- Previous／Next document navigation 放在文章底部。

### 工具頁

- Breadcrumb 顯示 Tools → Category → Current tool。
- Related tools 放在內容底部。
- Privacy／limits 是內容卡片，不是 navigation sidebar。

## Footer 參考來源

Footer 沿用 `reference/footer/Footer.astro` 的 0png signature language，但不直接複製樣式與內容。

保留：

- Perspective grid floor。
- Central beam。
- Radial vignette。
- Background orb。
- 超大、低對比、uppercase display typography。
- 中央 GitHub CTA。
- Mono uppercase copyright。

調整：

- 原本純白光改為 tools 站的橘紅 Accent。
- 原本 `DESIGNED BY 0PNG` 改成工具站訊息。
- 加入 Tools、Docs、Privacy 等必要導覽。
- 不在每個內頁強制使用 `min-height: 100vh`。
- 網格動畫改為 transform-based，並在 Footer 離開 viewport 後暫停。
- Footer 不承擔全站唯一導覽；主要導覽仍由 Navbar 負責。

## Footer 內容架構

### Top utility rail

位於 signature stage 上方，使用 1216px Content grid：

- 左側：`0png / tools` 與一句品牌承諾。
- 中間：Tools、Categories、Request a Tool。
- 右側：Docs、Local processing、Privacy、Terms。
- 外部連結：0png.dev、GitHub、Discord，帶 external-link icon。

Desktop 可分為 3–4 組；mobile 依兩欄排列。Footer link 不重複顯示目前頁面不需要的深層分類。

### Signature stage

視覺中心沿用原 Footer：

- 裝飾大字：`TOOLS THAT`／`ACTUALLY WORK.`。
- Accessible heading：`Useful tools, built by 0png.`／`真正實用的工具，由 0png 製作。`
- Primary CTA：`View source on GitHub`。
- Secondary CTA：`Request a tool`。
- Trust line：`LOCAL FIRST · NO LOGIN · NO ADS`。
- Copyright：`© {year} 0PNG. ALL RIGHTS RESERVED.`。

大字是品牌背景，不是主要閱讀文字；對比維持約 5–8% visual opacity，但 accessible heading 必須存在於語意結構中。

## Footer 尺寸

### Homepage signature variant

- Top utility rail padding-top：96–112px。
- Signature stage 高度：680–820px，約 75–85svh，但不強制滿螢幕。
- 大字尺寸：`clamp(3.5rem, 13vw, 12rem)` 的視覺比例。
- 大字與 CTA：40–56px。
- CTA 與 trust line：24–32px。
- Footer 底部安全距離：32–48px。

### Compact inner-page variant

- 總高度：約 480–600px。
- Top utility rail padding-top：72–88px。
- 大字最大尺寸降低約 25–35%。
- Grid、beam、orb 仍保留，但亮度降低。
- 不因內容頁較短而把 Footer 撐到 100vh。

### Mobile

- 水平 padding：20px。
- Utility links：兩欄，column gap 24px、row gap 16px。
- Signature stage：480–560px。
- 大字最多兩行，不使用超出 viewport 的 nowrap。
- CTA 垂直排列並保持 44px 以上觸控高度。

## Footer 色彩

Footer signature stage 在 Light 與 Dark 主題都使用固定深色基底，以延續 0png 主站識別：

| 角色 | 建議值 |
|---|---:|
| Footer Canvas | `#08090A` |
| Footer Surface | `#101214` |
| Footer Ink | `#F5F2EA` |
| Footer Muted | `#9A9993` |
| Footer Faint | `rgba(245, 242, 234, 0.08)` |
| Footer Border | `rgba(245, 242, 234, 0.10)` |
| Footer Accent | `#FF6B47` |
| Footer Accent Soft | `rgba(255, 107, 71, 0.12)` |

Light page 進入 Footer 時，用 96–144px 的過渡區從暖白 Canvas 轉至 Footer Canvas。Dark page 則以細邊框和 surface 差區分，不需要明顯 gradient。

## Footer 背景圖層

由後至前：

1. 固定深色 Canvas。
2. 60px 左右的 perspective grid。
3. 中央橘紅 beam，寬約 30–40vw、最大 500px。
4. 低對比 orb，寬約 60–70vw、最大 900px。
5. 邊緣 vignette。
6. Display typography。
7. CTA、trust line、copyright。

Grid、beam 與 orb 必須 `pointer-events: none` 並從 accessibility tree 隱藏。文字與操作不能依靠背景光才看得清楚。

## Footer 動效

- Grid 以 transform 緩慢位移一個格距，18–24 秒線性循環；不動畫 background-position。
- Beam 只做非常低幅度 opacity 呼吸，6–8 秒。
- Orb 保持靜態，避免大型 blur layer 持續重繪。
- Footer 進入 viewport 時才播放；完全離開後 pause，而不是在整個 session 背景運行。
- Display typography、CTA 與 copyright 不做反覆漂浮。
- Reduced motion 時 grid 與 beam 完全靜止。
- Compact variant 可完全取消 ambient loop，只保留一次性 300–450ms 淡入。

## Footer CTA

- GitHub 是 primary，但使用 outline／dark surface 按鈕，不和工具頁主 CTA 使用相同實心 Accent。
- Request a Tool 是 secondary text／ghost action。
- External link 必須顯示 icon，並提供 `target` 行為提示。
- CTA hover 只加強 Border、Ink 與 1–2px icon 位移。

## Footer 無障礙與內容規則

- 裝飾大字標記為 aria-hidden；另提供正常語意 heading。
- Footer element 具有清楚的 landmark。
- 連結文字需具體，不使用多個相同的 `Learn more`。
- 外部連結安全屬性完整。
- 動畫遵守 reduced motion，背景不閃爍。
- Light 主題轉入深色 Footer 時，focus ring 需切換成適合深底的 Link／Accent 色。
- Footer 只顯示真實存在的 GitHub、Discord、Privacy 與 Terms URL。

## 禁止事項

- 不直接複製原 Footer 的純白光效。
- 不保留每頁 `min-height: 100vh`。
- 不用 Footer 取代 Navbar。
- 不加入 newsletter、假統計、假 status 或企業地址。
- 不讓透視網格穿過 utility links。
- 不把超大背景字當作唯一可讀標題。
- 不在 reduced motion 下保留 grid drift 或 beam pulse。
