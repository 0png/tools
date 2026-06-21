# GSAP 動效系統

## 文件依據

本規格已依專案 `.agents/skills/` 內下列 GSAP 指引重新整理：

- `gsap-core`
- `gsap-timeline`
- `gsap-scrolltrigger`
- `gsap-performance`
- `gsap-plugins`
- `gsap-utils`
- `gsap-frameworks`
- `gsap-react`

目前架構以 Astro 為主，因此實作核心採 GSAP 的 framework-agnostic lifecycle、scoped context 與 cleanup 模式。`gsap-react` 只在未來某個互動工具確實使用 React island 時套用，不為了動畫而引入 React。

## 動效目的

動效要做到三件事：

1. 說明資訊先後與空間關係。
2. 回應使用者操作，讓狀態改變不突兀。
3. 建立精密工作台的節奏，但不妨礙工具效率。

動效不是載入門、不是內容遮罩，也不是視覺炫技。搜尋、檔案處理、下載與複製永遠不需要等待裝飾動畫完成。

## 技術選用矩陣

| 能力 | 首版決策 | 用途／理由 |
|---|---|---|
| GSAP Core | 使用 | transform、autoAlpha、stagger、overwrite、matchMedia |
| Timeline | 使用 | Hero、Command Search 等有明確順序的編排 |
| ScrollTrigger | 節制使用 | 一次性 section／card reveal，不做全站捲動特效 |
| Flip | 條件式使用 | 工具 grid 在 client-side filter 後的短距離重排 |
| DrawSVG | 可選、延遲載入 | Trust diagram 的資料流線條；沒有解釋價值就不用 |
| SplitText | 首版不用 | 中英混排、responsive reflow 與無障礙成本高於收益 |
| ScrollToPlugin | 原則不用 | 一般 anchor 使用原生 scroll；避免改變使用者預期 |
| ScrollSmoother | 不用 | 不攔截原生捲動，不增加暈動與相容性成本 |
| Draggable／Inertia | 首版不用 | 現階段沒有需要拖曳慣性的核心功能 |
| Observer | 首版不用 | 不建立自訂手勢或全頁 slide navigation |
| Scramble／MorphSVG／Physics | 不用 | 不符合精密、安靜的產品語氣 |
| GSDevTools | 僅開發 | 可校準 timeline，但不得進 production bundle |

所有 plugin 必須在第一次使用前註冊，而且每個 runtime 只註冊一次。非全站需要的 plugin 採 route-level 或 component-level lazy load。

## CSS 與 GSAP 的責任邊界

使用 CSS：

- 主題顏色過渡。
- 單一 hover 的顏色、border、background。
- focus-visible、disabled、pressed 等即時狀態。
- 不需中斷、反轉或協調的簡單 120–180ms transition。

使用 GSAP：

- 兩個以上元素需要共享時間軸。
- 需要 stagger、label、reverse、overwrite 或 runtime control。
- API 資料插入後才知道 targets。
- 需要 ScrollTrigger、Flip 或高頻 pointer mapping。

不要讓 CSS transition 與 GSAP 同時控制同一元素的同一個 transform／opacity 屬性，否則容易產生競爭與延遲。

## Astro lifecycle 與作用域

### 建立時機

- 只在 client DOM 已存在後建立動畫。
- 每個 page section 或 island 使用自己的 root scope；不得用無作用域的全域 class selector。
- 一般 Astro page load 後初始化；若啟用 Astro ClientRouter／View Transitions，則在每次新頁 DOM 完成後重新初始化。
- API 插入 card 後才建立該批 card 的 reveal，不在空 skeleton 上預先建立 trigger。

### Context 與 cleanup

- 每個動畫模組都以 scoped GSAP context 管理其 tween、timeline 與 ScrollTrigger。
- 頁面離開、island unmount 或 Astro page swap 前必須 revert context。
- Event listener、ResizeObserver、pointer listener 與 plugin instance 一併清理。
- 動畫若由初始化之後的 click／pointer callback 才建立，callback 也必須納入相同 context-safe lifecycle。
- 不使用「全站 kill 所有 ScrollTrigger」作為日常 cleanup；只清理由該 scope 建立的 instance。

若未來使用 React island，改用 `@gsap/react` 的 `useGSAP`、scope 與 contextSafe；不要在 SSR 或 component render 期間執行 GSAP。

## Progressive enhancement 與首幀

