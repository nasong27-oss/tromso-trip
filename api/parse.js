// POST /api/parse  { text?, images?: [{ data: base64, type }] }  — 편집 모드 전용
// 카드 승인 문자 · 앱 이용내역 캡쳐 → Claude API 로 거래 목록 추출. 캡쳐 원본은 저장소에 보관하고 위치만 돌려준다.
// 필요: Vercel 환경변수 ANTHROPIC_API_KEY (선택: ANTHROPIC_MODEL)
import { canEdit, send, readBody, putFile, storageReady } from "./_store.js";

const MODEL = () => process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5";
const MAX_IMAGES = 6;

const TOOL = {
  name: "record_transactions",
  description: "카드 승인/이용 내역에서 읽은 거래를 기록한다.",
  input_schema: {
    type: "object",
    properties: {
      transactions: {
        type: "array",
        items: {
          type: "object",
          properties: {
            date: { type: "string", description: "MM/DD (예: 12/25). 모르면 빈 문자열" },
            time: { type: "string", description: "HH:MM 24시간. 모르면 빈 문자열" },
            merchant: { type: "string", description: "가맹점 이름 (보이는 그대로)" },
            amount: { type: "number", description: "결제 통화 기준 금액. 승인취소·환불은 음수" },
            currency: { type: "string", description: "결제 통화 ISO 코드 (KRW, NOK, EUR, USD …)" },
            krw: { type: ["number", "null"], description: "원화 금액이 따로 표시돼 있으면 그 값(취소는 음수). 통화가 KRW면 amount와 같게. 없으면 null" },
            card: { type: "string", description: "카드 이름·끝자리·사용자 이름이 보이면 (예: 현대 1234 나*민). 없으면 빈 문자열" },
            note: { type: "string", description: "취소·해외승인·부분취소·읽기 애매함 등 메모. 없으면 빈 문자열" }
          },
          required: ["date", "merchant", "amount", "currency", "krw"]
        }
      },
      memo: { type: "string", description: "전체적으로 확인이 필요한 점 (잘린 화면, 흐린 숫자 등). 없으면 빈 문자열" }
    },
    required: ["transactions"]
  }
};

const SYSTEM = [
  "너는 노르웨이 트롬쇠 여행 지출 정산을 돕는다 (여행 2026-12-24 ~ 2027-01-01, 그 전에 미리 결제한 예약도 포함).",
  "입력은 한국 카드사 승인 문자/앱 알림 텍스트 또는 카드 앱 이용내역 캡쳐 화면이다.",
  "실제 거래(승인, 승인취소, 환불)만 뽑고 광고·누적금액·잔여한도·결제예정금액 합계 같은 줄은 빼라.",
  "같은 거래가 화면에 두 번 보이면 한 번만. 승인취소는 원거래와 별도 항목으로 음수 금액.",
  "숫자를 추측하지 말고, 흐리거나 잘리면 note 에 적어라. 카드 이용내역 상세 화면(현대카드 앱 등)은: krw = 맨 위 큰 원화 금액(해외이용원금 + 해외이용수수료가 포함된 실제 청구액, 예: 852,381원), amount/currency = 해외 이용금액(예: NOK 5,926.5). 현지 접수금액(USD 등 중간 환산), 적립, 적용환율은 무시. 가맹점 이름 뒤의 (NOK:5,926.50) 같은 괄호 금액은 merchant 에서 빼라. 거래 일자 26. 11. 15 → date 11/15. 여행 전 사전 결제(숙소·투어 예약 등)도 정상 지출이니 '여행 기간 밖' 같은 날짜 관련 메모는 note·memo 어디에도 쓰지 마라. note 에는 해외이용수수료가 있으면 '수수료 1,514원 포함'처럼 짧게. memo 는 한두 문장으로 짧게. 반드시 record_transactions 도구를 호출해서 답하라 (도구를 못 쓰면 같은 구조의 JSON 만 출력)."
].join(" ");

export default async function handler(req, res) {
  try {
    if (req.method !== "POST") return send(res, 405, { error: "method" });
    if (!canEdit(req)) return send(res, 403, { error: "edit-auth" });
    const key = process.env.ANTHROPIC_API_KEY;
    if (!key) return send(res, 503, { error: "no-key" });
    const body = await readBody(req);
    const text = String(body.text || "").slice(0, 20000).trim();
    const images = (Array.isArray(body.images) ? body.images : []).slice(0, MAX_IMAGES)
      .filter((im) => im && typeof im.data === "string" && /^image\/(jpeg|png|webp)$/.test(im.type || ""));
    if (!text && !images.length) return send(res, 400, { error: "empty" });

    const content = [];
    images.forEach((im, i) => {
      content.push({ type: "text", text: "캡쳐 " + (i + 1) });
      content.push({ type: "image", source: { type: "base64", media_type: im.type, data: im.data } });
    });
    if (text) content.push({ type: "text", text: "붙여넣은 승인내역:\n" + text });
    content.push({ type: "text", text: "위 내용의 거래를 모두 record_transactions 로 기록해 줘." });

    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({
        model: MODEL(), max_tokens: 4096, system: SYSTEM,
        tools: [TOOL], tool_choice: { type: "auto" },
        messages: [{ role: "user", content }]
      }),
      signal: AbortSignal.timeout(55000)
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return send(res, 502, { error: "ai", detail: String((j.error && j.error.message) || r.status).slice(0, 200) });
    // 일부 모델은 도구 강제(tool_choice: tool)를 지원하지 않아 auto 로 요청 → 도구 호출이 없으면 본문 JSON 을 읽는다
    const use = (j.content || []).find((c) => c.type === "tool_use");
    let out = (use && use.input) || null;
    if (!out) {
      const txt = (j.content || []).filter((c) => c.type === "text").map((c) => c.text).join("\n");
      const m = txt.match(/\{[\s\S]*\}/);
      try { out = m ? JSON.parse(m[0]) : null; } catch (e) { out = null; }
      if (out && !out.transactions && Array.isArray(out.items)) out.transactions = out.items;
    }
    out = out || {};

    // 캡쳐 원본 보관 (인식이 끝난 뒤에만)
    const imgs = [];
    if (images.length && storageReady()) {
      for (const im of images) {
        const ext = im.type === "image/png" ? "png" : im.type === "image/webp" ? "webp" : "jpg";
        imgs.push(await putFile("spend/img/" + Date.now() + "-" + imgs.length + "." + ext, Buffer.from(im.data, "base64"), im.type));
      }
    }
    const items = (out.transactions || []).map((t) => {
      const cur = String(t.currency || "").toUpperCase() || "KRW";
      const amt = Number(t.amount);
      const krw = t.krw == null || t.krw === "" ? (cur === "KRW" ? amt : null) : Number(t.krw);
      return {
        date: String(t.date || ""), time: String(t.time || ""), merchant: String(t.merchant || "").slice(0, 80),
        krw: isFinite(krw) && krw !== null ? Math.round(krw) : null,
        amt: cur === "KRW" || !isFinite(amt) ? null : Math.round(amt * 100) / 100,
        cur: cur === "KRW" ? "" : cur,
        card: String(t.card || "").slice(0, 40), note: String(t.note || "").slice(0, 120)
      };
    });
    return send(res, 200, { ok: true, items, memo: String(out.memo || ""), imgs });
  } catch (e) {
    console.error(e);
    return send(res, 500, { error: "server", detail: String(e && e.message || e).slice(0, 200) });
  }
}
