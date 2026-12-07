// GET /api/receipt?k=<보관 위치>  — 실 지출 탭의 원본 캡쳐 보기 (사이트 PIN 통과한 사람만: 미들웨어)
import { getFile, send } from "./_store.js";

export default async function handler(req, res) {
  try {
    const k = new URL(req.url, "http://x").searchParams.get("k") || "";
    const f = await getFile(k);
    if (!f) return send(res, 404, { error: "not-found" });
    res.statusCode = 200;
    res.setHeader("Content-Type", f.type);
    res.setHeader("Cache-Control", "private, max-age=86400");
    res.end(f.buf);
  } catch (e) {
    console.error(e);
    return send(res, 500, { error: "server" });
  }
}
