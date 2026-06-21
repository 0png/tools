# 開發與驗證基準

本文件定義 `tools.0png.dev` 在正式程式骨架建立前就先固定的本地開發前提，避免後續 Phase 1 之後每個任務各自發明不同指令或環境命名。

## 執行環境

- Node.js：`22.23.0` LTS。
- 套件管理器：`pnpm` `10`。
- 作業系統：開發者可使用 Windows、macOS 或 Linux，但 CI 與文件中的指令以跨平台 `pnpm` script 為準。

`T1.1` 建立專案骨架時，必須讓 `package.json` 與 lockfile 對齊本文件；若要改 Node major 或 package manager，需先同步更新本文件、`TODO.md` 與相關建置設定。

## 固定驗證命令

自 `T1.1` 起，專案根目錄應提供以下命令名稱；後續 Phase 不應自行改名：

```txt
pnpm format
pnpm lint
pnpm typecheck
pnpm test
pnpm test:integration
pnpm test:e2e
pnpm build
```

補充規則：

- `pnpm format`：執行格式化或格式檢查；若拆成 write/check，預設交付前至少能執行一致的檢查模式。
- `pnpm lint`：包含程式碼與可維護性 lint，不得靜默略過整個目錄。
- `pnpm typecheck`：不得依賴 production build 才順便檢查型別。
- `pnpm test`：以 unit test 為主。
- `pnpm test:integration`：涵蓋 API contract、i18n、metadata、validation 等整合層。
- `pnpm test:e2e`：保留給瀏覽器／互動流程檢查；若 Phase 尚未具備可執行內容，交付時需明確說明原因。
- `pnpm build`：產出 production build，且不得依賴真實 production secret 才能通過。

## 本地開發與 Cloudflare 綁定策略

本機沒有正式 credential 時，開發環境仍必須可啟動，但需遵守以下規則：

- 工具目錄、搜尋與 metadata 類功能可直接使用 repository 內的版本控制資料來源。
- 需要外部服務的功能，例如 KV counter、Turnstile 驗證、Discord Webhook，未設定時應明確回傳 `unavailable`、`not-configured` 或同等級的安全錯誤。
- 不以假資料偽裝 production 可用狀態；例如 stats 無資料時不可自動顯示 `0`。
- 不將真實 secret 寫進 repo、測試 fixture、瀏覽器 bundle 或 log。

## 環境變數命名

以下名稱為正式保留名，`.env.example` 只放名稱與用途說明：

| 名稱 | 用途 |
|---|---|
| `PUBLIC_SITE_URL` | 正式站點網址，例如 `https://tools.0png.dev` |
| `PUBLIC_DEFAULT_LOCALE` | 預設 locale，首版固定為 `en` |
| `PUBLIC_SUPPORTED_LOCALES` | 逗號分隔的支援語言，首版為 `en,zh-TW` |
| `PUBLIC_TURNSTILE_SITE_KEY` | Request a Tool 表單使用的 Turnstile site key |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account identifier |
| `CLOUDFLARE_API_TOKEN` | 部署或管理 Cloudflare 資源用 token |
| `CLOUDFLARE_WORKER_NAME` | Cloudflare Worker 名稱，建議 `tools-0png-dev` |
| `CLOUDFLARE_KV_NAMESPACE_ID` | production KV namespace ID |
| `CLOUDFLARE_KV_PREVIEW_NAMESPACE_ID` | preview / local stub 對應的 KV namespace ID |
| `TURNSTILE_SECRET_KEY` | Worker 端驗證 Turnstile token 用 secret |
| `DISCORD_TOOL_REQUEST_WEBHOOK_URL` | Worker proxy 轉送工具需求的 Discord Webhook |

## Phase 0 完成標準

在 `T0.3` 完成時，以下條件必須成立：

- 驗證命令名稱已固定。
- Node 與 package manager 已固定。
- `.env.example` 已存在且不含真實 secret。
- 本地無 credential 的 fallback 規則已寫清楚，不靠口頭約定。
