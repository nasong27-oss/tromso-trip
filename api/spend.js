// POST /api/spend  — 실 지출 탭 전용 저장 (편집 권한 쿠키 필요, 전체 편집 모드 없이 바로 저장)
// 저장 직전 최신 버전을 읽어 그 위에 이 변경만 얹으므로, 다른 사람이 고친 내용을 덮어쓰지 않는다.
//  { op: "add", entry }  ·  { op: "memo", eid, idx, memo }  ·  { op: "delItem", eid, idx }
import { storageReady, versions, readVersion, writeVersion, canEdit, editorName, send, readBody } from "./_store.js";

const S = (v, n) => String(v == null ? "" : v).slice(0, n);
const N = (v) => (v === null || v === "" || v === undefined || !isFinite(Number(v)) ? null : Number(v));

function cleanItem(it) {
  return {
    date: S(it.date, 10), time: S(it.time, 5), merchant: S(it.merchant, 80),
    krw: N(it.krw) === null ? null : Math.round(N(it.krw)), amt: N(it.amt), cur: S(it.cur, 3).toUpperCase(),
    card: S(it.card, 40), note: S(it.note, 120), memo: S(it.memo, 500)
  };
}

export default async function handler(req, res) {
  try {
    if (req.method !== "POST") return send(res, 405, { error: "method" });
    if (!canEdit(req)) return send(res, 403, { error: "edit-auth" });
    if (!storageReady()) return send(res, 503, { error: "storage" });
    const body = await readBody(req);

    const list = await versions();
    const known = list.slice();
    let doc;
    if (list.length) doc = (await readVersion(list[0])).doc;
    else {
      const seed = body.seed;
      if (!seed || !Array.isArray(seed.days)) return send(res, 400, { error: "seed" });
      const sid = await writeVersion(seed, { editor: "초기값", note: "처음 내용 (data.js)" }, known);
      known.push({ id: sid });
      doc = seed;
    }
    doc.spend = doc.spend || { rate: null, entries: [] };
    const entries = (doc.spend.entries = doc.spend.entries || []);
    const find = () => entries.find((e) => e.id === body.eid);
    let note;

    if (body.op === "add") {
      const e = body.entry || {};
      const items = (Array.isArray(e.items) ? e.items : []).slice(0, 100).map(cleanItem);
      if (!items.length) return send(res, 400, { error: "empty" });
      entries.push({
        id: "s" + Date.now(), at: new Date().toISOString(), by: editorName(req),
        raw: S(e.raw, 20000), imgs: (Array.isArray(e.imgs) ? e.imgs : []).slice(0, 6).map((k) => S(k, 400)),
        memo: S(e.memo, 300), items
      });
      note = "실 지출 추가 " + items.length + "건";
    } else if (body.op === "memo" || body.op === "delItem") {
      const en = find();
      const it = en && en.items && en.items[body.idx];
      if (!it) return send(res, 404, { error: "not-found" });
      if (body.op === "memo") {
        it.memo = S(body.memo, 500).trim();
        if ("krw" in body) it.krw = N(body.krw) === null ? null : Math.round(N(body.krw));
        note = "실 지출 수정 · " + (it.merchant || "");
      }
      else {
        en.items.splice(body.idx, 1);
        if (!en.items.length) entries.splice(entries.indexOf(en), 1);
        note = "실 지출 삭제 · " + (it.merchant || "");
      }
    } else return send(res, 400, { error: "op" });

    if (JSON.stringify(doc).length > 800000) return send(res, 413, { error: "too-big" });
    const id = await writeVersion(doc, { editor: editorName(req), note }, known);
    return send(res, 200, { ok: true, version: id, doc });
  } catch (e) {
    console.error(e);
    return send(res, 500, { error: "server", detail: String(e && e.message || e).slice(0, 200) });
  }
}
