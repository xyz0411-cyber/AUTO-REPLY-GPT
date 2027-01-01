# AUTO-REPLY-GPT

個人自動回覆代理。所有介面與文件使用台灣繁體中文。

## 已部署服務
- Worker：`https://auto-reply-gpt.liu1060426510.workers.dev`
- `GET /health`：健康檢查（公開）
- `GET /v1/profile`：讀取偏好（需要 Bearer API Key）
- `POST /v1/reply`：使用 Cloudflare Workers AI 產生繁體中文回覆草稿（需要 Bearer API Key）
- `POST /v1/feedback`：尚未啟用，等獨立資料庫設定完成後再開放。

## 手機控制台
開啟 Worker 首頁，輸入 API Key，即可連線並產生回覆草稿。金鑰只暫存在該分頁的 sessionStorage。

## AI 模型
使用 Cloudflare Workers AI binding：`@cf/google/gemma-4-26b-a4b-it`。AI 推論會依 Cloudflare 帳戶的 Workers AI 用量規則計費；請在 Cloudflare 儀表板查看用量與方案。

## 本機開發與部署
```bash
npm install
npm run dev
```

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

## 尚待完成
獨立資料庫、個人長期偏好與回饋學習、平台官方 API OAuth 串接、收件匣與排程、權限管理與緊急停止開關。