- HTML／CSS 的預設狀態是內容完整可見。
- 只有 GSAP 已載入且 animation setup 成功後，才將特定 section 標記為 motion-ready 並套用初始隱藏狀態。
- 不在 server HTML 永久寫入 opacity 0，避免 JavaScript 失效時整頁消失。
- 隱藏且不可互動的元素使用 `autoAlpha` 語意，不只改 opacity，避免透明元素攔截 pointer。
- 多個 `from`／`fromTo` 連續操作同一 target／property 時，後續 tween 必須處理 `immediateRender`，避免起始狀態提前覆蓋。
- 動畫結束後以 clear props 或等效 cleanup 移除不再需要的 inline transform／visibility，讓 responsive CSS 重新接管。

## 動效 tokens

### 時長

| Token | 時長 | 用途 |
|---|---:|---|
| Instant | 80–120ms | pressed、icon state |
| Fast | 140–200ms | hover、tooltip、selection |
| Standard | 220–320ms | dialog、result panel、filter transition |
| Emphasis | 420–600ms | Hero element、section reveal |
| Sequence cap | 800–900ms | 一組非互動式首屏 timeline 的總長上限 |

時間是上限而非目標。使用者連續操作時應縮短或直接 overwrite 前一個 tween。

### Easing

- 一般進場：`power3.out`。
- 小型 UI 狀態：`power2.out`。
- 明確離場：`power2.in`。
- 位置交換／Flip：`power2.inOut`。
- scroll progress 若未來確實使用 scrub：只能使用 `none`。
- `back.out` 只允許極輕微成功圖示，且不可套在 panel 或文字。
- Bounce、elastic、rough、wiggle 不作為本站產品動效。

### 距離與縮放

- Micro：2–4px，icon／arrow。
- Small：8–12px，row／toast／result。
- Section：16–24px，heading／card reveal。
- Modal scale：0.98 → 1；不可從 0 或過度縮放。
- 一般 UI rotation：0；只允許 chevron、loading icon 等具有語意的旋轉。

## Timeline 編排規則

- 多步動畫必須使用 timeline，不以多個 delay 串接。
- Timeline 設定共用 defaults，子 tween 只覆寫真正不同的屬性。
- 使用具語意的 labels，例如 intro、search-ready、visual、complete；不要依賴難以維護的絕對秒數。
- 同時開始或部分重疊使用 position parameter；不要透過負 delay 模擬。
- Timeline instance 必須保留引用，方便 pause、reverse、kill 與 debug。
- ScrollTrigger 只能掛在 top-level timeline／tween，不能掛在 timeline 內的 child tween，也不能把帶 ScrollTrigger 的動畫再嵌進 parent timeline。

## 首頁 Hero Timeline

### 順序

1. Header：y=-8px、autoAlpha 進場，約 320–420ms。
2. Eyebrow 與主標題：同一 label 開始，主標題晚約 60ms，y=16–20px。
3. Lead：主標題完成約 55–65% 時開始，y=12px。
4. Command Search：Lead 開始後約 80ms，scale 0.985、y=10px。
5. Privacy hint／secondary action：短 stagger，每項 40–60ms。
6. 工作台圖形：只在寬螢幕最後加入，autoAlpha 與 12–16px 位移。

### 限制

- 整組 800–900ms 內完成。
- 搜尋輸入在出現第一幀即可 focus／click，不等 timeline complete。
- Hero target 同時活動上限約 10–12 個；不拆字元動畫。
- 返回頁面或 bfcache restore 不重新播放完整 Hero；最多播放 120ms 淡入。
- 手機取消工作台圖形 tween，標題與搜尋仍在 500–650ms 內完成。

## Command Search

- 開啟：panel 由 scale 0.98、y=-6px、autoAlpha 進入，220–260ms。
- 遮罩：只做 140–180ms alpha，不動畫大範圍 backdrop blur。
- 關閉：使用同一 timeline reverse 或獨立短離場；焦點在離場開始時就停止進入 panel，結束後回 trigger。
- 快速反覆開關時使用 overwrite `auto` 或可逆 timeline，禁止堆疊 tween。
- 搜尋結果只在 dialog 第一次開啟時做 30–45ms stagger；每次 keypress 更新不重播整組 reveal。
- Keyboard active row 只改 background／border／indicator，不做位移。
- Loading、empty、error 三種狀態採 120–180ms crossfade；panel 高度不以 GSAP 動畫追逐每次結果數量。

## Tool Card reveal

### ScrollTrigger 策略

