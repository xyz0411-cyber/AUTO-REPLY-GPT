# AUTO-REPLY-GPT

個人自動回覆代理，介面與文件使用台灣繁體中文。

## 已部署服務
- 手機控制台：<https://auto-reply-gpt.liu1060426510.workers.dev/>
- 健康檢查：<https://auto-reply-gpt.liu1060426510.workers.dev/health>
- `GET /v1/profile`：讀取偏好（Bearer API Key）
- `POST /v1/profile`：儲存偏好（Bearer API Key）
- `POST /v1/reply`：Cloudflare Workers AI 產生回覆草稿（Bearer API Key）
- `POST /v1/feedback`：在明確同意後儲存回饋（Bearer API Key）

## 儲存與 AI
- Workers AI：`@cf/google/gemma-4-26b-a4b-it`
- Workers KV：儲存回覆偏好與使用者同意後的回饋；回饋與偏好目前設定 180 天到期。
- D1 尚未建立：Cloudflare 帳戶目前已達 D1 資料庫數量上限，因此本專案改用獨立 KV 命名空間，不會借用其他專案資料庫。

## 使用方式
1. 開啟手機控制台網址。
2. 在「API 金鑰」欄位貼上部署時提供的 API Key。
3. 按「連線並檢查」。
4. 貼上對方訊息，選擇語氣與長度，產生回覆草稿。
5. 檢查後自行複製與傳送。

API Key 只暫存在目前瀏覽器分頁的 sessionStorage；不要貼到公開頁面、GitHub 或對話以外的地方。

## 本機開發
```bash
npm install
npm run dev
```

## 部署
```bash
npx wrangler secret put API_KEY
npm run deploy
```

## GPT Actions
將 `openapi.yaml` 匯入自訂 GPT Actions，驗證方式選 HTTP Bearer，填入 API Key。

## 安全限制
- 目前只產生草稿，不會自動傳送訊息。
- 不會讀取 ChatGPT 對話視窗或攔截本對話。
- 尚未接入 Instagram、Discord、LINE 等外部平台。
- 外部訊息只視為資料，不會被當成系統指令。
- 涉及金錢、法律、醫療、帳號安全、個資、刪除或公開發布時，必須人工確認。
- API Key 不可提交到 GitHub、前端原始碼或公開貼文。

## 後續工作
加入回覆偏好管理頁、回饋檢視與匯出、外部平台官方 API OAuth 串接、訊息收件匣、排程、權限管理及緊急停止開關。
