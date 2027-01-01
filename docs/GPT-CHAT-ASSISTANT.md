# AUTO-REPLY-GPT 內建 GPT 聊天助理

## 使用方式

1. 開啟 <https://auto-reply-gpt.liu1060426510.workers.dev/>。
2. 在「安全連線」輸入 Cloudflare Worker API 金鑰，按「連線並檢查」。
3. 在「GPT 聊天助理」區塊輸入問題，按「傳送給 GPT」；手機也可按 Enter 送出，Shift+Enter 換行。
4. 可按「清除對話」清除目前頁面中的聊天內容。

## 功能

- 使用 Cloudflare Workers AI 的 `@cf/google/gemma-4-26b-a4b-it` 模型。
- 台灣繁體中文回答。
- 支援一般問答、整理訊息、撰寫回覆、改善語氣、摘要與風險提醒。
- 會帶入目前頁面最近 12 則對話作為上下文。
- 偵測到部分高風險關鍵字時，顯示人工確認提示。
- GPT 聊天助理與平台自動化設定分開；聊天不會觸發平台發送。

## 隱私與安全

- 聊天歷史只保存在目前頁面的 JavaScript 記憶體，重新整理或關閉頁面後清除。
- Worker 不將聊天訊息寫入 KV，也不保存聊天逐字稿。
- API Key 暫存在目前分頁的 sessionStorage；關閉分頁後清除。
- 對話不會被轉送到 Instagram、Discord、LINE、Gmail 或 Telegram。
- 這個功能不能讀取 ChatGPT App 其他聊天、通知或帳號資料。
- AI 回覆可能出錯；重要資訊請自行核實。涉及付款、個資、密碼、帳號安全、醫療、法律、刪除或公開發布時，必須人工確認。

## API

`POST /v1/chat`

請求：
```json
{
  "message": "幫我把這段話改得自然一點",
  "history": [
    {"role": "user", "content": "原始訊息"},
    {"role": "assistant", "content": "先前的回覆"}
  ]
}
```

回應包含 `reply`、`risk_level`、`require_human_approval`、`auto_send_allowed=false`、`model_used`。每次請求最多帶入 12 則歷史訊息。