- ScrollTrigger 只作離散式一次性 reveal，不使用 scrub。
- Trigger 建議使用接近 `clamp(top 85%)` 的邏輯，避免頁首／頁尾超出有效捲動範圍。
- 採 batch；desktop 每批最多 3–4 張，mobile 1–2 張，interval 約 60–100ms。
- Target 由 y=16–24px、autoAlpha 0 到正常狀態，duration 420–520ms，stagger 40–70ms。
- 使用一次後清除 trigger；向上捲動不反覆重播。
- Batch callback 對舊 tween 使用 overwrite，避免快速捲動造成狀態競爭。

### 建立與 refresh

- Trigger 依頁面由上到下建立；非同步建立導致順序不同時，明確設定 refresh priority。
- 字體完成、圖片取得尺寸、API cards 插入並完成 layout 後，再執行一次集中 refresh。
- Resize 使用 ScrollTrigger 自身的 debounced refresh；不要每個 resize event 手動刷新。
- 開發時可使用 markers 校準，production 必須完全移除。
- 不在同一 trigger 同時使用 scrub 與 toggle actions。

## Tool Card hover

- CSS 處理 border／background；GSAP 只在需要協調箭頭與 card 位移時介入。
- Fine pointer：card y=-2 至 -3px，arrow x=2px，140–180ms。
- Touch／coarse pointer：完全不建立 hover tween。
- 使用 overwrite `auto`，快速進出時不累積 tween。
- 若 Featured card 使用 pointer response，必須透過可重用 quickTo 更新 x／y 或 rotation，rotation 上限 1–1.5 度，離開時歸零。
- Pointer 座標先透過 clamp／mapRange 限制，不直接把 viewport 座標當 transform。
- 不對一般工具 grid 使用 3D tilt；它會降低掃描效率並增加 compositor layers。

## Category filter 與 grid reflow

- API 結果更新後若大部分 card DOM identity 保持不變，可使用 Flip 表達位置變化。
- Flip 只動畫位置與必要 scale，duration 240–360ms、`power2.inOut`。
- 新增項目做短 autoAlpha 進場；移除項目先退出 accessibility tree，再完成極短淡出或直接移除。
- 超過約 24 個可見項目、進入分頁、或 DOM 全量替換時不使用 Flip，直接更新 grid。
- Reduced motion 下不建立 Flip，立即套用最終 layout。
- Filter button 的 pressed／selected 狀態立即更新，不等 grid animation。

## Trust diagram

- 節點依 Browser → Worker coordination → KV／Discord／signaling 的真實資料流出現。
- 線條只有在能解釋關係時才使用 DrawSVG；plugin 採 lazy load。
- 先出現節點，再繪製連線，最後顯示短 label；總長不超過 650ms。
- SVG 多個元素若共用旋轉中心，只選 `svgOrigin` 或 `transformOrigin` 其中之一。
- Reduced motion 與 plugin 載入失敗時直接顯示完整靜態圖。
- 不讓圖形無限循環，不用流動粒子假裝資料正在傳送。

## 工具處理狀態

- 檔案加入：row y=8px、autoAlpha 進場，180–240ms。
- 處理中：只在任務真的非即時時顯示狀態；能測量才顯示 percentage。
- 處理完成：result panel y=8–12px、autoAlpha，240–320ms；下載按鈕不彈跳。
- 複製成功：icon scale 0.92 → 1，100–140ms，並同步顯示文字 toast／live message。
- 錯誤：相關欄位最多一次 2–3px 短橫移；錯誤文字、focus 與修復方式才是主要回饋。
- 新任務開始時 kill 或 overwrite 前一個 result animation，不能讓舊 callback 改寫新狀態。

## Theme、Language 與導覽

- Theme 顏色使用 CSS 150–200ms transition；GSAP 不做全頁 wipe、scale 或圓形遮罩。
- Language 採對應 locale page navigation，不做逐字、scramble 或 SplitText 動畫。
- 一般 anchor 使用原生 browser navigation／scroll，不套 ScrollToPlugin。
- 若未來導入 Astro View Transitions，GSAP 只負責頁內元件，不與 document-level transition 同時控制同一元素。

## Footer ambient motion

Footer 是全站唯一允許低幅度 ambient repeat 的區域，因為它需要延續 0png 主站的 signature footer。詳細視覺結構見 [Navbar 與 Footer 規格](footer-and-navigation.md)。

