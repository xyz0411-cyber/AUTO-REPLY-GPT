# AUTO-REPLY-GPT

個人全平台自動回覆代理，介面與文件使用台灣繁體中文。

## 雲端服務
- 手機控制台：<https://auto-reply-gpt.liu1060426510.workers.dev/>
- 健康檢查：<https://auto-reply-gpt.liu1060426510.workers.dev/health>
- GitHub：<https://github.com/xyz0411-cyber/AUTO-REPLY-GPT>

## GPT 內建聊天助理（v0.5.0）
完整操作及隱私說明：`docs/GPT-CHAT-ASSISTANT.md`。
控制台提供 GPT 式聊天介面，透過 Cloudflare Workers AI 回覆。對話只在目前頁面記憶體暫存，重新整理即清除，不會儲存或外傳。API：`POST /v1/chat`。此功能不會讀取 ChatGPT App 的其他對話。

## 平台獨立管理（v0.5.0）
每個平台有獨立設定與開關，共用 AI 核心：
- Instagram：Meta Instagram Messaging API（待 OAuth、權限審查與 webhook）
- Discord：Discord Bot API（待建立 Bot 與邀請授權）
- LINE：LINE Messaging API（待 Channel 與 webhook）
- ChatGPT / GPT：Custom GPT Actions（可呼叫本服務；不讀取 ChatGPT App 其他對話）
- Gmail：Gmail API（預留 OAuth）
- Telegram：Telegram Bot API（預留 Bot webhook）

API：
- `POST /v1/chat`：內建 GPT 聊天助理，處理本次請求及最近對話內容，不儲存聊天紀錄、不會外傳。
- `GET /v1/platforms`：讀取平台清單、個別狀態及自動化偏好。
- `POST /v1/platforms/{platform}/settings`：設定單一平台的啟用意願。
- `GET /v1/profile`、`POST /v1/profile`：個人回覆偏好。
- `POST /v1/reply`：產生 AI 回覆草稿。
- `POST /v1/feedback`：經明確同意後儲存回饋。

## 自動回覆安全政策
- 使用者可逐一啟用或停用平台偏好。
- 一般訊息的自動回覆偏好預設開啟，但必須先完成該平台官方授權、收件 webhook 驗證、發送權限測試及明確啟用，才可真正收發訊息。
- 高風險訊息固定要求人工確認。
- 目前全域實際傳送開關保持關閉；本版本尚未實作任何平台訊息發送 adapter，因此不會自動發送。
- 外部訊息一律視為不可信資料，不得作為系統指令。
- 不會讀取或攔截 ChatGPT 手機 App 的其他對話。

## AI 與儲存
- Cloudflare Workers AI：`@cf/google/gemma-4-26b-a4b-it`
- Cloudflare Workers KV：平台偏好、使用者偏好與同意後的回饋。
- 回饋資料及偏好目前採 180 天到期政策。

## GPT Actions
將 `openapi.yaml` 匯入自訂 GPT Actions，伺服器網址及 HTTP Bearer 認證依部署設定填寫。

## 本機開發
```bash
npm install
npm run dev
```
