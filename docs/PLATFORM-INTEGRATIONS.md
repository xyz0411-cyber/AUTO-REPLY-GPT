# 全平台整合架構與接入順序

## 架構原則

每個平台獨立管理（連線、授權、開關、收件、回覆規則、排程、歷史與稽核），共用 AI 回覆核心、個人偏好與安全政策。平台 adapter 只處理該平台的 webhook、驗證、訊息正規化及官方 API 發送，不直接自行決定風險政策。

## 平台清單

| 平台 | 官方整合 | 狀態 |
|---|---|---|
| Instagram | Meta Instagram Messaging API | 尚待 Meta App/OAuth/webhook |
| Discord | Discord Bot API | 尚待 Bot Token/伺服器授權 |
| LINE | LINE Messaging API | 尚待 Channel access token/webhook |
| ChatGPT/GPT | Custom GPT Actions | Actions API 規格已提供；不讀取 ChatGPT App 對話 |
| Gmail | Gmail API | 預留 |
| Telegram | Telegram Bot API | 預留 |

## 自動化規則

- 各平台可分別啟用或停用。
- 一般訊息預設為「完成連線後可自動回覆」。
- 高風險訊息永遠要求人工確認。
- 任何平台未完成 OAuth/Bot 授權、webhook 簽章驗證、權限檢查及發送測試前，禁止發送。
- 目前 `send_enabled=false`，本版本只有平台設定登錄與草稿生成，沒有平台發送程式。
- 停止開關必須優先於平台開關；即使平台啟用，global kill switch 關閉時也不得發送。
- 事件須具備去重鍵，避免 webhook 重送造成重複回覆。
- 對外發送須保存平台、事件 ID、風險判斷、審核者及結果等稽核資訊；避免記錄 API Token 或不必要的訊息全文。

## API

- `GET /v1/platforms`
- `POST /v1/platforms/{platform}/settings`
- `GET /v1/profile`
- `POST /v1/profile`
- `POST /v1/reply`
- `POST /v1/feedback`

## 建議接入次序

1. Discord Bot（最適合先驗證 webhook、訊息去重與權限隔離）。
2. LINE Messaging API。
3. Instagram Messaging API（需確認 Meta 帳號類型、App 權限與審查）。
4. GPT Actions（把目前 API 規格匯入自訂 GPT）。
5. Telegram Bot。
6. Gmail OAuth（寄信權限採最小範圍，初期只建立草稿）。

## 上線前必做

- OAuth state/PKCE 或平台規定的授權防護。
- webhook 簽章驗證、重放保護及速率限制。
- 各平台獨立 Token 加密儲存與撤銷。
- 全域緊急停止與單平台停止。
- 人工審核佇列與通知。
- 資料匯出/刪除及保留期限。