- Perspective grid 只以 transform 緩慢移動一個格距，18–24 秒線性循環；不動畫 background-position。
- Central beam 只做低幅度 autoAlpha／opacity 呼吸，6–8 秒 yoyo。
- Orb、vignette 與大型 display typography 保持靜態。
- Ambient timeline 預設 paused，由 Footer viewport enter 啟動、leave 暫停；不能從頁面載入起在背景持續運行。
- Footer 內容本身只做一次性 300–450ms reveal，不隨 grid 循環。
- Compact inner-page Footer 可完全不建立 repeat timeline。
- Reduced motion 時不建立 ambient timeline，直接顯示靜態最終狀態。
- Footer ScrollTrigger 只控制 play／pause，不使用 scrub、pin 或 snap。

## gsap.utils 使用規範

- 使用 scoped selector／toArray 取得 component 內 targets，不使用可能命中其他元件的全域 selector。
- Pointer response 使用 reusable clamp、normalize、mapRange function，避免每個 event 重建計算器。
- Snap 只用於真正有離散格點的控制，不用在自然捲動。
- Random 不用於版型、stagger 順序或核心 UI；每次載入應保持可預期。
- 不以 utils 處理帶單位字串的 range math；先明確處理單位。

## Reduced motion

集中使用 GSAP matchMedia 管理 desktop、mobile、fine pointer 與 `prefers-reduced-motion` 條件：

- Reduced motion 時不建立位移、scale、rotation、Flip、DrawSVG 或 ScrollTrigger reveal。
- Hero 與 dialog 最多保留 80–100ms 必要 crossfade，也可直接顯示。
- 所有內容維持最終狀態，不留下 visibility hidden 或 transform。
- 自動循環動畫完全停用。
- 不在 matchMedia handler 內再嵌套 context；matchMedia 本身管理 context，清理由其 revert 負責。
- 只有使用者在執行期間改變動態偏好時才觸發 matchMedia refresh，不濫用全域刷新。

## 響應式

- Desktop 與 mobile 使用獨立 distance、batchMax 與 timeline overlap，不把桌面數值等比例縮小。
- 手機 Hero 不動畫裝飾圖；卡片一次最多 reveal 1–2 張。
- Layout breakpoint 改變時先 revert 舊條件動畫，再由 matchMedia 建立新版本。
- 文字換行、字體載入和 locale 切換後重新量測需要依賴行高的動畫；首版不使用 SplitText，因此減少此風險。

## 效能與 layer 預算

- 只動畫 transform 與 opacity／autoAlpha；不以 width、height、top、left、margin、padding 做移動。
- 先完成所有 layout reads，再開始 GSAP writes，避免 read/write 交錯造成 layout thrashing。
- `will-change` 只給即將動畫的少量元素，完成後移除；不全站設定，也不任意強制 force3D。
- 首屏同時活動 target 上限約 12；一般 scroll batch 同時不超過 4 張 card。
- 不為長列表建立數百個重播 ScrollTrigger；使用一次性 batch 或乾脆不動畫後續分頁。
- 高頻 pointer event 使用 quickTo／quick setter，不在每個 event 建立 tween。
- Timeline 可重用就重用；不在 animation frame 或輸入事件中重建 timeline。
- 暫停或清理 offscreen、detached、已換頁的 animation。
- Production bundle 不包含 GSDevTools、markers 或未使用 plugin。除了 viewport 內的 Footer ambient timeline，不存在持續運行的裝飾 tween。

## Debug 與驗收

### 開發檢查

- 使用 GSDevTools 校準 Hero labels 與 overlap，但只限本機開發。
- ScrollTrigger markers 檢查 start／end、建立順序與 API 插入後 refresh。
- DevTools Performance 檢查 animation 期間是否出現連續 layout／paint 峰值。
- 在 slow CPU、低階 Android、iOS Safari 實機測試，而不是只看高階桌面。

### 驗收條件

- JavaScript 或 GSAP 載入失敗時，內容仍完整可見且可操作。
- Reduce motion 下沒有位移、縮放、旋轉、路徑繪製或捲動 reveal。
- 快速開關搜尋面板不會殘留透明遮罩、錯誤 focus 或重疊 tween。
- API 結果多次更新後沒有重複 ScrollTrigger、過期 callback 或 inline style 汙染。
- Locale／breakpoint 改變後，動畫 scope 正確清理並重建。
- 快速捲動工具 grid 沒有閃爍、掉幀或卡片長時間保持 hidden。
- Production 沒有 markers、GSDevTools、未使用 plugin，且 Footer ambient motion 在離開 viewport 或 reduced motion 下確實停止。
