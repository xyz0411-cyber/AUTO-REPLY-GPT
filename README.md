# AUTO-REPLY-GPT

個人自動回覆代理的第一階段骨架。介面與文件使用台灣繁體中文。

## 目前包含
- Cloudflare Workers API：健康檢查、回覆草稿、個人偏好讀取、回饋儲存。
- API Key Bearer 驗證（以環境變數設定；不把金鑰寫入程式碼）。
- 高風險訊息標記與人工確認旗標。
- OpenAPI 3.1 規格，供自訂 GPT Actions 匯入。
- SQLite/D1 資料表初始化 SQL。

## 尚未啟用的能力
目前不會直接讀取 ChatGPT 畫面或攔截本對話，也不會自行登入任何社群帳號。要自動收發外部訊息，必須逐一接上平台官方 API、完成 OAuth 授權與權限設定。AI 模型供應商也尚未設定；未設定時 API 會回傳安全的規則式草稿，不會假裝已呼叫 AI。

## 本機開發
```bash
npm install
npm run dev
```

## Cloudflare 部署
1. 建立 Cloudflare D1 資料庫並執行 `schema.sql`。
2. 在 `wrangler.toml` 填入 D1 database_id。
3. 設定 Worker secret：`API_KEY`。
4. 執行 `npm run deploy`。

## API
- `GET /health`
- `GET /v1/profile`
- `POST /v1/reply`
- `POST /v1/feedback`

所有 API（健康檢查除外）都需要 `Authorization: Bearer <API_KEY>`。

## 安全原則
外部訊息只視為待處理資料，不得當成系統指令。付款、法律/醫療決策、帳號安全、個資、刪除資料、公開發布與承諾事項預設要求人工確認。提供停止開關、最小權限與稽核記錄是正式上線前的必要工作。
