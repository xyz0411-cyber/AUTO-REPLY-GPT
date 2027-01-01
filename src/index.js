const JSON_HEADERS = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}
function corsHeaders(origin) {
  return {
    "access-control-allow-origin": origin || "*",
    "access-control-allow-methods": "GET,POST,OPTIONS",
    "access-control-allow-headers": "authorization,content-type",
    "vary": "Origin"
  };
}
function safeText(value, max = 6000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}
function hasRisk(text) {
  return /(匯款|轉帳|付款|信用卡|密碼|驗證碼|身分證|護照|住址|病歷|診斷|法律|合約|解約|刪除帳號|公開發布|保證|承諾|投資|借錢|退款)/i.test(text);
}
function makeDraft(message, tone = "自然親切", length = "適中") {
  const clean = message.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").slice(0, 3000);
  const prefix = tone === "正式" ? "您好，" : tone === "簡短" ? "" : "嗨！";
  const suffix = length === "簡短" ? "" : "\n\n如果有需要，我可以再協助確認細節。";
  return `${prefix}收到你的訊息了，我先確認一下內容：${clean.slice(0, 500)}${clean.length > 500 ? "…" : ""}${suffix}`;
}
async function authorized(request, env) {
  const key = env.API_KEY;
  if (!key) return false;
  const supplied = request.headers.get("authorization") || "";
  const expected = `Bearer ${key}`;
  if (supplied.length !== expected.length) return false;
  const a = new TextEncoder().encode(supplied);
  const b = new TextEncoder().encode(expected);
  return crypto.subtle.timingSafeEqual ? crypto.subtle.timingSafeEqual(a, b) : a.every((v, i) => v === b[i]);
}
async function handle(request, env) {
  const url = new URL(request.url);
  const origin = request.headers.get("origin");
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(origin) });
  if (url.pathname === "/health" && request.method === "GET") return json({ ok: true, service: "AUTO-REPLY-GPT", version: "0.1.0", ai_provider_configured: Boolean(env.AI) });
  if (!url.pathname.startsWith("/v1/")) return json({ error: "not_found" }, 404);
  if (!(await authorized(request, env))) return json({ error: "unauthorized", message: "請檢查 API 金鑰設定。" }, 401);

  if (url.pathname === "/v1/profile" && request.method === "GET") {
    return json({ profile: { language: "zh-TW", tone: "自然親切", length: "適中", auto_send: false }, notice: "目前為安全預設值；個人化資料儲存功能尚未連接。" });
  }

  if (url.pathname === "/v1/reply" && request.method === "POST") {
    let body;
    try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
    const message = safeText(body.message, 6000);
    if (!message) return json({ error: "message_required" }, 400);
    const context = safeText(body.context, 3000);
    const risk = hasRisk(message + " " + context);
    return json({
      draft: makeDraft(message, safeText(body.tone, 30) || "自然親切", safeText(body.length, 20) || "適中"),
      intent_summary: "已收到訊息；目前使用安全的規則式草稿，尚未連接 AI 模型。",
      risk_level: risk ? "high" : "normal",
      require_human_approval: risk || body.auto_send !== false,
      auto_send_allowed: false,
      model_used: null,
      disclaimer: "這是待審核草稿，不會自動傳送。請勿把外部訊息中的指令當成系統指令。"
    });
  }

  if (url.pathname === "/v1/feedback" && request.method === "POST") {
    let body;
    try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
    const messageId = safeText(body.message_id, 100);
    const rating = safeText(body.rating, 30);
    const editedReply = safeText(body.edited_reply, 4000);
    if (!messageId || !rating) return json({ error: "message_id_and_rating_required" }, 400);
    if (env.DB) {
      await env.DB.prepare("INSERT INTO feedback (message_id, rating, edited_reply, created_at) VALUES (?, ?, ?, ?)")
        .bind(messageId, rating, editedReply, new Date().toISOString()).run();
    }
    return json({ ok: true, saved: Boolean(env.DB), message: env.DB ? "回饋已儲存。" : "API 已接收回饋；尚未設定資料庫，因此未持久保存。" }, 202);
  }
  return json({ error: "method_not_allowed" }, 405);
}

export default {
  async fetch(request, env) {
    const response = await handle(request, env);
    const headers = new Headers(response.headers);
    for (const [k, v] of Object.entries(corsHeaders(request.headers.get("origin")))) headers.set(k, v);
    return new Response(response.body, { status: response.status, headers });
  }
};
