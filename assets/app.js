(function () {
  "use strict";

  /* =========================================================
     상태
     ========================================================= */
  var DEFAULT = clone(window.TRIP);   // data.js 원본 (첫 저장 시 이력에 보관)

  /* ---------- 글 속 장소 · 사이트 이름에 링크 씌우기 ----------
     [이름](map:검색어) = 구글맵 · [이름](https://…) = 사이트. 각 글에서 처음 한 번만, 이미 링크된 곳은 건드리지 않음.
     이동 버튼이 있는 일정 줄(tab), 자체 지도가 있는 식당 카드(map)는 제외 */
  var LINKS = [
    ["vegvesen.no → Trafikkmeldinger 지도", "https://www.vegvesen.no/trafikk/"], ["vegvesen.no", "https://www.vegvesen.no/trafikk/"],
    ["varsom.no", "https://www.varsom.no/en/"], ["yr.no", "https://www.yr.no/en/forecast/daily-table/1-305409/Norway/Troms/Troms%C3%B8/Troms%C3%B8"],
    ["fjellheisen.no", "https://fjellheisen.no/engelsk"], ["EasyPark", "https://www.easypark.com/"], ["Tromsø Parkering", "https://www.tromsoparkering.no/"],
    ["PlugShare", "https://www.plugshare.com/"],
    ["① 남쪽 · Fv862 도로변", "map:69.670866,18.620501"], ["② 북쪽 · Ersfjordbotn 축구장 (Blåmann idrettspark)", "map:69.696659,18.630710"],
    ["Arctic Cathedral", "map:Ishavskatedralen Tromsø"], ["북극 대성당", "map:Ishavskatedralen Tromsø"],
    ["Fjellheisen 케이블카", "map:Fjellheisen Tromsø"], ["Fjellheisen", "map:Fjellheisen Tromsø"], ["Fjellstua", "map:Fjellstua Fjellheisen Tromsø"],
    ["Polar Museum", "map:Polarmuseet Tromsø"], ["Polaria", "map:Polaria Tromsø"], ["Mack Brewery", "map:Mack Brewery Tromsø"], ["Ølhallen", "map:Ølhallen Storgata 4 Tromsø"],
    ["Solstrandvegen 30", "map:Solstrandvegen 30 Tromsø"], ["Breivikeidet 페리 선착장", "map:Breivikeidet ferjekai"], ["Lyngen 알프스", "map:Lyngen Alps"],
    ["Prestvannet", "map:Prestvannet Tromsø"], ["Sydspissen", "map:Sydspissen Tromsø"], ["Tromsdalstinden", "map:Tromsdalstinden"],
    ["Bryggejentene", "map:Bryggejentene Ersfjordbotn"], ["Ersfjordbotn", "map:Ersfjordbotn"], ["Ersfjorden", "map:Ersfjorden"],
    ["Grøtfjord", "map:Grøtfjord Kvaløya"], ["Tromvik", "map:Tromvik"], ["Kattfjordeidet", "map:Kattfjordeidet"], ["Rekvik", "map:Rekvik"],
    ["Kaldfjord", "map:Kaldfjord Kvaløya"], ["Hillesøy", "map:Hillesøy"], ["Brensholmen", "map:Brensholmen"],
    ["Sommarøy 대교", "map:Sommarøy bru"], ["Sommarøy", "map:Sommarøy"], ["Greholtvegen", "map:Greholtvegen bus stop Tromsø"],
    ["Joker Storgatbakken", "map:Joker Storgatbakken Tromsø"], ["Joker Dramsveien", "map:Joker Dramsveien Tromsø"], ["Circle K Breivika", "map:Circle K Breivika Tromsø"],
    ["Strandtorget", "map:Strandtorget Tromsø"], ["Traasdahl 급속충전", "map:Traasdahl Tromsø"], ["Jekta 쇼핑몰", "map:Jekta Storsenter Tromsø"],
    ["Inkognitogata 3, Oslo", "map:Embassy of the Republic of Korea Oslo"], ["네르스트란다 쇼핑센터", "map:Nerstranda Tromsø"], ["Tromsø Bridge", "map:Tromsøbrua"],
    ["Emma's Dream Kitchen", "map:Emmas Drømmekjøkken Tromsø"], ["Smørtorget", "map"], ["Raketten", "map:Raketten Tromsø"], ["Risø", "map"],
    ["Fiskekompaniet", "map"], ["Bardus Bistro", "map"], ["Full Steam", "map"], ["Mathallen", "map"], ["Burgr", "map"], ["Yonas", "map"],
    ["Domkirke", "map:Tromsø Domkirke"]
  ];
  var LINK_KEYS = { text: 1, desc: 1, warn: 1, v: 1 };
  function linkifyStr(s) {
    if (typeof s !== "string" || /^https?:\/\//.test(s) || /\.(jpe?g|png|webp|gif|svg)$/i.test(s)) return s;
    LINKS.forEach(function (L) {
      var labels = [], m, re = /\[([^\]]*)\]\(/g;
      while ((m = re.exec(s))) labels.push(m[1]);
      if (labels.some(function (x) { return x.indexOf(L[0]) >= 0; })) return;   // 이미 링크됨
      var parts = s.split(/(\[[^\]]*\]\([^)]*\))/);
      for (var i = 0; i < parts.length; i += 2) {
        var k = parts[i].indexOf(L[0]);
        if (k < 0) continue;
        var before = parts[i].slice(0, k), after = parts[i].slice(k + L[0].length);
        if (/[A-Za-zÆØÅæøå]$/.test(before) || /^[A-Za-zÆØÅæøå]/.test(after)) continue;  // 단어 일부는 제외
        parts[i] = before + "[" + L[0] + "](" + L[1] + ")" + after;
        s = parts.join("");
        return;
      }
    });
    return s;
  }
  function linkifyDoc(o) {
    (function walk(v) {
      if (Array.isArray(v)) { v.forEach(function (x, i) { if (typeof x === "string") v[i] = linkifyStr(x); else walk(x); }); return; }
      if (!v || typeof v !== "object" || v.tab || v.map || v.href || v.cta) return;
      Object.keys(v).forEach(function (k) {
        if (typeof v[k] === "string") { if (LINK_KEYS[k]) v[k] = linkifyStr(v[k]); }
        else walk(v[k]);
      });
    })(o);
    return o;
  }
  linkifyDoc(DEFAULT);
  var DOC = clone(window.TRIP);       // 화면에 보이는 현재 내용
  var VERSION = null;                 // 서버에 저장된 최신 버전 id
  var WORK = null;                    // 편집 중인 사본
  var editing = false;
  var dirty = false;
  var app = document.getElementById("app");

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function D() { return editing ? WORK : DOC; }

  // 위 탭 줄. subs가 있으면 한 탭 안에서 작은 버튼으로 나눠 본다 (주소는 #stay1 · #eat 처럼 그대로)
  var TABS = [
    { id: "home", label: "일정" },
    { id: "stay", label: "숙소", subs: ["stay1", "stay2", "stay3"] },
    { id: "aurora", label: "오로라", subs: ["aurora", "selfaurora"] },
    { id: "car", label: "렌터카" },
    { id: "guide", label: "가이드", subs: ["picks", "eat", "info", "infolife"] },
    { id: "cost", label: "비용", subs: ["cost", "spend"] }
  ];
  var SUB_LABEL = { stay1: "12/25–28 숙소", stay2: "12/28–30 숙소", stay3: "12/30–1/1 숙소", aurora: "오로라 투어", selfaurora: "셀프 오로라 관측", picks: "가볼 곳", eat: "먹을 곳", info: "이동", infolife: "생활 · 연휴", cost: "예상 비용", spend: "실 지출 (정산용)" };
  var TAB_ALIAS = { infomove: "info" }; // 예전 주소 · 링크 호환
  // 스와이프 · 인쇄 순서: 묶음 안 하위 화면까지 펼친 목록
  var FLAT = [];
  TABS.forEach(function (t) { (t.subs || [t.id]).forEach(function (s) { FLAT.push({ id: s, label: t.subs ? SUB_LABEL[s] : t.label, group: t.id }); }); });
  function groupOf(id) { for (var i = 0; i < FLAT.length; i++) if (FLAT[i].id === id) return FLAT[i].group; return id; }

  /* =========================================================
     기본 도우미
     ========================================================= */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  // **굵게** · [글자](#탭) 또는 [글자](#탭?찾을 제목) → 다른 탭(의 해당 제목)으로 이동하는 링크
  function md(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\[([^\]]+)\]\(map(?::([^)]+))?\)/g, function (m, label, q) { return mapLink(label, q); })
      .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, function (m, label, url) { return '<a class="maplink" href="' + url + '" target="_blank" rel="noopener">' + label + "</a>"; })
      .replace(/\[([^\]]+)\]\(#([a-z0-9]+)(?:\?([^)]+))?\)/g, function (m, label, tab, find) {
        label = label.replace(/^(추가 정보|추천) › /, "가이드 › ").replace(/^가이드 › 식당 · 카페 › /, "가이드 › 먹을 곳 › ").replace(/^식당 › /, "먹을 곳 › ");
        if (tab === "info" && find) {
          var ih = ((D().info && D().info.sections) || []).filter(function (x) { return x && String(x.h).indexOf(unesc(find)) >= 0; })[0];
          if (ih) tab = infoGroup(ih.h); else if (/연휴|마트|먹을거리|새해|극야/.test(unesc(find))) tab = "infolife";
        }
        return '<a class="tablink" href="#' + tab + '"' + (find ? ' data-find="' + find + '"' : "") + ">" + label + " ›</a>";
      });
  }
  // [식당 이름](map) → 이름을 누르면 구글맵. 식당 · 카페 목록에 있으면 그 지도 링크, 없으면 "이름 Tromsø" 검색
  function unesc(s) { return String(s).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'"); }
  function mapLink(label, q) {
    var name = unesc(label), href = "";
    if (!q) {
      var low = name.toLowerCase();
      ((D().eat && D().eat.groups) || []).forEach(function (g) {
        (g.items || []).forEach(function (it) {
          var n = String(it.name || "").toLowerCase();
          if (!href && it.map && (n === low || n.indexOf(low + " ") === 0 || n.indexOf(low + "(") === 0 || low.indexOf(n) === 0)) href = it.map;
        });
      });
    }
    if (!href) href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q ? unesc(q) : name + " Tromsø");
    return '<a class="maplink" href="' + esc(href) + '" target="_blank" rel="noopener">' + label + "</a>";
  }
  function krw(n) { return "₩" + Math.round(n || 0).toLocaleString("ko-KR"); }
  function nok(n) { return Number(n || 0).toLocaleString("ko-KR", { maximumFractionDigits: 2 }) + " NOK"; }
  function wm(file, w) { return "https://commons.wikimedia.org/wiki/Special:FilePath/" + file + "?width=" + (w || 640); }
  function wmPage(file) { return "https://commons.wikimedia.org/wiki/File:" + file; }
  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key) || "null");
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return null; }
  }
  function getPath(o, p) {
    return p.split(".").reduce(function (a, k) { return a == null ? a : a[k]; }, o);
  }
  function setPath(o, p, v) {
    var ks = p.split("."), last = ks.pop();
    var t = ks.reduce(function (a, k) { return a[k]; }, o);
    t[last] = v;
  }

  var WEEK = ["일", "월", "화", "수", "목", "금", "토"];
  var MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

  /* ---------- 날짜 ---------- */
  function daysUntil(iso) { return Math.ceil((new Date(iso) - new Date()) / 86400000); }
  function osloParts(iso) { // 노르웨이 현지(UTC+1)
    var d = new Date(new Date(iso).getTime() + 3600000);
    return { y: d.getUTCFullYear(), mo: d.getUTCMonth() + 1, d: d.getUTCDate(), w: d.getUTCDay(), h: d.getUTCHours(), mi: d.getUTCMinutes() };
  }
  function pad(n) { return String(n).padStart(2, "0"); }
  function fmtLocal(iso) {
    var p = osloParts(iso);
    if (isNaN(p.y)) return "날짜 확인";
    return p.mo + "/" + p.d + " (" + WEEK[p.w] + ") " + pad(p.h) + ":" + pad(p.mi);
  }
  function fmtDate(iso) { // 날짜만 (한국 날짜 기준)
    var d = new Date(new Date(iso).getTime() + 9 * 3600000);
    return (d.getUTCMonth() + 1) + "/" + d.getUTCDate() + " (" + WEEK[d.getUTCDay()] + ")";
  }
  function isoToInput(iso) {
    var p = osloParts(iso);
    return isNaN(p.y) ? "" : p.y + "-" + pad(p.mo) + "-" + pad(p.d) + " " + pad(p.h) + ":" + pad(p.mi);
  }
  function inputToIso(s) {
    var m = String(s).trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})[ T](\d{1,2}):(\d{2})$/);
    return m ? m[1] + "-" + pad(m[2]) + "-" + pad(m[3]) + "T" + pad(m[4]) + ":" + m[5] + ":00+01:00" : null;
  }
  function relLabel(iso) {
    var ms = new Date(iso) - new Date();
    if (isNaN(ms)) return { t: "", cls: "" };
    if (ms < 0) return { t: "지남", cls: "past" };
    var d = Math.floor(ms / 86400000);
    if (d === 0) return { t: "오늘", cls: "soon" };
    return { t: "D-" + d, cls: d <= 3 ? "soon" : "" };
  }

  /* =========================================================
     편집 가능한 조각 만들기
     - 보기 모드: 평소처럼 글자만
     - 편집 모드: data-p(경로)가 달린 편집 칸
     ========================================================= */
  function E(path, opts) {
    opts = opts || {};
    var v = getPath(D(), path);
    if (!editing) {
      if (v == null || v === "") return "";
      if (opts.view) return opts.view(v);
      return opts.plain ? esc(v) : md(v);
    }
    // 굵게가 가능한 칸(md): 실제 굵은 글씨로 보여주고 B 버튼으로 바꾼다. 나머지는 글자만
    var kind = opts.kind || (opts.plain ? "text" : "md");
    var raw = kind === "dt" ? isoToInput(v) : (v == null ? "" : String(v));
    var html = kind === "md" ? esc(raw).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>") : esc(raw);
    return '<span class="ed' + (opts.block ? " ed-block" : "") + '" contenteditable="' + (kind === "md" ? "true" : "plaintext-only") + '" spellcheck="false"' +
      ' data-p="' + esc(path) + '" data-kind="' + kind + '" data-ph="' + esc(opts.ph || "입력") + '">' + html + "</span>";
  }
  // 보기 모드에서만 링크, 편집 모드에선 그냥 상자 (글자를 눌러도 이동하지 않게)
  function A(href, inner, cls, ext) {
    if (editing) return '<div class="' + (cls || "") + ' is-editing">' + inner + "</div>";
    return '<a class="' + (cls || "") + '" href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + inner + "</a>";
  }
  function del(path) {
    return editing ? '<button type="button" class="ed-del" data-del="' + esc(path) + '" aria-label="삭제" title="삭제">×</button>' : "";
  }
  function add(path, tpl, label) {
    return editing ? '<button type="button" class="ed-add" data-add="' + esc(path) + '" data-tpl="' + tpl + '">+ ' + esc(label || "추가") + "</button>" : "";
  }
  var TPL = {
    str: function () { return "새 항목"; },
    dayItem: function () { return { time: "", text: "새 일정" }; },
    check: function () { return { id: "c" + Date.now(), text: "새 할 일" }; },
    fact: function () { return { k: "항목", v: "내용", s: "" }; },
    deadline: function () { return { at: "2026-12-25T12:00:00+01:00", title: "새 일정", tab: "home" }; },
    section: function () { return { h: "새 섹션", list: ["내용"] }; },
    link: function () { return { label: "링크 이름", href: "https://" }; },
    cost: function () { return { name: "새 항목", sub: "", krw: 0, nok: null, status: "", tab: "cost" }; },
    pick: function () { return { name: "새 장소", desc: "설명", time: "" }; },
    eat: function () { return { name: "새 식당", price: "", desc: "설명", hours: "운영시간", addr: "주소", map: "" }; },
    extra: function () { return { k: "항목", v: "내용" }; },
    bd: function () { return { k: "항목", v: 0 }; },
    stay: function () { return { tab: "home", dates: "날짜", nights: 1, name: "숙소 이름", area: "위치", label: "STAY" }; },
    ref: function () { return { k: "링크", v: "이름", href: "https://" }; }
  };

  /* ---------- 지도 ---------- */
  function mapSrc(m) {
    // 저장해 둔 경로: 출발 → 경유지들 → 도착 (좌표 그대로)
    if (m.stops && m.stops.length > 1) {
      var pts = m.stops.map(function (s) { return s.at; });
      return "https://www.google.com/maps?saddr=" + encodeURIComponent(pts[0]) +
        "&daddr=" + encodeURIComponent(pts.slice(1).join(" to:")) + "&dirflg=d&hl=ko&output=embed";
    }
    if (m.from) return "https://www.google.com/maps?saddr=" + encodeURIComponent(m.from) + "&daddr=" + encodeURIComponent(m.to) + "&hl=ko&output=embed";
    return "https://www.google.com/maps?q=" + encodeURIComponent(m.q) + "&hl=ko&z=13&output=embed";
  }
  function mapOpenHref(m) {
    if (m.open) return m.open;
    if (m.from) return "https://www.google.com/maps/dir/?api=1&origin=" + encodeURIComponent(m.from) + "&destination=" + encodeURIComponent(m.to);
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(m.q);
  }
  function mapBlock(m, open) {
    if (!m.q && !m.from && !m.stops) return "";
    var route = m.stops ? '<p class="map-route">' + m.stops.map(function (s) { return esc(s.name); }).join(' <i>→</i> ') + "</p>" : "";
    return '<details class="map"' + (open ? " open" : "") + ">" +
      '<summary><span class="map-ic" aria-hidden="true"></span>' + esc(m.label || "지도") + '<span class="map-toggle">지도</span></summary>' + route +
      '<div class="map-frame"><iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="' + esc(m.label || "지도") + '" data-src="' + esc(mapSrc(m)) + '"></iframe></div>' +
      '<a class="map-open" href="' + esc(mapOpenHref(m)) + '" target="_blank" rel="noopener">' + esc(m.openLabel || "구글맵에서 열기") + " ↗</a></details>" +
      // 인쇄·PDF 에서는 지도 대신 글자로: 이름 · 경로(또는 장소) · 구글맵 링크
      '<p class="map-print">📍 <b>' + esc(m.label || "지도") + "</b> — " +
      esc(m.stops ? m.stops.map(function (s) { return s.name; }).join(" → ") : (m.from ? m.from + " → " + m.to : m.q)) +
      ' · <a href="' + esc(mapOpenHref(m)) + '">구글맵에서 열기</a></p>';
  }
  function wireMaps(root) {
    root.querySelectorAll("details.map").forEach(function (d) {
      function load() { var f = d.querySelector("iframe"); if (f && !f.src) f.src = f.getAttribute("data-src"); }
      if (d.open) load();
      d.addEventListener("toggle", function () { if (d.open) load(); });
    });
  }

  /* =========================================================
     공통 블록
     ========================================================= */
  var BACK = "<!--back-->"; // 탭 바가 있어 '← 일정' 링크는 없앰 (자리 표시만 남김)
  function head(p) {
    if (p === "aurora" && !editing) { // 오로라 투어: 머리말 · 부제를 한 줄로 압축
      var d = D().aurora || {}, ey = String(d.eyebrow || "").replace(/^AURORA\s*·\s*/i, "");
      return BACK + '<header class="sec-head compact"><h2 class="sec-title">' + esc(d.title || "") + "</h2>" +
        '<p class="sec-sub">' + esc([ey, d.original].filter(Boolean).join(" · ")) + "</p>" + refs(p + ".refs") + "</header>";
    }
    return BACK + '<header class="sec-head"><p class="eyebrow">' + E(p + ".eyebrow", { plain: true }) + "</p>" +
      '<h2 class="sec-title">' + E(p + ".title", { plain: true }) + "</h2>" +
      '<p class="sec-sub">' + E(p + ".original", { plain: true, ph: "부제" }) + "</p>" + refs(p + ".refs") + "</header>";
  }
  function staticHead(eyebrow, title, sub) {
    return BACK + '<header class="sec-head"><p class="eyebrow">' + esc(eyebrow) + '</p><h2 class="sec-title">' + esc(title) + "</h2>" +
      (sub ? '<p class="sec-sub">' + esc(sub) + "</p>" : "") + "</header>";
  }
  // 제목 아래 한 줄 링크: "여행사  Wandering Owl AS ↗"
  function refs(p) {
    var arr = getPath(D(), p) || [];
    if (!arr.length && !editing) return "";
    return '<div class="refs">' + arr.map(function (r, i) {
      var rp = p + "." + i;
      if (editing) {
        return '<div class="ref"><span class="ref-k">' + E(rp + ".k", { plain: true }) + "</span><span>" + E(rp + ".v", { plain: true }) +
          ' <span class="ref-h">' + E(rp + ".href", { plain: true, ph: "https://" }) + "</span></span>" + del(rp) + "</div>";
      }
      return '<div class="ref"><span class="ref-k">' + esc(r.k) + '</span><a href="' + esc(r.href) + '" target="_blank" rel="noopener">' + esc(r.v) + " ↗</a></div>";
    }).join("") + add(p, "ref", "링크 추가") + "</div>";
  }
  function contactHref(s) {
    if (/@/.test(s)) return "mailto:" + s.trim().split(/\s/)[0];
    var num = s.replace(/\(.*?\)/g, "").replace(/[^\d+]/g, "");
    return num.length >= 7 ? "tel:" + num : null;
  }
  function contacts(p) {
    var arr = getPath(D(), p) || [];
    if (!arr.length && !editing) return "";
    if (editing) return '<section class="block"><h3 class="block-h">연락처</h3>' + strList(p) + "</section>";
    return '<section class="block"><h3 class="block-h">연락처</h3><ul class="contacts">' + arr.map(function (c) {
      var h = contactHref(c);
      return "<li>" + (h ? '<a href="' + esc(h) + '">' + esc(c) + "</a>" : esc(c)) + "</li>";
    }).join("") + "</ul></section>";
  }
  function facts(p) {
    var list = getPath(D(), p) || [];
    return '<div class="facts">' + list.map(function (f, i) {
      var fp = p + "." + i;
      return '<div class="fact' + (f.muted ? " is-muted" : "") + '">' + del(fp) +
        '<span class="fact-k">' + E(fp + ".k", { plain: true }) + "</span>" +
        '<span class="fact-v">' + E(fp + ".v", { plain: true }) +
        (f.copy && !editing ? ' <button class="copy" data-copy="' + esc(f.v) + '" aria-label="복사">복사</button>' : "") + "</span>" +
        ((f.s || editing) ? '<span class="fact-s">' + E(fp + ".s", { plain: true, ph: "보조 설명 (선택)" }) + "</span>" : "") +
        "</div>";
    }).join("") + "</div>" + (editing ? '<div class="ed-row">' + add(p, "fact", "정보 칸 추가") + "</div>" : "");
  }
  function callout(p, tone) {
    var w = getPath(D(), p);
    if (!w) return "";
    return '<aside class="callout ' + (w.tone || tone || "warn") + '"><p class="callout-h">' + E(p + ".title", { plain: true }) + "</p><ul>" +
      // "💬" 로 시작하는 줄은 바로 위 줄에 딸린 내용(원문·번역 등)으로 한 단계 들여서 작게
      w.items.map(function (t, i) { return "<li" + (/^\s*💬/.test(t || "") ? ' class="sub"' : "") + ">" + E(p + ".items." + i) + del(p + ".items." + i) + "</li>"; }).join("") + "</ul>" +
      add(p + ".items", "str", "줄 추가") +
      (w.cta && !editing ? '<a class="btn" href="' + esc(w.cta.href) + '" target="_blank" rel="noopener">' + esc(w.cta.label) + " ↗</a>" : "") +
      "</aside>";
  }
  function strList(p, cls) {
    var arr = getPath(D(), p) || [];
    return '<ul class="' + (cls || "list") + '">' + arr.map(function (_, i) {
      return "<li" + (/^\s*💬/.test(arr[i] || "") ? ' class="sub"' : "") + ">" + E(p + "." + i) + del(p + "." + i) + "</li>";
    }).join("") + "</ul>" + add(p, "str", "줄 추가");
  }
  /* ---------- 오로라 헌팅 지도 (피클 제작 미니앱을 이 사이트에 맞춰 옮김) ----------
     지형은 손으로 그린 대략 그림 · 핀/칩을 누르면 아래 설명 · 구글맵 · 버튼이 바뀜 */
  var HM_SVG = "<defs><radialGradient id=\"hmOcean\" cx=\"30%\" cy=\"25%\" r=\"80%\"><stop offset=\"0%\" stop-color=\"#0b1b33\"/><stop offset=\"100%\" stop-color=\"#060f1e\"/></radialGradient><linearGradient id=\"hmLand\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#17243b\"/><stop offset=\"100%\" stop-color=\"#1e2f4a\"/></linearGradient><linearGradient id=\"hmIsl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#1a2a44\"/><stop offset=\"100%\" stop-color=\"#152238\"/></linearGradient></defs><rect width=\"400\" height=\"380\" fill=\"url(#hmOcean)\"/><g stroke=\"rgba(148,163,184,.08)\" stroke-width=\".8\"><line x1=\"0\" y1=\"34\" x2=\"400\" y2=\"34\"/><line x1=\"0\" y1=\"170\" x2=\"400\" y2=\"170\"/><line x1=\"0\" y1=\"306\" x2=\"400\" y2=\"306\"/><line x1=\"36\" y1=\"0\" x2=\"36\" y2=\"380\"/><line x1=\"145\" y1=\"0\" x2=\"145\" y2=\"380\"/><line x1=\"255\" y1=\"0\" x2=\"255\" y2=\"380\"/><line x1=\"364\" y1=\"0\" x2=\"364\" y2=\"380\"/></g><g class=\"hm-grat\"><text x=\"6\" y=\"31\">70\u00b0N</text><text x=\"6\" y=\"167\">69.5\u00b0N</text><text x=\"6\" y=\"303\">69\u00b0N</text><text x=\"148\" y=\"12\">19\u00b0E</text><text x=\"258\" y=\"12\">20\u00b0E</text><text x=\"367\" y=\"12\">21\u00b0E</text></g><path d=\"M0 160L28 166L45 182L32 215L18 242L0 250Z\" fill=\"url(#hmIsl)\" stroke=\"rgba(148,163,184,.28)\"/><path d=\"M142 35L172 22L210 34L222 48L216 74L194 94L166 96L146 78L136 52Z\" fill=\"url(#hmIsl)\" stroke=\"rgba(148,163,184,.28)\"/><path d=\"M225 46L246 28L254 44L236 86L220 90Z\" fill=\"url(#hmIsl)\" stroke=\"rgba(148,163,184,.25)\" stroke-width=\".9\"/><path d=\"M38 134L56 112L80 96L96 92L106 80L125 72L136 90L133 116L118 112L114 96L106 115L92 119L108 124L124 132L116 154L88 164L62 158L41 143Z\" fill=\"url(#hmIsl)\" stroke=\"rgba(148,163,184,.34)\" stroke-width=\"1.1\"/><path d=\"M137 116Q144 114 146 127Q144 141 137 140Q133 130 137 116Z\" fill=\"#223656\" stroke=\"rgba(251,191,36,.45)\"/><path d=\"M400 45L355 58L325 88L315 125L348 168L336 176L314 145L298 165L286 198L274 204L279 180L278 148L266 135L276 92L278 54L264 56L248 92L234 127L222 156L214 162L210 130L194 115L172 122L154 134L165 153L178 185L192 218L210 245L204 252L178 242L166 238L164 205L152 178L138 166L122 178L137 216L124 222L101 196L80 185L64 210L52 245L38 290L0 315L0 380L400 380Z\" fill=\"url(#hmLand)\" stroke=\"rgba(148,163,184,.32)\" stroke-width=\"1.1\"/><g fill=\"none\" stroke=\"rgba(226,232,240,.28)\" stroke-width=\"1.2\"><path d=\"M262 74L267 65L272 74M256 96L262 85L268 96M248 118L255 107L262 118M258 138L264 128L270 138\"/><path d=\"M264 62Q252 104 260 144\" stroke-dasharray=\"2 3\" stroke=\"rgba(148,163,184,.35)\"/></g><g stroke=\"rgba(251,113,133,.55)\" stroke-width=\"1.4\" stroke-dasharray=\"5 4\" fill=\"none\"><path d=\"M314.4 289.4L330 276L352 296L378 265L400 242\"/><path d=\"M314.4 289.4L288 312L262 342L235 380\"/><path d=\"M314.4 289.4L332 325L348 380\"/></g><circle cx=\"314.4\" cy=\"289.4\" r=\"2.5\" fill=\"#fb7185\"/><g fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".85\"><path d=\"M141.3 128.9L132.8 116.3L118 118L104 116.8\" stroke=\"#38bdf8\" stroke-width=\"2\"/><path d=\"M141.3 128.9L150 134L165.4 152.9L186.2 203.3L207.6 247L241.9 236.1L250.1 232L283.7 199.3\" stroke=\"#34d399\" stroke-width=\"2.1\"/><path d=\"M283.7 199.3L298 242L320 272L342.2 293.6\" stroke=\"#fb7185\" stroke-width=\"2\"/><path d=\"M207.6 247L214 265L221.8 278.4\" stroke=\"#34d399\" stroke-width=\"1.8\" stroke-dasharray=\"4 2.5\"/><path d=\"M207.6 247L188 275L177.6 297.6L190 314L200.4 321.3\" stroke=\"#34d399\" stroke-width=\"1.8\" stroke-dasharray=\"4 2.5\"/></g><text class=\"hm-water\" x=\"18\" y=\"70\">Norwegian Sea</text><text class=\"hm-water\" x=\"148\" y=\"218\" transform=\"rotate(62 148 218)\">Balsfjorden</text><text class=\"hm-water\" x=\"288\" y=\"138\" transform=\"rotate(-70 288 138)\">Lyngenfjord</text><text class=\"hm-water\" x=\"215\" y=\"114\" transform=\"rotate(-76 215 114)\">Ullsfjorden</text><text class=\"hm-land\" x=\"62\" y=\"142\">KVAL\u00d8YA</text><text class=\"hm-land\" x=\"150\" y=\"64\">RINGVASS\u00d8YA</text><text class=\"hm-land\" x=\"234\" y=\"102\" font-size=\"7.5\">LYNGEN ALPS</text><text class=\"hm-cty\" x=\"355\" y=\"254\">NORWAY</text><text class=\"hm-cty\" x=\"348\" y=\"340\">FINLAND</text><text class=\"hm-cty\" x=\"268\" y=\"366\">SWEDEN</text><g transform=\"translate(14,355)\" stroke=\"rgba(226,232,240,.6)\" stroke-width=\"1.5\"><line x1=\"0\" y1=\"8\" x2=\"54\" y2=\"8\"/><line x1=\"0\" y1=\"4\" x2=\"0\" y2=\"8\"/><line x1=\"27\" y1=\"5\" x2=\"27\" y2=\"8\" stroke-width=\"1.2\"/><line x1=\"54\" y1=\"4\" x2=\"54\" y2=\"8\"/><text class=\"hm-grat\" x=\"0\" y=\"2\" stroke=\"none\">0</text><text class=\"hm-grat\" x=\"44\" y=\"2\" stroke=\"none\">25km</text></g><g transform=\"translate(376,32)\"><polygon points=\"0,-10 4,3 0,0 -4,3\" fill=\"rgba(226,232,240,.65)\"/><text x=\"0\" y=\"13\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" fill=\"rgba(226,232,240,.65)\">N</text></g>";
  var huntSel = null;
  function huntSpotHtml(sp) {
    return '<div class="hm-head"><div><b>' + esc(sp.name) + '</b><small>' + esc(sp.addr) + '</small></div><span class="hm-badge">' + esc(sp.badge) + "</span></div>" +
      '<p class="hm-desc">' + md(sp.desc || "") + "</p>" +
      '<div class="hm-gmap"><iframe loading="lazy" title="' + esc(sp.name) + ' 구글맵" src="https://www.google.com/maps?q=' + encodeURIComponent(sp.at) + "&z=" + (sp.z || 11) + '&hl=ko&output=embed"></iframe></div>' +
      '<div class="hm-acts"><a href="' + esc(sp.place) + '" target="_blank" rel="noopener">📍 장소 보기</a>' +
      (sp.dir ? '<a class="pri" href="' + esc(sp.dir) + '" target="_blank" rel="noopener">🧭 집결지에서 길찾기</a>' : '<a class="pri" href="' + esc(sp.place) + '" target="_blank" rel="noopener">🧭 구글맵 열기</a>') + "</div>";
  }
  function huntMapBlock(m) {
    var spots = m.spots || [], sel = huntSel || m.sel || (spots[0] && spots[0].id);
    var cur = spots.filter(function (x) { return x.id === sel; })[0] || spots[0];
    if (!cur) return "";
    var pins = spots.map(function (sp) {
      var st = sp.id === "start";
      return '<g class="hm-pin' + (sp.id === cur.id ? " on" : "") + '" data-hspot="' + esc(sp.id) + '">' +
        '<circle class="hm-ring" cx="' + sp.x + '" cy="' + sp.y + '" r="13" stroke="' + esc(sp.color) + '"/>' +
        '<circle cx="' + sp.x + '" cy="' + sp.y + '" r="' + (st ? 8.5 : 7.5) + '" fill="' + esc(sp.color) + '" stroke="#060b16" stroke-width="2"/>' +
        '<text x="' + sp.x + '" y="' + (sp.y + 3) + '" text-anchor="middle" font-size="' + (st ? 7 : 8.5) + '" font-weight="800" fill="#060b16">' + esc(sp.tag) + "</text>" +
        '<text class="hm-lbl" x="' + sp.lx + '" y="' + sp.ly + '">' + esc(sp.short) + '</text><text class="hm-sub" x="' + sp.lx + '" y="' + (sp.ly + 11) + '">' + esc(sp.sub) + "</text></g>";
    }).join("");
    var chips = spots.map(function (sp) {
      return '<button type="button" class="hm-chip' + (sp.id === cur.id ? " on" : "") + '" data-hspot="' + esc(sp.id) + '"><span><i style="background:' + esc(sp.color) + '"></i>' + esc(sp.short) + "</span><small>" + esc(sp.sub) + "</small></button>";
    }).join("");
    return '<div class="hm">' +
      '<div class="hm-top"><b>🌌 ' + esc(m.title || "오로라 헌팅 지도") + '</b><span class="hm-leg"><i style="background:#fbbf24"></i>출발 <i style="background:#38bdf8"></i>해안 <i style="background:#34d399"></i>내륙 <i style="background:#fb7185"></i>핀란드</span></div>' +
      (m.warn ? '<p class="hm-warn">' + md(m.warn) + "</p>" : "") +
      '<svg class="hm-svg" viewBox="0 0 400 380" role="img" aria-label="트롬쇠 주변 오로라 헌팅 지점 지도">' + HM_SVG + pins + "</svg>" +
      '<div class="hm-chips">' + chips + "</div>" +
      '<div class="hm-detail">' + huntSpotHtml(cur) + "</div>" +
      '<p class="hm-note">지형 · 도로는 대략적인 그림 (피클 제작) — 정확한 위치는 구글맵으로 확인</p></div>' +
      '<p class="map-print">🗺 <b>오로라 헌팅 지점</b> — ' + spots.map(function (sp) { return esc(sp.short + " " + sp.badge); }).join(" · ") + "</p>";
  }
  app.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-hspot]");
    if (!t) return;
    var hm = t.closest(".hm"), id = t.getAttribute("data-hspot");
    var sec = ((D().aurora && D().aurora.sections) || []).filter(function (x) { return x && x.huntMap; })[0];
    var sp = sec && sec.huntMap.spots.filter(function (x) { return x.id === id; })[0];
    if (!hm || !sp) return;
    huntSel = id;
    hm.querySelectorAll("[data-hspot]").forEach(function (el) { el.classList.toggle("on", el.getAttribute("data-hspot") === id); });
    hm.querySelector(".hm-detail").innerHTML = huntSpotHtml(sp);
  });

  // 외부 미니앱(피클 등) 바로가기 카드 — 임베드는 상대 사이트가 막아서 새 탭으로 연다
  function embedBlock(m) {
    return '<a class="embed" href="' + esc(m.src) + '" target="_blank" rel="noopener"><span class="embed-ic" aria-hidden="true">P</span><span class="embed-t"><b>' + esc(m.title || "미니앱") + "</b>" +
      (m.sub ? "<small>" + esc(m.sub) + "</small>" : "") + '</span><span class="embed-go" aria-hidden="true">↗</span></a>' +
      '<p class="map-print">📱 <b>' + esc(m.title || "미니앱") + "</b> — " + esc(m.sub || "") + ' · <a href="' + esc(m.src) + '">' + esc(m.src) + "</a></p>";
  }
  function section(p) {
    var s = getPath(D(), p);
    var body = "";
    if (s.list) body += strList(p + ".list");
    if (s.figure && s.figure.src) body += '<figure class="sec-fig"><img src="' + esc(s.figure.src) + '" alt="' + esc(s.figure.alt || "") + '" loading="lazy">' + (s.figure.caption ? "<figcaption>" + esc(s.figure.caption) + "</figcaption>" : "") + "</figure>";
    if (s.chips) body += '<div class="chips">' + s.chips.map(function (_, i) {
      return "<span>" + E(p + ".chips." + i, { plain: true }) + del(p + ".chips." + i) + "</span>";
    }).join("") + add(p + ".chips", "str", "추가") + "</div>";
    if (s.recycle) body += '<div class="recycle">' + s.recycle.map(function (r, i) {
      var rp = p + ".recycle." + i;
      return '<div class="bin"><i style="background:' + esc(r.color) + '"></i><b>' + E(rp + ".label", { plain: true }) + "</b><span>" + E(rp + ".what", { plain: true }) + "</span></div>";
    }).join("") + "</div>" + ((s.note || editing) ? '<p class="note">' + E(p + ".note", { plain: true, ph: "메모 (선택)" }) + "</p>" : "");
    if (s.groups) body += s.groups.map(function (g, gi) {
      var gp = p + ".groups." + gi;
      return '<div class="sec-grp"><h4 class="sec-grp-h">' + E(gp + ".h", { plain: true }) + "</h4>" + strList(gp + ".list") + "</div>";
    }).join("");
    if (s.cards) body += '<div class="rcards">' + s.cards.map(function (c, ci) {
      var cp = p + ".cards." + ci;
      return '<figure class="rcard">' + (c.img ? '<a href="' + esc(c.img) + '" target="_blank" rel="noopener"><img src="' + esc(c.img) + '" alt="' + esc(c.title || "") + '" loading="lazy"></a>' : "") +
        '<figcaption><b>' + E(cp + ".title", { plain: true }) + "</b>" + (c.sub || editing ? "<small>" + E(cp + ".sub", { plain: true }) + "</small>" : "") +
        (c.list ? strList(cp + ".list") : "") + "</figcaption></figure>";
    }).join("") + "</div>";
    if (s.maps) body += s.maps.map(function (m) { return mapBlock(m); }).join("");
    if (s.huntMap) body += huntMapBlock(s.huntMap);
    if (s.embed && s.embed.src) body += embedBlock(s.embed);
    if (s.details) body += '<details class="more"' + (editing ? " open" : "") + "><summary>전체 목록 보기</summary>" + strList(p + ".details") + "</details>";
    return '<section class="block">' + del(p) + '<h3 class="block-h">' + E(p + ".h", { plain: true }) + "</h3>" + body + "</section>";
  }
  function addressBlock(p) {
    var d = getPath(D(), p);
    return '<section class="block"><h3 class="block-h">위치</h3><p class="addr">' + E(p + ".address", { plain: true }) + "</p>" +
      (editing ? '<p class="ed-hint">지도 검색어: ' + E(p + ".mapQ", { plain: true, ph: "주소 또는 장소명" }) + "</p>" : "") +
      mapBlock({ label: "지도 보기", q: d.mapQ, open: d.mapOpen }, !editing) + "</section>";
  }

  /* =========================================================
     화면별 내용
     ========================================================= */
  /* ---------- 여행 중 '오늘' 모드 (12/24 – 1/1) ----------
     트롬쇠 날짜 기준 · 맨 위에 오늘 일정 · 오늘 밤 오로라 · 오늘 마감 한 줄 요약, 오늘 날짜 카드 강조
     시험: 주소 뒤에 ?today=2026-12-26 */
  function todayStr() {
    var q = (location.search.match(/[?&]today=(\d{4}-\d{2}-\d{2})/) || [])[1];
    if (q) return q;
    try { return new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Oslo" }); } catch (e) { return new Date().toISOString().slice(0, 10); }
  }
  function todayStrip(T) {
    if (editing) return "";
    var td = todayStr(), di = -1;
    (T.days || []).forEach(function (d, i) { if (d.date === td) di = i; });
    if (di < 0) return "";
    var d = T.days[di], dt = new Date(td + "T12:00:00Z");
    var plain = function (t) { return md(String(t || "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")); };
    var items = (d.items || []).slice(0, 4).map(function (it) {
      return "<li>" + (it.time ? '<span class="td-t">' + esc(it.time) + "</span>" : "") + "<span>" + plain(it.text) + "</span></li>";
    }).join("");
    var dls = (T.deadlines || []).filter(function (x) {
      var at = new Date(x.at);
      return at.toLocaleDateString("sv-SE", { timeZone: "Europe/Oslo" }) === td && at.getTime() > Date.now() - 3600e3;
    }).map(function (x) {
      var at = new Date(x.at), hm = at.toLocaleTimeString("ko-KR", { timeZone: "Europe/Oslo", hour: "2-digit", minute: "2-digit", hour12: false });
      return '<a class="td-dl" href="#' + esc(x.tab || "home") + '">⏰ ' + esc(hm) + " " + esc(x.title) + "</a>";
    }).join("");
    var night = di > 0 && di < T.days.length - 1 ? '<span class="day-aur td-aur" data-night="' + esc(td) + '"></span>' : "";
    return '<section class="today-strip" aria-label="오늘">' +
      '<div class="td-head"><b>오늘 · ' + (dt.getUTCMonth() + 1) + "/" + dt.getUTCDate() + " (" + WEEK[dt.getUTCDay()] + ")</b>" + night +
      '<a class="td-jump" href="#day-' + esc(td) + '" data-jump="day-' + esc(td) + '">일정 카드 ↓</a></div>' +
      (items ? '<ul class="td-items">' + items + "</ul>" : "") + (dls ? '<div class="td-dls">' + dls + "</div>" : "") + "</section>";
  }
  document.addEventListener("click", function (e) {
    var fb = e.target.closest && e.target.closest("[data-findh]");
    if (fb) {
      var want = fb.getAttribute("data-findh");
      var hd = [].filter.call(document.querySelectorAll("#app .block-h"), function (x) { return x.textContent.indexOf(want) >= 0; })[0];
      if (hd) { var tb = document.getElementById("topbar"); window.scrollTo(0, hd.getBoundingClientRect().top + window.scrollY - (tb ? tb.offsetHeight : 0) - 12); }
      return;
    }
    var a = e.target.closest && e.target.closest("a[data-jump]");
    if (!a) return;
    var el = document.getElementById(a.getAttribute("data-jump"));
    if (!el) return;
    e.preventDefault();
    var top = el.getBoundingClientRect().top + window.scrollY - (document.getElementById("topbar") ? document.getElementById("topbar").offsetHeight : 0) - 12;
    window.scrollTo(0, top);
    el.classList.add("flash"); setTimeout(function () { el.classList.remove("flash"); }, 1600);
  });

  function viewHome() {
    var T = D();
    var dd = daysUntil(T.start);
    var ddText = dd > 0 ? "D-" + dd : dd === 0 ? "D-DAY" : "여행 중";
    var h = "";

    // 출발까지 + 지금 날씨 · 오로라 (날씨 칸은 loadWx 가 채움)
    h += '<section class="intro"><div class="stats">' +
      '<div class="stat"><span class="stat-v serif">' + ddText + '</span><span class="stat-k">' + (dd > 0 ? '출발까지<span class="dd-range"> · 12/24 – 1/1</span>' : "12/24 – 1/1") + "</span></div>" +
      '<div class="wxn" id="wxNow"></div>' +
      "</div></section>";

    h += todayStrip(T);

    h += '<section class="block"><p class="eyebrow">STAY</p><h3 class="block-h big">숙소 ' + T.stays.length + '곳</h3><div class="stay-cards">' +
      T.stays.map(function (s, i) {
        var p = "stays." + i;
        return A("#" + s.tab,
          del(p) + '<span class="stay-no serif">0' + (i + 1) + "</span>" +
          '<span class="stay-label">' + E(p + ".label", { plain: true }) + " · " + E(p + ".nights", { plain: true, kind: "num" }) + "박</span>" +
          '<span class="stay-dates">' + E(p + ".dates", { plain: true }) + "</span>" +
          '<span class="stay-name">' + E(p + ".name", { plain: true }) + "</span>" +
          '<span class="stay-area">' + E(p + ".area", { plain: true }) + "</span>", "stay-card");
      }).join("") + "</div></section>";

    h += mapBody();

    h += '<section class="block"><p class="eyebrow">ITINERARY</p><h3 class="block-h big">일자별 일정</h3><ol class="days">';
    T.days.forEach(function (d, di) {
      var dt = new Date(d.date + "T12:00:00Z"), dp = "days." + di;
      h += '<li class="day tone-' + esc(d.tone) + (d.date === todayStr() ? " today" : "") + '" id="day-' + esc(d.date) + '">' +
        '<div class="day-date"><span class="day-num serif">' + dt.getUTCDate() + "</span>" +
        '<span class="day-mon">' + MON[dt.getUTCMonth()] + " · " + WEEK[dt.getUTCDay()] + "</span></div>" +
        '<div class="day-body"><span class="tag">' + E(dp + ".tag", { plain: true }) + "</span>" +
        (di > 0 && di < T.days.length - 1 && !editing ? '<span class="day-aur" data-night="' + esc(d.date) + '"></span>' : "") + "<ul>" +
        d.items.map(function (it, ii) {
          var ip = dp + ".items." + ii;
          var inner = ((it.time || editing) ? '<span class="time">' + E(ip + ".time", { plain: true, ph: "시간" }) + "</span>" : "") +
            '<span class="txt">' + E(ip + ".text") + "</span>";
          if (editing) return '<li><span class="row">' + inner + del(ip) + "</span></li>";
          return "<li>" + (it.tab ? '<a href="#' + esc(it.tab) + '">' + inner + '<span class="go">›</span></a>' : '<span class="row">' + inner + "</span>") + "</li>";
        }).join("") + "</ul>" + add(dp + ".items", "dayItem", "일정 추가") +
        (d.maps && !editing ? d.maps.map(function (m) { return mapBlock(m, false); }).join("") : "") +
        (d.folds || []).map(function (f, fi) { return foldBlock(dp + ".folds." + fi, f); }).join("") +
        (d.quote != null ? '<blockquote class="quote">' + E(dp + ".quote", { plain: true, ph: "메모" }) + "</blockquote>" : "") +
        "</div></li>";
      // 일정 사이 후보 박스 (예: 12/26 또는 12/27 드라이브 후보)
      (T.options || []).forEach(function (o, oi) {
        if (o.after !== d.date) return;
        h += '<li class="day-opt">' + optionBox(o, oi) + "</li>";
      });
    });
    h += "</ol></section>";
    // 날짜와 상관없는 옵션 (예: 트롬쇠 숙박 중 언제든 할 수 있는 산책) — 체크리스트 위
    var anyday = (T.options || []).map(function (o, oi) { return o.after === "end" ? optionBox(o, oi) : ""; }).join("");
    if (anyday) h += '<section class="block"><p class="eyebrow">WHILE ON TROMSØYA</p><h3 class="block-h big">트롬쇠 섬에 머무르는 기간 중 할 만한 것들</h3>' + anyday + "</section>";

    var done = store("tt-check") || {};
    h += '<section class="block"><p class="eyebrow">BEFORE YOU GO</p><h3 class="block-h big">출발 전 체크리스트</h3><ul class="checks">' +
      T.checklist.map(function (c, i) {
        var p = "checklist." + i;
        if (editing) return '<li><div class="check-ed"><input type="checkbox" disabled><span>' + E(p + ".text", { plain: true }) + "</span>" + del(p) + "</div></li>";
        return '<li><label><input type="checkbox" data-id="' + esc(c.id) + '"' + (done[c.id] ? " checked" : "") + ">" +
          "<span>" + md(c.text) + (c.link ? ' <a href="' + esc(c.link) + '" target="_blank" rel="noopener">링크 ↗</a>' : "") + "</span></label></li>";
      }).join("") + "</ul>" + add("checklist", "check", "할 일 추가") +
      packList(done) +
      '<p class="note">체크 표시는 이 기기에만 저장돼요.</p></section>';

    // 마감 일정: 보기 모드에선 지나간 것 빼고 시간순, 편집 모드에선 전체
    var rows = T.deadlines.map(function (x, i) { return { x: x, i: i }; });
    if (!editing) rows = rows.filter(function (r) { return new Date(r.x.at) > new Date(); })
      .sort(function (a, b) { return new Date(a.x.at) - new Date(b.x.at); });
    if (rows.length || editing) {
      h += '<section class="block"><p class="eyebrow">KEY DATES</p><h3 class="block-h big">놓치면 안 되는 시간</h3><ol class="deadlines">' +
        rows.map(function (r) {
          var p = "deadlines." + r.i, rel = relLabel(r.x.at);
          return '<li class="' + (r.x.urgent ? "urgent" : "") + '">' + A("#" + r.x.tab,
            '<span class="dl-when">' + (editing ? E(p + ".at", { kind: "dt", ph: "2026-12-25 17:30" }) : (r.x.dateOnly ? fmtDate(r.x.at) : fmtLocal(r.x.at))) + "</span>" +
            '<span class="dl-what">' + E(p + ".title", { plain: true }) + "</span>" +
            '<span class="dl-rel ' + rel.cls + '">' + (editing ? del(p) : rel.t) + "</span>") + "</li>";
        }).join("") + "</ol>" + add("deadlines", "deadline", "시간 추가") +
        '<p class="note">시간은 모두 노르웨이 현지 기준 (한국보다 8시간 늦음)' + (editing ? " · 형식: 2026-12-25 17:30" : "") + "</p></section>";
    }

    return h;
  }

  function viewCost() {
    var T = D();
    var items = T.cost.items;
    var known = items.filter(function (i) { return i.krw; });
    var total = known.reduce(function (s, i) { return s + Number(i.krw); }, 0);
    var STATUS = { paid: ["결제 완료", "ok"], due: ["결제 예정", "pend"], onsite: ["현지 결제", "pend"], self: ["개별 예약", "tbd"], tbd: ["추가 예정", "tbd"], "": ["상태 미기재", "none"] };
    var n = Number(T.travelers) || 1;

    var h = staticHead("COST", "예상 비용", "환율 변경에 따라 약간 변동 가능");
    h += '<div class="total per-person"><div><span class="total-k">1인당 (확정분)</span><span class="total-v serif">' + krw(total / n) + "</span></div>" +
      '<div><span class="total-k">총 비용 · ' + n + '명</span><span class="total-v small">' + krw(total) + "</span></div></div>";

    h += '<ul class="cost-list">' + items.map(function (it, i) {
      var p = "cost.items." + i, st = STATUS[it.status] || STATUS[""];
      var badge = editing
        ? '<select class="ed-select" data-p="' + p + '.status">' + Object.keys(STATUS).map(function (k) {
            return '<option value="' + k + '"' + (it.status === k ? " selected" : "") + ">" + STATUS[k][0] + "</option>";
          }).join("") + "</select>"
        : '<span class="badge ' + st[1] + '">' + (it.status === "due" && it.due ? esc(it.due) + " " : "") + st[0] + "</span>";
      var inner = del(p) +
        '<div class="cost-top"><span class="cost-name">' + E(p + ".name", { plain: true }) + " <em>" + E(p + ".sub", { plain: true, ph: "업체" }) + "</em></span>" + badge + "</div>" +
        '<div class="cost-rows">' +
        '<div class="cost-cell main"><span>1인 (' + n + '명)</span><b>' + (it.krw ? krw(it.krw / n) : "—") + "</b>" +
        (it.nok ? "<em>" + nok(Math.round(it.nok / n * 100) / 100) + "</em>" : "") + "</div>" +
        '<div class="cost-cell sub"><span>총액</span><b>' + (editing ? "₩ " + E(p + ".krw", { kind: "num", plain: true, ph: "원화" }) : (it.krw ? krw(it.krw) : "—")) + "</b>" +
        (editing ? "<em>" + E(p + ".nok", { kind: "num", plain: true, ph: "NOK" }) + " NOK</em>" : (it.nok ? "<em>" + nok(it.nok) + "</em>" : "")) + "</div></div>";
      return "<li>" + A("#" + it.tab, inner) + "</li>";
    }).join("") + "</ul>" + add("cost.items", "cost", "비용 항목 추가");
    h += '<p class="note">' + (editing ? "금액은 숫자만 입력 (쉼표는 자동 처리). 합계는 저장 후 다시 계산돼요." : "MOXY는 각자 개별 예약이라 합계에서 빠져 있어요. 렌터카는 픽업 시 현지에서 결제해요.") + "</p>";
    return h;
  }

  /* ---------- 실 지출 (정산용) ----------
     「+」 → 카드 승인 문자 붙여넣기 · 이용내역 캡쳐 → /api/parse(Claude API)가 거래를 뽑음 → 확인 · 수정 → 「추가」 즉시 저장(/api/spend)
     편집 권한은 편집 비밀번호와 같은 쿠키(기기별 60일 기억). 항목마다 메모(✎). 원본은 접어서 보관 */
  var WD = ["일", "월", "화", "수", "목", "금", "토"];
  function spendRate(T) {
    var r = Number(T.spend && T.spend.rate);
    if (r > 0) return { v: r, auto: false };
    var k = 0, n = 0;
    ((T.cost && T.cost.items) || []).forEach(function (i) { if (i.krw && i.nok) { k += Number(i.krw); n += Number(i.nok); } });
    return { v: n ? Math.round(k / n * 10) / 10 : 140, auto: true };
  }
  function itemKrw(it, rate) {
    if (it.krw != null && it.krw !== "") return { v: Number(it.krw), est: false };
    if (it.amt != null && (it.cur || "NOK") === "NOK") return { v: Number(it.amt) * rate, est: true };
    return { v: 0, est: false, none: true };
  }
  function dateKey(d) { // "12/25" → 정렬용 (12월 → 2026, 1월 → 2027)
    var m = String(d || "").match(/(\d{1,2})\D+(\d{1,2})/);
    if (!m) return "9999";
    var mo = Number(m[1]), da = Number(m[2]);
    return (mo >= 6 ? "2026" : "2027") + ("0" + mo).slice(-2) + ("0" + da).slice(-2);
  }
  function dateLabel(k) {
    if (k === "9999") return "날짜 미상";
    var dt = new Date(Number(k.slice(0, 4)), Number(k.slice(4, 6)) - 1, Number(k.slice(6)));
    return Number(k.slice(4, 6)) + "/" + Number(k.slice(6)) + " (" + WD[dt.getDay()] + ")";
  }
  function viewSpend() {
    var T = D(), S = T.spend || { entries: [] }, entries = S.entries || [];
    var n = Number(T.travelers) || 1, rate = spendRate(T);
    var rows = [], total = 0, est = 0, none = 0;
    entries.forEach(function (en, ei) {
      (en.items || []).forEach(function (it, ii) {
        var k = itemKrw(it, rate.v);
        total += k.v; if (k.est) est++; if (k.none) none++;
        rows.push({ it: it, k: k, ei: ei, ii: ii, eid: en.id, src: (en.imgs || []).length ? "img" : (en.raw ? "txt" : ""), key: dateKey(it.date) + (it.time || "99:99") });
      });
    });
    rows.sort(function (a, b) { return a.key < b.key ? -1 : a.key > b.key ? 1 : 0; });

    var h = staticHead("SPEND", "실 지출 (정산용)", "카드 승인내역 · 이용내역 캡쳐를 정리한 실제 지출");
    h += '<div class="total per-person"><div><span class="total-k">1인당 · ' + n + '명</span><span class="total-v serif">' + krw(total / n) + "</span></div>" +
      '<div><span class="total-k">현재까지 총 지출 · ' + rows.length + "건</span><span class=\"total-v small\">" + krw(total) + "</span></div></div>";
    var notes = [];
    if (est) notes.push("NOK 결제 " + est + "건은 1 NOK = ₩" + rate.v + (rate.auto ? " (예상 비용 기준)" : "") + "로 환산 — 카드 청구 원화가 나오면 ✎에서 원화를 채워 주세요");
    if (none) notes.push("환산 못 한 다른 통화 " + none + "건은 합계에서 빠져 있어요");
    if (editing) notes.push('환율 직접 지정: 1 NOK = ₩ ' + E("spend.rate", { kind: "num", plain: true, ph: String(rate.v) }));
    if (notes.length) h += '<p class="note">' + notes.join("<br>") + "</p>";
    if (!entries.length) h += '<p class="note">아직 정리된 지출이 없어요. 오른쪽 아래 <b>＋</b>를 눌러 카드 승인 문자를 붙여넣거나 이용내역 캡쳐를 올리면 자동으로 정리돼요.</p>';

    if (rows.length) {
      h += '<section class="block"><h3 class="block-h">지출 내역</h3><ul class="sp-list">';
      var last = null, dayTot = {};
      rows.forEach(function (r) { var d = r.key.slice(0, 8); dayTot[d] = (dayTot[d] || 0) + r.k.v; });
      rows.forEach(function (r) {
        var d = r.key.slice(0, 8), it = r.it, p = "spend.entries." + r.ei + ".items." + r.ii;
        if (d !== last) { h += '<li class="sp-day"><span>' + dateLabel(d) + "</span><b>" + krw(dayTot[d]) + "</b></li>"; last = d; }
        var neg = r.k.v < 0;
        var main = editing ? "₩ " + E(p + ".krw", { kind: "num", plain: true, ph: "원화" }) : (r.k.none ? "—" : (r.k.est ? "≈ " : "") + krw(r.k.v));
        var sub = editing ? E(p + ".amt", { kind: "num", plain: true, ph: "외화" }) + " " + E(p + ".cur", { plain: true, ph: "NOK" })
          : (it.amt != null ? nokOr(it.amt, it.cur) : "");
        var meta = editing ? E(p + ".card", { plain: true, ph: "카드" }) + " " + E(p + ".note", { plain: true, ph: "참고" })
          : esc([it.card, it.note].filter(Boolean).join(" · "));
        h += '<li class="sp-row' + (neg ? " neg" : "") + '">' + del(p) +
          '<div class="sp-l"><span class="sp-t">' + (editing ? E(p + ".date", { plain: true, ph: "12/25" }) + " " : "") + E(p + ".time", { plain: true, ph: "시간" }) + "</span>" +
          '<span class="sp-m">' + E(p + ".merchant", { plain: true, ph: "가맹점" }) + (neg && !editing ? ' <i class="badge tbd">취소</i>' : "") + "</span>" +
          (meta ? "<small>" + meta + "</small>" : "") +
          (editing ? '<span class="sp-memo">📝 ' + E(p + ".memo", { plain: true, ph: "메모" }) + "</span>" : (it.memo ? '<span class="sp-memo">📝 ' + esc(it.memo) + "</span>" : "")) + "</div>" +
          '<div class="sp-r"><b>' + main + "</b>" + (sub ? "<em>" + sub + "</em>" : "") +
          (editing ? "" : '<span class="sp-acts">' +
            (r.src ? '<button type="button" class="sp-view" data-eid="' + esc(r.eid) + '" aria-label="원본 보기" title="원본 보기">' + (r.src === "img" ? IC_IMG : IC_TXT) + "</button>" : "") +
            '<button type="button" class="sp-edit" data-eid="' + esc(r.eid) + '" data-idx="' + r.ii + '" aria-label="메모 · 수정" title="메모 · 수정">' + IC_EDIT + "</button></span>") + "</div></li>";
      });
      h += "</ul></section>";
    }

    if (!editing) h += '<button type="button" class="sp-fab" aria-label="지출 추가">+</button>';
    return h;
  }
  function nokOr(a, cur) { return Number(a).toLocaleString("ko-KR", { maximumFractionDigits: 2 }) + " " + esc(cur || "NOK"); }

  // 캡쳐 → 긴 변 2000px JPEG 로 줄여서 전송 (휴대폰 캡쳐도 1장 수백 KB)
  function shrink(file) {
    return new Promise(function (ok, no) {
      var fr = new FileReader();
      fr.onerror = no;
      fr.onload = function () {
        var img = new Image();
        img.onerror = no;
        img.onload = function () {
          var sc = Math.min(1, 2000 / Math.max(img.width, img.height));
          var c = document.createElement("canvas");
          c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          var url = c.toDataURL("image/jpeg", 0.82);
          ok({ url: url, data: url.split(",")[1], type: "image/jpeg" });
        };
        img.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }
  /* 편집 권한 확인: 이 기기에 편집 쿠키가 있으면 그대로, 없으면 비밀번호 한 번 (60일 기억) */
  function ensureEditAuth(errMsg) {
    return api("GET", "/api/edit").then(function (s) {
      if (s._status !== 200) { toast("서버에 연결하지 못했어요"); return false; }
      if (!s.storage || !s.configured) { toast("저장소 · 편집 비밀번호 설정이 필요해요"); return false; }
      if (s.canEdit && !errMsg) return true;
      var savedName = store("tt-name") || "";
      return dialog("지출 추가 권한",
        (errMsg ? '<p class="modal-err">' + esc(errMsg) + "</p>" : '<p>이 기기에서 처음 한 번만 입력하면 돼요.</p>') +
        '<label class="field"><span>편집 비밀번호</span><input name="pw" type="password" autocomplete="off"></label>' +
        '<label class="field"><span>이름 <em>(누가 추가했는지 표시)</em></span><input name="name" type="text" maxlength="20" value="' + esc(savedName) + '" placeholder="예: 승민"></label>',
        [{ label: "취소", value: null }, { label: "확인", value: "__form", primary: true }]
      ).then(function (f) {
        if (!f) return false;
        store("tt-name", f.name || "");
        return api("POST", "/api/edit", { pw: f.pw, name: f.name }).then(function (r) {
          if (r._status === 200) return true;
          return ensureEditAuth(r._status === 401 ? "비밀번호가 맞지 않아요" : "다시 시도해 주세요");
        });
      });
    });
  }
  function spendOp(body) {
    if (!VERSION) body.seed = DEFAULT;
    return api("POST", "/api/spend", body).then(function (r) {
      if (r._status === 200) { DOC = migrate(r.doc); VERSION = r.version; var y = window.scrollY; render(false); window.scrollTo(0, y); return true; }
      if (r._status === 403) { return ensureEditAuth("편집 권한이 만료됐어요. 다시 입력해 주세요").then(function (ok) { return ok ? spendOp(body) : false; }); }
      dialog("저장하지 못했어요", "<p>잠시 후 다시 시도해 주세요." + (r.detail ? "<br><small>" + esc(r.detail) + "</small>" : "") + "</p>", [{ label: "확인", value: null, primary: true }]);
      return false;
    }, function () { dialog("저장하지 못했어요", "<p>네트워크를 확인해 주세요.</p>", [{ label: "확인", value: null, primary: true }]); return false; });
  }

  /* ---------- 「+」 추가 창 ---------- */
  var sheet = null, spendDraft = null; // { raw, imgs:[{data,type,url}], items, memo, keys, busy, err }
  // 창 안 「📋 클립보드 붙여넣기」: 복사해 둔 사진은 첨부로, 글자는 입력칸으로 (아이폰은 「붙여넣기」 말풍선 한 번)
  function readClipboard() {
    if (!navigator.clipboard || !navigator.clipboard.read) return Promise.resolve(null);
    var p;
    try { p = navigator.clipboard.read(); } catch (e) { return Promise.resolve(null); }
    return p.then(function (items) {
      var imgs = [], texts = [];
      items.forEach(function (it) {
        var types = it.types || [];
        var t = types.filter(function (x) { return /^image\//.test(x); })[0];
        if (t) imgs.push(it.getType(t));
        else if (types.indexOf("text/plain") >= 0) texts.push(it.getType("text/plain").then(function (b) { return b.text(); }));
      });
      return Promise.all([Promise.all(imgs), Promise.all(texts)]).then(function (r) { return { imgs: r[0], text: r[1].join("\n").trim() }; });
    }).catch(function () { return null; });
  }
  function openSpendSheet() {
    ensureEditAuth().then(function (ok) {
      if (!ok) return;
      spendDraft = { raw: "", imgs: [] };
      sheet = document.createElement("div");
      sheet.className = "modal sp-sheet";
      document.body.appendChild(sheet);
      paintSheet();
      sheet.addEventListener("click", sheetClick);
      sheet.addEventListener("input", sheetInput);
      sheet.addEventListener("change", sheetChange);
      sheet.addEventListener("paste", sheetPaste);
    });
  }
  function closeSheet() { if (sheet) sheet.remove(); sheet = null; spendDraft = null; }
  function paintSheet() {
    if (!sheet) return;
    var d = spendDraft, h = '<div class="modal-box sp-box" role="dialog" aria-modal="true"><h3>지출 추가</h3>';
    if (!d.items) {
      h += '<textarea class="sp-text" placeholder="카드 승인 문자 · 알림을 그대로 붙여넣기 (여러 건 한 번에 가능) — 복사한 캡쳐 사진도 여기에 붙여넣을 수 있어요">' + esc(d.raw) + "</textarea>" +
        '<div class="sp-btns"><label class="sp-file">📷 이미지 선택<input type="file" accept="image/*" multiple hidden></label>' +
        (navigator.clipboard && navigator.clipboard.read ? '<button type="button" class="sp-paste">📋 클립보드 붙여넣기</button>' : "") +
        '<span class="sp-thumbs">' + d.imgs.map(function (im, i) { return '<span class="sp-th"><img src="' + im.url + '" alt=""><button type="button" data-rmimg="' + i + '" aria-label="빼기">×</button></span>'; }).join("") + "</span></div>" +
        (d.err ? '<p class="modal-err">' + esc(d.err) + "</p>" : "") +
        (d.err && d.hint ? '<details class="sp-hint"><summary>AI가 본 내용</summary><p>' + esc(d.hint) + "</p></details>" : "") +
        '<p class="note">캡쳐는 최대 6장. 인식 결과는 추가 전에 확인 · 수정할 수 있어요. <button type="button" class="sp-manual">직접 입력</button></p>' +
        '<div class="modal-btns"><button type="button" class="sp-cancel">취소</button><button type="button" class="sp-go primary"' + (d.busy ? " disabled" : "") + ">" + (d.busy ? "인식 중…" : "인식하기") + "</button></div>";
    } else {
      var have = {};
      ((DOC.spend && DOC.spend.entries) || []).forEach(function (en) { (en.items || []).forEach(function (it) { have[dateKey(it.date) + "|" + (it.krw != null ? it.krw : it.amt)] = 1; }); });
      h += '<p class="note">' + (d.manual ? "직접 입력" : "인식 결과 " + d.items.length + "건") + " — 틀린 곳은 고치고, 필요 없는 줄은 ×</p>" + (d.memo ? '<p class="fold-warn">⚠️ ' + esc(d.memo) + "</p>" : "") +
        '<div class="sp-draft">' + d.items.map(function (it, j) {
          var dup = !d.manual && have[dateKey(it.date) + "|" + (it.krw != null ? it.krw : it.amt)];
          function inp(f, ph, cls, num) { return '<input class="' + cls + '" data-dj="' + j + '" data-df="' + f + '" placeholder="' + ph + '"' + (num ? ' inputmode="decimal"' : "") + ' value="' + esc(it[f] == null ? "" : it[f]) + '">'; }
          return '<div class="sp-di' + (dup ? " dup" : "") + '">' +
            '<div class="sp-dr">' + inp("date", "12/25", "w-d") + inp("time", "시간", "w-t") + inp("merchant", "가맹점", "w-m") + '<button type="button" class="sp-x" data-drm="' + j + '" aria-label="빼기">×</button></div>' +
            '<div class="sp-dr"><span class="sp-cur">₩</span>' + inp("krw", "원화", "w-k", 1) + inp("amt", "외화", "w-a", 1) + inp("cur", "NOK", "w-c") + "</div>" +
            '<div class="sp-dr">' + inp("memo", "메모 (선택)", "w-memo") + "</div>" +
            (dup ? '<small class="sp-dup">중복 의심 — 이미 있는 내역과 날짜·금액이 같아요</small>' : "") + (it.note ? "<small>" + esc(it.note) + "</small>" : "") + "</div>";
        }).join("") + "</div>" +
        (d.manual ? '<p><button type="button" class="sp-manual">+ 줄 추가</button></p>' : "") +
        '<div class="modal-btns"><button type="button" class="sp-back">' + (d.manual ? "취소" : "다시 입력") + '</button><button type="button" class="sp-ok primary"' + (d.items.length && !d.busy ? "" : " disabled") + ">" + (d.busy ? "저장 중…" : d.items.length + "건 추가") + "</button></div>";
    }
    sheet.innerHTML = h + "</div>";
  }
  function sheetInput(e) {
    var t = e.target, d = spendDraft;
    if (t.classList.contains("sp-text")) { d.raw = t.value; return; }
    var j = t.getAttribute("data-dj");
    if (j == null || !d.items) return;
    var fld = t.getAttribute("data-df"), v = t.value;
    if (fld === "krw" || fld === "amt") { v = v.replace(/[^\d.\-]/g, ""); v = v === "" ? null : Number(v); }
    d.items[Number(j)][fld] = v;
  }
  // 사진 붙여넣기: 입력칸에 붙여넣기(Ctrl/⌘+V · 길게 눌러 붙여넣기) 또는 「📋 사진 붙여넣기」 버튼(클립보드 읽기)
  function addImageBlobs(blobs) {
    var d = spendDraft;
    blobs = blobs.slice(0, 6 - d.imgs.length);
    if (!blobs.length) { d.err = d.imgs.length >= 6 ? "캡쳐는 최대 6장이에요" : "클립보드에 사진이 없어요"; paintSheet(); return; }
    Promise.all(blobs.map(shrink)).then(function (list) {
      var ta = sheet && sheet.querySelector(".sp-text"); if (ta) d.raw = ta.value;
      d.imgs = d.imgs.concat(list); d.err = ""; paintSheet();
    }, function () { d.err = "이미지를 읽지 못했어요"; paintSheet(); });
  }
  function sheetPaste(e) {
    var cd = e.clipboardData; if (!cd) return;
    var blobs = [].slice.call(cd.files || []).filter(function (f) { return /^image\//.test(f.type); });
    if (!blobs.length) [].slice.call(cd.items || []).forEach(function (it) { if (it.kind === "file" && /^image\//.test(it.type)) { var f = it.getAsFile(); if (f) blobs.push(f); } });
    if (!blobs.length) return; // 글자 붙여넣기는 그대로
    e.preventDefault();
    addImageBlobs(blobs);
  }
  function sheetChange(e) {
    var f = e.target.closest(".sp-file input");
    if (!f) return;
    var d = spendDraft, files = [].slice.call(f.files || []).slice(0, 6 - d.imgs.length);
    Promise.all(files.map(shrink)).then(function (list) { d.imgs = d.imgs.concat(list); d.err = ""; paintSheet(); },
      function () { d.err = "이미지를 읽지 못했어요"; paintSheet(); });
  }
  function blank() { return { date: "", time: "", merchant: "", krw: null, amt: null, cur: "", memo: "" }; }
  function sheetClick(e) {
    var t = e.target, d = spendDraft;
    if ((t === sheet && !d.items && !d.busy) || t.closest(".sp-cancel")) { closeSheet(); return; }
    if (t.closest("[data-rmimg]")) { d.imgs.splice(Number(t.closest("[data-rmimg]").getAttribute("data-rmimg")), 1); paintSheet(); return; }
    if (t.closest("[data-drm]")) { d.items.splice(Number(t.closest("[data-drm]").getAttribute("data-drm")), 1); paintSheet(); return; }
    if (t.closest(".sp-back")) { d.items = null; d.memo = ""; d.keys = []; d.manual = false; paintSheet(); return; }
    if (t.closest(".sp-paste")) {
      var ta0 = sheet.querySelector(".sp-text"); if (ta0) d.raw = ta0.value;
      readClipboard().then(function (c) {
        if (!c || (!c.imgs.length && !c.text)) { d.err = "클립보드에 붙여넣을 내용이 없어요. 입력칸을 길게 눌러 「붙여넣기」 해 보세요"; paintSheet(); return; }
        if (c.text) d.raw = (d.raw ? d.raw + "\n" : "") + c.text.slice(0, 20000);
        d.err = ""; paintSheet();
        if (c.imgs.length) addImageBlobs(c.imgs);
      });
      return;
    }
    if (t.closest(".sp-manual")) { d.manual = true; d.items = (d.items || []).concat([blank()]); paintSheet(); return; }
    if (t.closest(".sp-go")) {
      d.raw = d.raw.trim();
      if (!d.raw && !d.imgs.length) { d.err = "승인 문자를 붙여넣거나 캡쳐를 선택해 주세요"; paintSheet(); return; }
      d.busy = true; d.err = ""; paintSheet();
      api("POST", "/api/parse", { text: d.raw, images: d.imgs.map(function (im) { return { data: im.data, type: im.type }; }) }).then(function (r) {
        d.busy = false;
        if (r._status === 200) {
          d.items = (r.items || []).map(function (it) { it.memo = ""; return it; }); d.memo = r.memo || ""; d.keys = r.imgs || [];
          if (!d.items.length) { d.items = null; d.err = "거래를 찾지 못했어요. 카드 이용내역 화면이 맞는지 썸네일을 확인해 주세요"; d.hint = r.memo || ""; } else d.hint = "";
        }
        else if (r._status === 503) d.err = "자동 인식이 아직 설정되지 않았어요 (Vercel 환경변수 ANTHROPIC_API_KEY 필요). 「직접 입력」은 쓸 수 있어요";
        else if (r._status === 403) d.err = "편집 권한이 만료됐어요. 창을 닫고 다시 ＋를 눌러 주세요";
        else if (r._status === 413) d.err = "캡쳐가 너무 커요. 장 수를 줄여 주세요";
        else d.err = "인식하지 못했어요" + (r.detail ? " — " + r.detail : "");
        paintSheet();
      }, function () { d.busy = false; d.err = "네트워크를 확인해 주세요"; paintSheet(); });
      return;
    }
    if (t.closest(".sp-ok")) {
      var items = d.items.filter(function (it) { return it.merchant || it.krw != null || it.amt != null; });
      if (!items.length) return;
      d.busy = true; paintSheet();
      spendOp({ op: "add", entry: { raw: d.raw, imgs: d.keys || [], memo: d.memo || "", items: items.map(function (it) {
        return { date: it.date, time: it.time, merchant: it.merchant, krw: it.krw, amt: it.amt, cur: it.amt == null ? "" : (it.cur || "NOK"), card: it.card || "", note: it.note || "", memo: it.memo || "" };
      }) } }).then(function (ok) {
        if (ok) { closeSheet(); toast("추가했어요 · " + items.length + "건"); } else { d.busy = false; paintSheet(); }
      });
    }
  }

  /* ---------- 항목 원본 보기 · 수정 아이콘 (선 아이콘) ---------- */
  var SVG0 = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var IC_IMG = SVG0 + '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="M21 16l-5-5-8 8"/></svg>';
  var IC_TXT = SVG0 + '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>';
  var IC_EDIT = SVG0 + '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>';

  /* ---------- 항목 원본: 붙여넣은 캡쳐 · 텍스트 바로 보기 ---------- */
  function viewSpendSource(eid) {
    var en = ((D().spend && D().spend.entries) || []).filter(function (x) { return x.id === eid; })[0];
    if (!en) return;
    var body = (en.imgs || []).map(function (k) {
      var u = "/api/receipt?k=" + encodeURIComponent(k);
      return '<a href="' + u + '" target="_blank" rel="noopener"><img class="sp-view-img" src="' + u + '" alt="이용내역 캡쳐"></a>';
    }).join("") + (en.raw ? '<pre class="sp-raw">' + esc(en.raw) + "</pre>" : "");
    if (en.memo) body = '<p class="fold-warn">⚠️ ' + esc(en.memo) + "</p>" + body;
    var others = (en.items || []).length > 1 ? '<p class="note">이 원본에서 ' + en.items.length + "건을 추가했어요</p>" : "";
    dialog("원본", others + body, []).then(function () {});
    var wrap = document.querySelector(".modal:last-of-type"), box = wrap && wrap.querySelector(".modal-box");
    if (!box) return;
    box.classList.add("sp-view-box");
    var x = document.createElement("button");
    x.type = "button"; x.className = "sp-close"; x.setAttribute("aria-label", "닫기"); x.innerHTML = "&times;";
    x.addEventListener("click", function () { wrap.__resolve(null); });
    box.querySelector("h3").appendChild(x);
  }

  /* ---------- 항목 ✎: 메모 · 삭제 ---------- */
  function editSpendItem(eid, idx) {
    var en = ((DOC.spend && DOC.spend.entries) || []).filter(function (x) { return x.id === eid; })[0];
    var it = en && en.items[idx];
    if (!it) return;
    ensureEditAuth().then(function (ok) {
      if (!ok) return;
      dialog(it.merchant || "지출 항목",
        '<p class="note">' + esc([it.date, it.time].filter(Boolean).join(" ")) + (it.krw != null ? " · " + krw(it.krw) : "") + (it.amt != null ? " · " + nokOr(it.amt, it.cur) : "") + "</p>" +
        '<label class="field"><span>원화 금액 <em>(카드 청구액 · 비우면 환율 환산)</em></span><input name="krw" inputmode="numeric" value="' + (it.krw != null ? it.krw : "") + '" placeholder="예: 203000"></label>' +
        '<label class="field"><span>메모</span><textarea name="memo" rows="3" maxlength="500" placeholder="예: 3명 저녁, 팁 포함 · 승민 개인 지출">' + esc(it.memo || "") + "</textarea></label>",
        [{ label: "항목 삭제", value: "del" }, { label: "취소", value: null }, { label: "저장", value: "__form", primary: true }]
      ).then(function (v) {
        if (v === "del") {
          return dialog("이 항목을 삭제할까요?", "<p>" + esc(it.merchant || "") + "</p><p>변경 이력에는 남아서 되돌릴 수 있어요.</p>", [{ label: "취소", value: null }, { label: "삭제", value: true, primary: true }])
            .then(function (y) { if (y) spendOp({ op: "delItem", eid: eid, idx: idx }).then(function (ok) { if (ok) toast("삭제했어요"); }); });
        }
        if (v && typeof v === "object") spendOp({ op: "memo", eid: eid, idx: idx, memo: v.memo || "", krw: String(v.krw || "").replace(/[^\d\-]/g, "") || null }).then(function (ok) { if (ok) toast("저장했어요"); });
      });
    });
  }

  app.addEventListener("click", function (e) {
    if (e.target.closest(".sp-fab")) { openSpendSheet(); return; }
    var vw = e.target.closest(".sp-view");
    if (vw) { viewSpendSource(vw.getAttribute("data-eid")); return; }
    var ed = e.target.closest(".sp-edit");
    if (ed) { editSpendItem(ed.getAttribute("data-eid"), Number(ed.getAttribute("data-idx"))); return; }
  });

  function optionBox(o, oi) {
    var box = callout("options." + oi, "info");
    var extra = (o.maps && !editing ? o.maps.map(function (m) { return mapBlock(m, false); }).join("") : "") +
      (o.folds || []).map(function (f, fi) { return foldBlock("options." + oi + ".folds." + fi, f); }).join("");
    return extra ? box.replace(/<\/aside>$/, extra + "</aside>") : box;
  }
  // 접어 두는 상세 (항공일정, 산책 상세 등): 제목 / 주의 문구 / 묶음별 목록
  function foldBlock(p, f) {
    var h = '<details class="fold"' + (editing ? " open" : "") + '><summary><span class="fold-t">' + E(p + ".title", { plain: true }) + '</span><span class="fold-btn" aria-hidden="true"></span></summary>';
    if (f.warn != null) h += '<p class="fold-warn">⚠️ ' + E(p + ".warn") + "</p>";
    (f.groups || []).forEach(function (g, gi) {
      var gp = p + ".groups." + gi;
      h += '<p class="fold-h">' + E(gp + ".h", { plain: true }) + "</p>" + strList(gp + ".list", "list fold-list");
    });
    if (f.img && f.img.src && !editing) h += '<img class="fold-img" src="' + esc(f.img.src) + '" alt="' + esc(f.img.alt || "") + '" loading="lazy">';
    return h + "</details>";
  }
  // 추천 장소 표: 분류별로 묶고, 장소 이름 | 설명
  function placesTable(p, im) {
    if (!im.places || !im.places.length) return "";
    var h = '<p class="places-h">' + E(p + ".placesTitle", { plain: true }) + '</p><table class="places"><tbody>';
    var last = null;
    im.places.forEach(function (pl, i) {
      var q = p + ".places." + i;
      if (pl.cat !== last) { h += '<tr class="places-cat"><th colspan="2">' + E(q + ".cat", { plain: true }) + "</th></tr>"; last = pl.cat; }
      h += '<tr><td class="pl-name"><b>' + (editing ? E(q + ".name", { plain: true }) : mapLink(esc(pl.name), (pl.sub || pl.name) + " Tromsø")) + "</b>" + (pl.sub ? "<small>" + E(q + ".sub", { plain: true }) + "</small>" : "") + "</td>" +
        '<td class="pl-desc">' + E(q + ".desc", { plain: true }) + "</td></tr>";
    });
    return h + "</tbody></table>";
  }
  function viewDetail(key, extra) {
    var d = D()[key];
    var h = head(key);
    h += facts(key + ".facts");
    h += callout(key + ".warn");
    if (extra) h += extra;
    h += addressBlock(key);
    h += contacts(key + ".contacts");
    (d.sections || []).forEach(function (_, i) { h += section(key + ".sections." + i); });
    if (editing) h += '<div class="ed-row">' + add(key + ".sections", "section", "섹션 추가") + "</div>";
    // 맨 아래: 받은 안내 이미지 (누르면 크게)
    (d.images || []).forEach(function (im, i) {
      var p = key + ".images." + i;
      h += '<section class="block guide"><h3 class="block-h">' + E(p + ".h", { plain: true }) + "</h3>" +
        (im.list ? "<ul>" + im.list.map(function (_, j) { return "<li>" + E(p + ".list." + j) + "</li>"; }).join("") + "</ul>" : "") +
        placesTable(p, im) +
        // 이미지는 커서 접어 두고, 펼치면 보이게
        '<details class="more guide-more"><summary>안내 이미지 보기</summary>' +
        '<a class="guide-img" href="' + esc(im.src) + '" target="_blank" rel="noopener"><img src="' + esc(im.src) + '" alt="' + esc(im.alt || "") + '" loading="lazy"></a></details></section>';
    });
    return h;
  }

  function cancelBlock(p) {
    var cb = getPath(D(), p);
    var days = Math.floor((new Date(cb.checkin) - new Date()) / 86400000);
    var activeIdx = cb.bands.findIndex(function (b) { return days >= b.minDays; });
    return '<section class="block"><h3 class="block-h">취소 · 환불 <span class="muted">오늘 기준 체크인 ' + Math.max(days, 0) + "일 전</span></h3>" +
      '<ol class="bands">' + cb.bands.map(function (b, i) {
        return '<li class="' + (i === activeIdx ? "on" : i < activeIdx ? "gone" : "") + '">' + E(p + ".bands." + i + ".text", { plain: true }) +
          (i === activeIdx ? '<span class="now">현재</span>' : "") + "</li>";
      }).join("") + '</ol><p class="note">' + E(p + ".note", { plain: true }) + "</p></section>";
  }

  function breakdownBlock(p) {
    var rows = getPath(D(), p);
    var max = Math.max.apply(null, rows.map(function (r) { return Number(r.v) || 0; }).concat([1]));
    var sum = rows.reduce(function (s, r) { return s + (Number(r.v) || 0); }, 0);
    return '<section class="block"><h3 class="block-h">요금 내역 <span class="muted">합계 ' + nok(sum) + "</span></h3>" +
      '<ul class="breakdown">' + rows.map(function (r, i) {
        var rp = p + "." + i;
        return '<li><span class="bd-k">' + E(rp + ".k", { plain: true }) + del(rp) + '</span><span class="bd-v">' +
          (editing ? E(rp + ".v", { kind: "num", plain: true }) + " NOK" : nok(r.v)) + "</span>" +
          '<span class="bar"><i style="width:' + ((Number(r.v) || 0) / max * 100).toFixed(1) + '%"></i></span></li>';
      }).join("") + "</ul>" + add(p, "bd", "요금 항목 추가") + "</section>";
  }

  // 짐 챙기기: 여러 탭에 흩어진 준비물을 한곳에 (체크는 할 일과 같은 저장소)
  function packList(done) {
    var P = D().packing;
    if (!P) return "";
    return '<h4 class="pack-h">🧳 짐 챙기기</h4>' + P.map(function (g, gi) {
      var gp = "packing." + gi;
      return '<p class="pack-g">' + E(gp + ".h", { plain: true }) + '</p><ul class="checks">' + (g.items || []).map(function (c, i) {
        var p = gp + ".items." + i;
        if (editing) return '<li><div class="check-ed"><input type="checkbox" disabled><span>' + E(p + ".text") + "</span>" + del(p) + "</div></li>";
        return '<li><label><input type="checkbox" data-id="' + esc(c.id) + '"' + (done[c.id] ? " checked" : "") + "><span>" + md(c.text) + "</span></label></li>";
      }).join("") + "</ul>" + add(gp + ".items", "check", "준비물 추가");
    }).join("");
  }
  function viewPicks() {
    var P = D().picks;
    var h = staticHead("PICKS", "트롬쇠 여행 추천", "노션 「트롬쇠 여행 추천 사항 (by ChatGPT)」 정리");
    P.groups.forEach(function (g, gi) {
      var gp = "picks.groups." + gi;
      h += '<section class="block"><p class="stars" aria-label="별 ' + g.stars + '개">' + "★★★★★".slice(0, g.stars) + "<span>" + "★★★★★".slice(g.stars) + "</span></p>" +
        '<h3 class="block-h big">' + E(gp + ".title", { plain: true }) + '</h3><div class="picks">';
      g.items.forEach(function (it, ii) {
        var ip = gp + ".items." + ii;
        h += '<article class="pick">' + del(ip);
        if (it.imgs && it.imgs.length) {
          h += '<div class="pick-imgs n' + it.imgs.length + '">' + it.imgs.map(function (f) {
            return '<a href="' + esc(wmPage(f)) + '" target="_blank" rel="noopener" title="Wikimedia Commons"><img src="' + esc(wm(f, 640)) + '" alt="' + esc(it.name) + '" loading="lazy"></a>';
          }).join("") + "</div>";
        }
        h += '<div class="pick-body"><h4>' + E(ip + ".name", { plain: true }) +
          ((it.time || editing) ? ' <span class="pick-time">' + E(ip + ".time", { plain: true, ph: "소요 시간" }) + "</span>" : "") + "</h4>" +
          "<p>" + E(ip + ".desc") + "</p>" +
          (it.link && !editing ? '<a class="muted-link" href="' + esc(it.link.href) + '" target="_blank" rel="noopener">' + esc(it.link.label) + " ↗</a>" : "") +
          "</div></article>";
      });
      h += "</div>" + add(gp + ".items", "pick", "장소 추가") + "</section>";
    });
    h += '<section class="block"><p class="stars">★★★<span>★★</span></p><h3 class="block-h big">그 밖에</h3><dl class="extras">' +
      P.extras.map(function (_, i) {
        var ep = "picks.extras." + i;
        return "<div><dt>" + E(ep + ".k", { plain: true }) + del(ep) + "</dt><dd>" + E(ep + ".v") + "</dd></div>";
      }).join("") + "</dl>" + add("picks.extras", "extra", "추가") + "</section>";
    h += '<aside class="callout info"><p class="callout-h">한 줄 정리</p><p>' + E("picks.summary", { plain: true }) + "</p></aside>";
    h += '<p class="note">사진: Wikimedia Commons (CC BY / CC BY-SA) — 사진을 누르면 원본 및 작가 정보로 이동</p>';
    return h;
  }

  /* =========================================================
     전체 지도 (오픈스트리트맵 · Leaflet) — 탭을 열 때만 불러온다
     ========================================================= */
  var MAP_POINTS = [
    { id: "stay1", kind: "stay", n: "1", name: "숙소 1 · 12/25–28", sub: "Dramsvegen 167", at: [69.6715376, 18.9654358], tab: "stay1" },
    { id: "stay2", kind: "stay", n: "2", name: "숙소 2 · 12/28–30", sub: "Lauklines Kystferie 캐빈", at: [69.6209136, 18.285743], tab: "stay2" },
    { id: "stay3", kind: "stay", n: "3", name: "숙소 3 · 12/30–1/1", sub: "MOXY Tromsø (공항 옆)", q: "Huldervegen 2, 9016 Tromsø, Norway", near: [69.6812, 18.9225], tab: "stay3" },
    { id: "airport", kind: "place", n: "✈", name: "트롬쇠 공항", sub: "렌터카 픽업 12/25 · 반납 12/30", at: [69.683333, 18.918919], tab: "car" },
    { id: "aurora", kind: "place", n: "★", name: "오로라 투어 집결지", sub: "Scandic Ishavshotel 앞 · 12/26 17:20", at: [69.649595612, 18.961887359], tab: "aurora" },
    { id: "sommaroy", kind: "place", n: "◆", name: "Sommarøy", sub: "12/29 드라이브", at: [69.635942, 18.004582] },
    { id: "breivikeidet", kind: "place", n: "⛴", name: "Breivikeidet 페리 선착장", sub: "드라이브 후보 · 12/26 또는 12/27 · Lyngen 알프스 전망", at: [69.6699174, 19.6500408] }
  ];
  var MAP_ROUTES = [
    { name: "12/25 공항 → 숙소 1", color: "#2f6fde", pts: [[69.683333, 18.918919], [69.6715376, 18.9654358]] },
    { name: "12/28 해안 드라이브 → 캐빈", color: "#d97706", pts: [[69.6715376, 18.9654358], [69.6942065, 18.6203726], [69.7774907, 18.5398493], [69.7795494, 18.3999063], [69.6209136, 18.285743]] },
    { name: "12/29 캐빈 → Sommarøy", color: "#db2777", pts: [[69.6209136, 18.285743], [69.635942, 18.004582]] },
    { name: "12/30 캐빈 → 공항 (렌터카 반납)", color: "#7c3aed", pts: [[69.6209136, 18.285743], [69.683333, 18.918919]] },
    { name: "후보 · 숙소 1 ↔ Breivikeidet 선착장 (12/26 또는 12/27)", color: "#0d9488", pts: [[69.6715376, 18.9654358], [69.6699174, 19.6500408]] }
  ];

  // 전체 지도: 메인 탭의 접는 칸 안 (펼칠 때 지도를 불러옴)
  function mapBody() {
    var h = '<div class="bigmap-wrap"><div id="bigmap" class="bigmap"><p class="bigmap-msg">지도를 불러오는 중…</p></div></div>' +
      '<p class="bigmap-hint">＋ − 버튼이나 두 손가락으로 확대 · 아래 이름을 누르면 그 위치로 이동</p>';
    h += '<p class="fold-h">장소</p><ul class="legend">' + MAP_POINTS.map(function (pt) {
      return '<li><button type="button" class="legend-item" data-pt="' + pt.id + '"><span class="pin pin-' + pt.kind + '">' + esc(pt.n) + "</span>" +
        '<span class="legend-txt"><b>' + esc(pt.name) + "</b><small>" + esc(pt.sub) + "</small></span></button></li>";
    }).join("") + "</ul>";
    h += '<p class="fold-h">이동 경로</p><ul class="legend">' + MAP_ROUTES.map(function (r, i) {
      return '<li><button type="button" class="legend-item" data-route="' + i + '"><span class="route-sw" style="background:' + r.color + '"></span>' +
        '<span class="legend-txt"><b>' + esc(r.name) + "</b></span></button></li>";
    }).join("") + '</ul><p class="note">지도는 OpenStreetMap · 경로는 OSRM 계산 결과예요. 계산이 안 되면 점선으로 표시돼요. 지도는 인터넷이 연결돼 있어야 보여요.</p>';
    return '<section class="block map-fold-block"><details class="fold bigfold" id="mapFold"><summary><span class="fold-t">🗺 전체 지도 · 숙소와 이동 경로</span><span class="fold-btn" aria-hidden="true"></span></summary>' + h + "</details></section>";
  }
  function viewMap() { return viewHome(); }   // 예전 #map 주소 → 메인 탭 (지도 칸을 펼쳐 보여줌)

  var leafletLoading = null, bigMap = null, mapLayers = {};
  function loadLeaflet() {
    if (window.L) return Promise.resolve();
    if (leafletLoading) return leafletLoading;
    leafletLoading = new Promise(function (resolve, reject) {
      var css = document.createElement("link");
      css.rel = "stylesheet"; css.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";
      document.head.appendChild(css);
      var js = document.createElement("script");
      js.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
      js.onload = function () { resolve(); };
      js.onerror = function () { leafletLoading = null; reject(new Error("leaflet")); };
      document.head.appendChild(js);
    });
    return leafletLoading;
  }
  function geocode(pt) {   // 좌표를 모르는 곳만 주소로 찾고, 찾은 값은 이 기기에 기억
    if (pt.at) return Promise.resolve(pt.at);
    var key = "tt-geo-" + pt.id, hit = store(key);
    if (hit) { pt.at = hit; return Promise.resolve(hit); }
    return fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&q=" + encodeURIComponent(pt.q))
      .then(function (r) { return r.json(); })
      .then(function (j) { var at = j && j[0] ? [Number(j[0].lat), Number(j[0].lon)] : pt.near; pt.at = at; if (j && j[0]) store(key, at); return at; })
      .catch(function () { pt.at = pt.near; return pt.near; });
  }
  function routeGeometry(r) {   // OSRM 으로 실제 도로 경로 (이 기기에 기억)
    var key = "tt-route-" + r.pts.map(function (p) { return p.join(","); }).join(";"), hit = store(key);
    if (hit) return Promise.resolve(hit);
    var coords = r.pts.map(function (p) { return p[1] + "," + p[0]; }).join(";");
    return fetch("https://router.project-osrm.org/route/v1/driving/" + coords + "?overview=full&geometries=geojson")
      .then(function (res) { return res.json(); })
      .then(function (j) {
        if (!j.routes || !j.routes[0]) throw new Error("no route");
        var line = j.routes[0].geometry.coordinates.map(function (c) { return [c[1], c[0]]; });
        store(key, line);
        return line;
      });
  }
  function initBigMap() {
    var el = document.getElementById("bigmap");
    if (!el) return;
    loadLeaflet().then(function () {
      if (!document.getElementById("bigmap")) return;
      el.innerHTML = "";
      var L = window.L;
      // 휴대폰에선 한 손가락으로 페이지가 스크롤되도록 지도 끌기를 끔 (확대 · 축소 버튼, 두 손가락 확대는 그대로)
      var touch = ("ontouchstart" in window) || navigator.maxTouchPoints > 0;
      bigMap = L.map(el, { zoomControl: true, attributionControl: true, scrollWheelZoom: false, dragging: !touch, tap: false });
      // OpenStreetMap 기본 타일 (API 키 불필요, 출처 표기 필수)
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
      }).addTo(bigMap);
      mapLayers = { pts: {}, routes: {} };
      var bounds = L.latLngBounds([]);
      MAP_ROUTES.forEach(function (r, i) {
        r.pts.forEach(function (p) { bounds.extend(p); });
        var dashed = L.polyline(r.pts, { color: r.color, weight: 3, opacity: .7, dashArray: "6 8" }).addTo(bigMap);
        mapLayers.routes[i] = dashed;
        routeGeometry(r).then(function (line) {
          if (!bigMap) return;
          bigMap.removeLayer(dashed);
          mapLayers.routes[i] = L.polyline(line, { color: r.color, weight: 4, opacity: .85 }).addTo(bigMap).bindTooltip(r.name);
        }).catch(function () { dashed.bindTooltip(r.name + " (대략적인 선)"); });
      });
      Promise.all(MAP_POINTS.map(geocode)).then(function () {
        if (!bigMap) return;
        MAP_POINTS.forEach(function (pt) {
          if (!pt.at) return;
          bounds.extend(pt.at);
          var icon = L.divIcon({ className: "", html: '<span class="pin pin-' + pt.kind + '">' + esc(pt.n) + "</span>", iconSize: [28, 28], iconAnchor: [14, 14] });
          var gm = "https://www.google.com/maps/search/?api=1&query=" + pt.at[0] + "," + pt.at[1];
          var pop = "<b>" + esc(pt.name) + "</b><br><small>" + esc(pt.sub) + '</small><div class="pop-links">' +
            (pt.tab ? '<a href="#' + pt.tab + '">자세히 보기</a>' : "") + '<a href="' + gm + '" target="_blank" rel="noopener">구글맵 ↗</a></div>';
          mapLayers.pts[pt.id] = L.marker(pt.at, { icon: icon }).addTo(bigMap).bindPopup(pop);
        });
        bigMap.fitBounds(bounds, { padding: [24, 24] });
      });
      bigMap.fitBounds(bounds, { padding: [24, 24] });
    }).catch(function () {
      el.innerHTML = '<p class="bigmap-msg">지도를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.</p>';
    });
  }
  app.addEventListener("toggle", function (e) {
    if (e.target && e.target.id === "mapFold") mapOpen = e.target.open;
    if (e.target && e.target.id === "mapFold" && e.target.open) {
      if (bigMap && document.getElementById("bigmap") && document.getElementById("bigmap").querySelector(".leaflet-pane")) bigMap.invalidateSize();
      else initBigMap();
    }
  }, true);
  app.addEventListener("click", function (e) {
    var it = e.target.closest(".legend-item");
    if (!it || !bigMap) return;
    var id = it.getAttribute("data-pt"), ri = it.getAttribute("data-route");
    if (id && mapLayers.pts[id]) { bigMap.flyTo(mapLayers.pts[id].getLatLng(), 13, { duration: .6 }); mapLayers.pts[id].openPopup(); }
    if (ri != null && mapLayers.routes[ri]) bigMap.flyToBounds(mapLayers.routes[ri].getBounds(), { padding: [30, 30], duration: .6 });
    var wrap = document.querySelector(".bigmap-wrap");
    if (wrap) { var y = wrap.getBoundingClientRect().top + window.scrollY - 110; if (window.scrollY > y) window.scrollTo(0, y); }
  });

  function viewEat() {
    var d = D().eat;
    if (!d) return staticHead("EAT & COFFEE", "식당 · 카페", "준비 중이에요");
    var h = head("eat") + callout("eat.ai", "info") + callout("eat.warn");
    if (d.holiday) h += section("eat.holiday");
    (d.groups || []).forEach(function (g, gi) {
      var gp = "eat.groups." + gi;
      h += '<section class="block"><h3 class="block-h">' + E(gp + ".title", { plain: true }) + '</h3><div class="eats">' +
        (g.items || []).map(function (it, ii) {
          var p = gp + ".items." + ii;
          return '<article class="eat">' + del(p) +
            '<div class="eat-h"><b>' + E(p + ".name", { plain: true }) + "</b>" + ((it.price || editing) ? '<span class="eat-p">' + E(p + ".price", { plain: true, ph: "$$" }) + "</span>" : "") + "</div>" +
            '<p class="eat-d">' + E(p + ".desc") + "</p>" +
            ((it.note || editing) ? '<p class="eat-n">' + E(p + ".note", { ph: "주의 (선택)" }) + "</p>" : "") +
            '<p class="eat-m"><span>🕘 ' + E(p + ".hours", { plain: true }) + "</span><span>📍 " + E(p + ".addr", { plain: true }) +
            (it.map && !editing ? ' · <a href="' + esc(it.map) + '" target="_blank" rel="noopener">지도 ↗</a>' : "") + "</span></p></article>";
        }).join("") + "</div>" + add(gp + ".items", "eat", "장소 추가") + "</section>";
    });
    return h;
  }
  // 추가 정보는 하위 탭 3개로 나눠 보여 줌 (데이터는 info.sections 하나 그대로 · 제목으로 분류, 모르는 제목은 생활 · 연휴)
  function infoGroup(hd) {
    hd = String(hd || "");
    if (/긴급|연락처/.test(hd)) return "infolife";
    if (/겨울 운전|겨울 도로|주차|EasyPark|전기차|충전|운전|버스|택시|공항|교통/.test(hd)) return "info";
    return "infolife";
  }
  function viewInfo(sub) {
    sub = sub || "info";
    var d = D().info;
    if (!d) return staticHead("LOCAL INFO", "추가 정보", "준비 중이에요");
    var h = editing ? head("info") : staticHead("GUIDE", SUB_LABEL[sub], sub === "info" ? "운전 · 주차 · 충전 · 버스 · 택시" : "연휴 영업 · 마트 · 극야 · 긴급 연락처");
    if (d.notice || editing) h += '<p class="info-notice">🔄 ' + E("info.notice", { plain: true, ph: "안내 문구" }) + "</p>";
    if (sub === "infolife") h += callout("info.warn");
    if (sub === "info" && !editing) h += '<nav class="jump-chips" aria-label="바로가기">' + [["운전", "겨울 운전"], ["도로 사진", "겨울 도로"], ["주차", "주차"], ["충전", "충전"], ["버스", "버스"], ["택시", "택시"]].map(function (c) {
      return '<button type="button" data-findh="' + esc(c[1]) + '">' + esc(c[0]) + "</button>";
    }).join("") + "</nav>";
    (d.sections || []).forEach(function (x, i) { if (infoGroup(x && x.h) === sub) h += section("info.sections." + i); });
    if (editing && sub === "infolife") h += '<div class="ed-row">' + add("info.sections", "section", "섹션 추가") + "</div>";
    if (sub === "infolife") h += '<section class="block"><h3 class="block-h">유용한 링크</h3>' + refs("info.links") + "</section>";
    return h;
  }

  var VIEWS = {
    home: viewHome,
    cost: viewCost,
    spend: viewSpend,
    stay1: function () { return viewDetail("stay1"); },
    stay2: function () { return viewDetail("stay2", cancelBlock("stay2.cancelBands")); },
    stay3: function () { return viewDetail("stay3"); },
    aurora: function () { return viewDetail("aurora"); },
    selfaurora: function () {
      var h = head("selfaurora") + callout("selfaurora.warn");
      (D().selfaurora.sections || []).forEach(function (_, i) { h += section("selfaurora.sections." + i); });
      if (editing) h += '<div class="ed-row">' + add("selfaurora.sections", "section", "섹션 추가") + "</div>";
      return h;
    },
    car: function () { return viewDetail("car", breakdownBlock("car.breakdown")); },
    picks: viewPicks,
    eat: viewEat,
    map: viewMap,
    info: function () { return viewInfo("info"); },
    infolife: function () { return viewInfo("infolife"); }
  };

  /* =========================================================
     렌더 · 라우터
     ========================================================= */
  var tabsEl = document.querySelector("#tabs .tabs-inner");
  // 메인 "일정·핵심 정보" 탭: 오로라 색 북극성(큰 별 + 작은 별) 아이콘, 뒤에 얇은 구분선
  var HOME_IC = '<svg class="home-ic" viewBox="3.5 1.7 14.5 16.4" aria-hidden="true">' +
    '<defs><linearGradient id="homeG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4fd6a2"/><stop offset="1" stop-color="#8b7bf0"/></linearGradient></defs>' +
    '<path d="M10 1.8c.5 4.3 1.9 5.9 6.4 6.6-4.5.7-5.9 2.3-6.4 6.6-.5-4.3-1.9-5.9-6.4-6.6 4.5-.7 5.9-2.3 6.4-6.6z" fill="url(#homeG)"/>' +
    '<path d="M15.6 13.2c.2 1.6.7 2.2 2.3 2.4-1.6.2-2.1.8-2.3 2.4-.2-1.6-.7-2.2-2.3-2.4 1.6-.2 2.1-.8 2.3-2.4z" fill="url(#homeG)" opacity=".75"/>' +
    '</svg>';
  function renderTabs() {
    var info = D().info;
    tabsEl.innerHTML = TABS.map(function (t) {
      var home = t.id === "home";
      var badge = t.id === "guide" && info && info.draft ? '<span class="tab-badge">작성 중</span>' : "";
      return '<a role="tab" href="#' + (t.subs ? t.subs[0] : t.id) + '" data-tab="' + t.id + '"' + (home ? ' class="tab-home"' : "") + ">" +
        (home ? HOME_IC : "") + esc(t.label) + badge + "</a>" + (home ? '<span class="tab-sep" aria-hidden="true"></span>' : "");
    }).join("");
  }
  renderTabs();

  // 묶음 탭 안의 작은 전환 버튼 (숙소 1·2·3 / 가볼 곳 · 식당)
  function subNav(id) {
    var g = TABS.filter(function (t) { return t.id === groupOf(id) && t.subs; })[0];
    if (!g) return "";
    var stays = D().stays || [];
    return '<nav class="subnav" aria-label="' + esc(g.label) + '">' + g.subs.map(function (s) {
      var st = stays.filter(function (x) { return x.tab === s; })[0];
      var lab = st ? '<b>' + esc(st.dates.replace(/\s/g, "")) + "</b><small>" + esc(st.label) + "</small>" : "<b>" + esc(SUB_LABEL[s]) + "</b>";
      return '<a href="#' + s + '"' + (s === id ? ' class="on" aria-current="page"' : "") + ">" + lab + "</a>";
    }).join("") + "</nav>";
  }
  var mapOpen = false, mapJump = false;
  function current() {
    var id = (location.hash || "#home").slice(1);
    if (id === "map") {   // 지도는 메인 탭 안으로 옮김 → 지도 칸을 펼쳐서 보여줌
      mapOpen = true; mapJump = true;
      try { history.replaceState(null, "", "#home"); } catch (e) { /* 무시 */ }
      return "home";
    }
    if (TAB_ALIAS[id]) { id = TAB_ALIAS[id]; try { history.replaceState(null, "", "#" + id); } catch (e) { /* 무시 */ } }
    return VIEWS[id] ? id : "home";
  }
  /* ---------- 접히는 상단 ----------
     사진은 페이지와 함께 스크롤되고, 스크롤 위치(0 → 접히는 거리)에 맞춰 여기서 직접 그린다.
     - 제목: 위로 떠오르며 작아지고, 흐려지면서 오로라 빛깔로 물들어 사라짐
     - 사진은 점점 어두워지고, 오로라는 화면에 머물며 따라 내려옴
     - 다 접히면 오로라 빛 작은 제목 줄 + 탭이 맨 위에 남음
     흐림(blur)은 무거워서 아이패드·앱 안 브라우저·움직임 줄이기 설정에서는 뺀다 */
  var heroEl = document.getElementById("hero");
  var barEl = document.getElementById("topbar");
  var H = {
    inner: heroEl.querySelector(".hero-inner"),
    ghost: null,
    glow: heroEl.querySelector(".hero-glow"),
    shade: heroEl.querySelector(".hero-shade"),
    aurora: heroEl.querySelector(".aurora"),
    mini: barEl.querySelector(".mini")
  };
  var MINI = 48;          // 접혔을 때 남는 작은 제목 줄
  var collapseY = 0;
  var ticking = false;
  var scrollTimer = null;
  var lastP = -1;
  var HV = (document.documentElement.className.match(/\bhv-([abcd])\b/) || [])[1] || ""; // 상단 시안 비교용
  var REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var LITE = REDUCED || ENV_LITE();
  function ENV_LITE() {
    var ua = navigator.userAgent || "";
    var ipad = /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    var inApp = /KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|FB_IAB|Line\/|DaumApps|everytimeApp|; wv\)/i.test(ua);
    return ipad || inApp;
  }
  // 흐린 제목 사본: 흐림은 한 번만 그려 두고, 스크롤 중에는 선명한 제목과 투명도만 맞바꾼다
  // (흐림 값을 매번 바꾸면 Safari 가 글자를 계속 다시 그려 버벅인다)
  if (!LITE && !HV) {
    H.ghost = document.createElement("div");
    H.ghost.className = "hero-inner hero-ghost";
    H.ghost.setAttribute("aria-hidden", "true");
    H.inner.parentNode.insertBefore(H.ghost, H.inner.nextSibling);
  }
  function syncGhost() {
    if (!H.ghost) return;
    H.ghost.innerHTML = H.inner.innerHTML;
    H.ghost.querySelectorAll("*").forEach(function (el) {
      el.removeAttribute("id"); el.removeAttribute("contenteditable"); el.removeAttribute("tabindex");
      el.classList.remove("ed");
    });
  }
  // 구간별 직선 보간: stops = [[진행도, 값], ...]
  function seg(p, stops) {
    if (p <= stops[0][0]) return stops[0][1];
    for (var i = 1; i < stops.length; i++) {
      if (p <= stops[i][0]) {
        var a = stops[i - 1], b = stops[i];
        return a[1] + (b[1] - a[1]) * (p - a[0]) / (b[0] - a[0]);
      }
    }
    return stops[stops.length - 1][1];
  }
  function paintHero(p) {
    if (HV) return; // 시안은 스크롤 계산 효과 없음 (작은 제목 줄은 CSS 클래스로)
    p = Math.round(p * 1000) / 1000;
    if (p === lastP) return;
    lastP = p;
    // 위치·크기는 건드리지 않는다: 스크립트는 스크롤보다 한 박자 늦어서 움직임을 넣으면 덕덕 끊겨 보인다.
    // 움직임은 스크롤 그대로(브라우저가 부드럽게 처리), 여기서는 투명도만 바꾼다.
    if (H.ghost) {
      H.inner.style.opacity = seg(p, [[0.25, 1], [0.75, 0]]).toFixed(3);
      H.ghost.style.opacity = seg(p, [[0.2, 0], [0.6, 0.85], [0.8, 0.7], [1, 0]]).toFixed(3);
    } else {
      H.inner.style.opacity = seg(p, [[0.45, 1], [0.8, 0.7], [1, 0]]).toFixed(3);
    }
    H.glow.style.opacity = seg(p, [[0, 0], [0.4, 0.35], [0.75, 0.95], [1, 1]]).toFixed(3);
    H.shade.style.opacity = (0.92 * p).toFixed(3);
    H.aurora.style.opacity = (1 - 0.45 * p).toFixed(3);
    H.mini.style.opacity = seg(p, [[0.65, 0], [1, 1]]).toFixed(3);
  }
  function layoutTop() {
    collapseY = Math.max(heroEl.offsetHeight - MINI, 0);
    lastP = -1;
    onScroll();
  }
  function onScroll() {
    ticking = false;
    var y = window.scrollY;
    paintHero(collapseY ? Math.min(Math.max(y / collapseY, 0), 1) : 1);
    var on = y >= collapseY - (HV ? 30 : 1);
    if (barEl.classList.contains("stuck") !== on) barEl.classList.toggle("stuck", on);
  }
  window.addEventListener("scroll", function () {
    // 스크롤하는 동안만 오로라 흔들림을 멈춘다 (클래스는 스크롤 시작·끝에 한 번씩만 바뀜)
    if (!scrollTimer) document.documentElement.classList.add("scrolling");
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(function () { scrollTimer = null; document.documentElement.classList.remove("scrolling"); }, 180);
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener("resize", layoutTop);
  layoutTop();
  document.getElementById("heroCue").addEventListener("click", function (e) {
    e.preventDefault();
    window.scrollTo({ top: collapseY, behavior: "smooth" });
  });


  /* ---------- 상단 날씨 · 오로라 카드 ----------
     위치는 GPS가 아니라 날짜로: 그날 묵는 숙소 근처 (체크인 날 15시에 바뀜)
     데이터: /api/wx (MET Norway 예보 + NOAA Kp), 30분마다 새로. 못 받으면 마지막 값 */
  var WX_PLACES = [
    { until: Date.UTC(2026, 11, 28, 14), name: "트롬쇠 시내", at: [69.6715, 18.9654], yr: "https://www.yr.no/en/forecast/daily-table/1-305409/Norway/Troms/Troms%C3%B8/Troms%C3%B8" },
    { until: Date.UTC(2026, 11, 30, 14), name: "Kvaløya 캐빈", at: [69.6209, 18.2857], yr: "https://www.yr.no/en/forecast/daily-table/69.621,18.286" },
    { until: Infinity, name: "공항 쪽 (MOXY)", at: [69.6812, 18.9225], yr: "https://www.yr.no/en/forecast/daily-table/69.681,18.923" }
  ];
  function wxPlace(now) { for (var i = 0; i < WX_PLACES.length; i++) if (now < WX_PLACES[i].until) return WX_PLACES[i]; return WX_PLACES[0]; }
  var SYM = [
    [/thunder/, "⛈", "뇌우"], [/heavysnow/, "🌨", "폭설"], [/lightsnow/, "🌨", "약한 눈"], [/snow/, "🌨", "눈"],
    [/sleet/, "🌨", "진눈깨비"], [/heavyrain/, "🌧", "강한 비"], [/lightrain/, "🌧", "약한 비"], [/rain/, "🌧", "비"],
    [/fog/, "🌫", "안개"], [/partlycloudy/, "⛅", "구름 조금"], [/cloudy/, "☁️", "흐림"], [/fair/, "🌤", "대체로 맑음"], [/clearsky/, "☀️", "맑음"]
  ];
  function symInfo(code) {
    code = code || "";
    for (var i = 0; i < SYM.length; i++) if (SYM[i][0].test(code)) {
      var ic = SYM[i][1], dark = /night|polartwilight/.test(code);
      if (dark && /clearsky|fair/.test(code)) ic = "🌙";
      return { ic: ic, label: SYM[i][2] + (/showers/.test(code) ? " (소나기)" : "") };
    }
    return { ic: "", label: "" };
  }
  // 체감온도 (풍속냉각, 10°C 이하 · 바람 있을 때)
  function feels(t, ms) {
    var v = ms * 3.6;
    if (t > 10 || v < 4.8) return t;
    return 13.12 + 0.6215 * t - 11.37 * Math.pow(v, 0.16) + 0.3965 * t * Math.pow(v, 0.16);
  }
  // 해 고도 (도) — 극야에도 '밝은 시간'(시민박명, -6° 위)을 계산
  function sunElev(ms, lat, lon) {
    var rad = Math.PI / 180, d = ms / 864e5 - 10957.5;
    var g = (357.529 + 0.98560028 * d) * rad, q = 280.459 + 0.98564736 * d;
    var L = (q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * rad, e = (23.439 - 0.00000036 * d) * rad;
    var ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), dec = Math.asin(Math.sin(e) * Math.sin(L));
    var gmst = (18.697374558 + 24.06570982441908 * d) % 24;
    var ha = (gmst * 15 + lon) * rad - ra;
    return Math.asin(Math.sin(lat * rad) * Math.sin(dec) + Math.cos(lat * rad) * Math.cos(dec) * Math.cos(ha)) / rad;
  }
  function osloHM(ms) { var d = new Date(ms + 3600e3); return pad2(d.getUTCHours()) + ":" + pad2(d.getUTCMinutes()); }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function daylight(now, at) {
    var o = new Date(now + 3600e3), day0 = Date.UTC(o.getUTCFullYear(), o.getUTCMonth(), o.getUTCDate()) - 3600e3;
    var up = [], light = [];
    for (var m = 0; m <= 1440; m += 4) {
      var x = day0 + m * 6e4, el = sunElev(x, at[0], at[1]);
      if (el > -0.833) up.push(x);
      if (el > -6) light.push(x);
    }
    if (up.length > 5) return "해 " + osloHM(up[0]) + "–" + osloHM(up[up.length - 1]);
    if (light.length) return "극야 · 밝은 시간 " + osloHM(light[0]) + "–" + osloHM(light[light.length - 1]);
    return "극야 · 하루 종일 어두움";
  }
  function auroraChance(cloud, kp) {
    if (cloud != null && cloud >= 70) return { t: "낮음", why: "구름 많음", c: "low" };
    var clear = cloud == null ? 1 : cloud < 35 ? 2 : 1;
    var act = kp == null ? 1 : kp >= 4 ? 2 : kp >= 2 ? 1 : 0;
    var s = clear + act;
    return s >= 3 ? { t: "좋음", c: "good" } : s === 2 ? { t: "보통", c: "mid" } : { t: "낮음", c: "low" };
  }
  var WX_LAST = null;
  function renderWx(body, place, at) {
    if (body) WX_LAST = { body: body, place: place, at: at };
    var mw = document.getElementById("miniWx");
    if (mw && WX_LAST && WX_LAST.body.wx) { var ms = symInfo(WX_LAST.body.wx.symbol); mw.textContent = " · " + Math.round(WX_LAST.body.wx.t) + "° " + ms.label; }
    var el = document.getElementById("wxNow");
    if (!el || !WX_LAST) return;
    body = WX_LAST.body; place = WX_LAST.place; at = WX_LAST.at;
    var now = Date.now(), w = body.wx, k = body.kp, h = "", aur = "";
    // 한눈에: 기온 · 하늘 / 오로라 가능성 / 밝은 시간 — 숫자(Kp · 구름)는 눌러서 보는 상세 화면으로
    if (w) {
      var s = symInfo(w.symbol);
      h += '<a class="wxn-l" href="' + place.yr + '" target="_blank" rel="noopener"><b>' + s.ic + " " + Math.round(w.t) + "° " + esc(s.label) + '</b><span class="wxn-m"> 체감 ' + Math.round(feels(w.t, w.wind)) + "°</span></a>";
    }
    if (k || (w && w.nightCloud != null)) {
      var kv = k ? (k.tonight != null ? k.tonight : k.now) : null;
      var ch = auroraChance(w ? w.nightCloud : null, kv);
      aur = '<a href="https://www.swpc.noaa.gov/products/aurora-30-minute-forecast" target="_blank" rel="noopener">오늘 밤 오로라 <b class="wx-c wx-' + ch.c + '">' + ch.t + "</b></a>";
    }
    // 두 줄: D-day(큰 숫자 + 작은 설명)와 높이를 맞춤
    var age = now - at, ago = age > 3600e3 ? " · " + (age > 864e5 ? Math.floor(age / 864e5) + "일" : Math.floor(age / 3600e3) + "시간") + " 전 정보" : "";
    h += '<p class="wxn-l wxn-2">' + (aur ? aur + '<span class="wxn-m"> · </span>' : "") + '<span class="wxn-m">' + esc(daylight(now, place.at).replace("극야 · ", "")) + ago + "</span></p>";
    el.innerHTML = h;
  }
  // 일정 카드: 날짜별 밤 오로라 (그 밤 묵는 숙소 기준 · 구름 예보 닿는 약 9일 전부터)
  function nightPlace(date) { var p = date.split("-"); return wxPlace(Date.UTC(+p[0], +p[1] - 1, +p[2], 17)); }
  // 오로라 보기 탭 맨 위: 밤별 관측 가능성 요약 (그 밤 숙소 기준 구름 + Kp)
  var PLACE_SHORT = { "트롬쇠 시내": "시내", "Kvaløya 캐빈": "캐빈", "공항 쪽 (MOXY)": "MOXY" };
  function auroraSummary() {
    if (editing) return "";
    var T = D(), now = Date.now(), rows = "";
    (T.days || []).forEach(function (d, i) {
      if (i === 0 || i === T.days.length - 1) return;
      var p = d.date.split("-"), n0 = Date.UTC(+p[0], +p[1] - 1, +p[2], 17);
      if (n0 + 8 * 3600e3 < now) return;
      var dt = new Date(n0), pl = nightPlace(d.date);
      rows += '<li class="as-col' + (d.date === todayStr() ? " today" : "") + '"><span class="as-d"><b>' + dt.getUTCDate() + "</b>" + WEEK[dt.getUTCDay()] + "</span>" +
        '<span class="as-p">' + (d.date === "2026-12-26" ? "투어" : esc(PLACE_SHORT[pl.name] || pl.name)) + "</span>" +
        '<span class="day-aur as-c" data-night="' + esc(d.date) + '" data-detail="1"></span></li>';
    });
    if (!rows) return "";
    return '<section class="aur-sum"><div class="as-h"><b>🌌 밤별 오로라 가능성</b><small>그 밤 숙소 기준 · 30분마다 갱신</small></div><ul>' + rows + "</ul>" +
      '<p class="as-note">가능성은 구름 + 오로라 활동(Kp, 3일 앞까지) 예보로 판단 · 먼 날은 자주 바뀌어요 · 판단은 <a href="https://www.yr.no" target="_blank" rel="noopener">yr.no</a> 구름 지도와 함께</p></section>';
  }
  function paintNights() {
    var els = document.querySelectorAll(".day-aur[data-night]");
    if (!els.length) return;
    var cache = store("tt-wxn") || {}, now = Date.now();
    els.forEach(function (el) {
      var date = el.getAttribute("data-night"), p = date.split("-");
      var night0 = Date.UTC(+p[0], +p[1] - 1, +p[2], 17);
      if (night0 + 8 * 3600e3 < now) { el.innerHTML = ""; return; }
      var c = cache[nightPlace(date).at.join(",")], n = c && (c.nights || []).filter(function (x) { return x.date === date; })[0];
      if (n) {
        var ch = auroraChance(n.cloud, n.kp);
        el.innerHTML = el.getAttribute("data-detail")
          ? '<b class="wx-c wx-' + ch.c + '">' + ch.t + "</b>" + (n.cloud != null ? '<span class="as-x">' + (n.cloud < 35 ? "☀️ 맑음" : n.cloud < 70 ? "⛅ 조금" : "☁️ 흐림") + "</span>" : "")
          : '🌌 오로라 <b class="wx-c wx-' + ch.c + '">' + ch.t + "</b>";
        el.title = (n.cloud != null ? "밤 구름 " + n.cloud + "%" : "") + (n.kp != null ? " · Kp " + Math.round(n.kp * 10) / 10 : "");
      } else if (night0 - now > 8 * 864e5) {
        var from = new Date(night0 - 8 * 864e5);
        el.innerHTML = '<span class="wxn-m">' + (el.getAttribute("data-detail") ? (from.getUTCMonth() + 1) + "/" + from.getUTCDate() + "~" : "🌌 오로라 예보 " + (from.getUTCMonth() + 1) + "/" + from.getUTCDate() + "부터") + "</span>";
      } else el.innerHTML = el.getAttribute("data-detail") ? '<span class="wxn-m">…</span>' : "";
    });
  }
  function saveNights(key, b) {
    if (!b || !b.nights) return;
    var c = store("tt-wxn") || {};
    c[key] = { at: b.at || Date.now(), nights: b.nights };
    store("tt-wxn", c);
  }
  var nightsBusy = {};
  function loadNights() {
    var T = D(), now = Date.now(), want = {}, c = store("tt-wxn") || {};
    (T.days || []).forEach(function (d, i) {
      if (i === 0 || i === T.days.length - 1) return;
      var p = d.date.split("-"), n0 = Date.UTC(+p[0], +p[1] - 1, +p[2], 17);
      if (n0 + 8 * 3600e3 < now || n0 - now > 11 * 864e5) return;
      var pl = nightPlace(d.date); want[pl.at.join(",")] = pl;
    });
    Object.keys(want).forEach(function (key) {
      if ((c[key] && now - c[key].at < 30 * 6e4) || nightsBusy[key]) return;
      nightsBusy[key] = true;
      fetch("/api/wx?lat=" + want[key].at[0] + "&lon=" + want[key].at[1], { credentials: "same-origin", cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (b) { saveNights(key, b); paintNights(); })
        .catch(function () {}).then(function () { nightsBusy[key] = false; });
    });
  }
  var wxBusy = false;
  function loadWx() {
    loadNights();
    var place = wxPlace(Date.now()), key = place.at.join(","), c = store("tt-wx");
    if (c && c.key === key) renderWx(c.body, place, c.at);
    if ((c && c.key === key && Date.now() - c.at < 30 * 6e4) || wxBusy || !window.fetch) return;
    wxBusy = true;
    fetch("/api/wx?lat=" + place.at[0] + "&lon=" + place.at[1], { credentials: "same-origin", cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (b) {
        if (!b || (!b.wx && !b.kp)) return;
        store("tt-wx", { key: key, at: b.at || Date.now(), body: b });
        saveNights(key, b);
        renderWx(b, place, b.at || Date.now());
      })
      .catch(function () {})
      .then(function () { wxBusy = false; paintNights(); loadNights(); });
  }
  function renderHero() {
    var T = D();
    var meta = document.getElementById("heroMeta");
    meta.innerHTML = E("period", { plain: true });
    var cm = document.getElementById("coverMeta");
    if (cm) cm.textContent = meta.textContent;
    syncGhost();
  }
  function render(scroll) {
    var id = current();
    document.body.setAttribute("data-tab", id);
    var compact = id !== "home";
    if (document.body.classList.contains("compact-top") !== compact) { document.body.classList.toggle("compact-top", compact); layoutTop(); }
    document.body.classList.toggle("editing", editing);
    renderHero();
    var slide = swipeDir ? " slide-" + swipeDir : "";
    swipeDir = null;
    if (bigMap) { try { bigMap.remove(); } catch (e) { /* 무시 */ } bigMap = null; }
    app.innerHTML = '<div class="view view-' + id + slide + '">' + (id === "aurora" || id === "selfaurora" ? auroraSummary() : "") + subNav(id) + VIEWS[id]() + "</div>";
    renderWx();
    paintNights();
    var mf = document.getElementById("mapFold");
    if (mf && mapOpen) { mf.open = true; initBigMap(); }
    if (mf && mapJump) { mapJump = false; scroll = false; setTimeout(function () { window.scrollTo(0, mf.getBoundingClientRect().top + window.scrollY - 70); }, 0); }
    var sl = tabsEl.scrollLeft; renderTabs(); tabsEl.scrollLeft = sl;
    tabsEl.querySelectorAll("a").forEach(function (a) {
      var on = a.getAttribute("data-tab") === groupOf(id);
      a.classList.toggle("on", on);
      a.setAttribute("aria-selected", on ? "true" : "false");
      if (on) {
        var box = tabsEl.getBoundingClientRect(), r = a.getBoundingClientRect();
        if (r.left < box.left || r.right > box.right) tabsEl.scrollLeft += (r.left - box.left) - 16;
      }
    });
    wireMaps(app);
    renderBar();
    if (pendingFind) {
      // 다른 탭의 특정 제목으로 이동 (예: 식당 · 카페 › 연휴에 문 여는 곳)
      var want = pendingFind; pendingFind = null;
      var hit = [].slice.call(app.querySelectorAll("h2, h3, h4, .callout-h, .block-h, .fold-t")).filter(function (el) { return el.textContent.indexOf(want) >= 0; })[0];
      if (hit) {
        var top = hit.getBoundingClientRect().top + window.scrollY - (document.getElementById("topbar") ? document.getElementById("topbar").offsetHeight : 0) - 16;
        var de = document.documentElement, pv = de.style.scrollBehavior;
        de.style.scrollBehavior = "auto"; window.scrollTo({ top: top, left: 0, behavior: "instant" }); de.style.scrollBehavior = pv;
        hit.classList.add("flash"); setTimeout(function () { hit.classList.remove("flash"); }, 1600);
        return;
      }
    }
    if (scroll) {
      // 탭을 바꾸면 그 탭의 맨 위(접힌 상단 바로 아래)에서 시작
      // 새 탭은 맨 위에서 바로 시작 — 부드러운 스크롤 애니메이션 없이 순간 이동
      if (window.scrollY > collapseY || HV === "b") {
        var html = document.documentElement, prev = html.style.scrollBehavior;
        html.style.scrollBehavior = "auto";
        window.scrollTo({ top: collapseY, left: 0, behavior: "instant" });
        html.style.scrollBehavior = prev;
      }
    }
  }
  var pendingFind = null;
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a.tablink[data-find]");
    if (a && !editing) pendingFind = a.getAttribute("data-find");
  });
  window.addEventListener("hashchange", function () { render(true); });

  /* ---------- 좌우 스와이프로 탭 이동 (터치 기기) ----------
     - 옆으로 60px 이상, 세로보다 1.5배 이상 옆으로 움직였을 때만
     - 화면 가장자리(뒤로 가기 제스처), 지도·탭 바·편집 중에는 동작 안 함 */
  var swipeDir = null;
  var sw = null;
  var EDGE = 24, MIN_DX = 60;
  app.addEventListener("touchstart", function (e) {
    sw = null;
    if (editing || e.touches.length !== 1) return;
    var t = e.touches[0];
    if (t.clientX < EDGE || t.clientX > window.innerWidth - EDGE) return;
    if (e.target.closest("details.map, iframe, .leaflet-container, .ed, input, select, textarea, .modal, .history")) return;
    sw = { x: t.clientX, y: t.clientY, dir: null };
  }, { passive: true });
  app.addEventListener("touchmove", function (e) {
    if (!sw || sw.dir) return;
    var t = e.touches[0], dx = t.clientX - sw.x, dy = t.clientY - sw.y;
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
    sw.dir = Math.abs(dx) > Math.abs(dy) * 1.5 ? "h" : "v";
  }, { passive: true });
  app.addEventListener("touchend", function (e) {
    if (!sw || sw.dir !== "h") { sw = null; return; }
    var t = e.changedTouches[0], dx = t.clientX - sw.x, dy = t.clientY - sw.y;
    sw = null;
    if (Math.abs(dx) < MIN_DX || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    var idx = FLAT.findIndex(function (x) { return x.id === current(); });
    var next = idx + (dx < 0 ? 1 : -1);
    if (next < 0 || next >= FLAT.length) return;   // 처음·마지막 탭에서는 그대로
    swipeDir = dx < 0 ? "next" : "prev";
    location.hash = FLAT[next].id;
  }, { passive: true });

  /* =========================================================
     편집: 입력 · 추가 · 삭제
     ========================================================= */
  function markDirty() { dirty = true; renderBar(); }

  document.addEventListener("input", function (e) {
    var el = e.target.closest && e.target.closest(".ed");
    if (!el || !editing) return;
    var kind = el.getAttribute("data-kind"), txt = el.textContent.replace(/ /g, " ");
    var val = txt;
    if (kind === "md") {
      val = toMd(el);
    } else if (kind === "num") {
      var cleaned = txt.replace(/[^\d.\-]/g, "");
      val = cleaned === "" ? null : Number(cleaned);
      if (cleaned !== "" && isNaN(val)) return;
    } else if (kind === "dt") {
      val = inputToIso(txt);
      el.classList.toggle("ed-bad", !val);
      if (!val) return; // 형식이 맞을 때만 반영
    }
    setPath(WORK, el.getAttribute("data-p"), val);
    markDirty();
  });
  // 굵은 글씨가 섞인 편집 칸 → **굵게** 표기로
  function toMd(el) {
    function walk(node) {
      var out = "";
      node.childNodes.forEach(function (n) {
        if (n.nodeType === 3) { out += n.nodeValue; return; }
        if (n.nodeType !== 1) return;
        if (n.tagName === "BR") { out += " "; return; }
        var inner = walk(n);
        var fw = n.style && n.style.fontWeight;
        var bold = n.tagName === "B" || n.tagName === "STRONG" || fw === "bold" || Number(fw) >= 600;
        out += bold && inner.trim() ? "**" + inner + "**" : inner;
      });
      return out;
    }
    return walk(el).replace(/\u00a0/g, " ").replace(/\*\*\*\*/g, "").replace(/\*\*(\s*)\*\*/g, "$1");
  }
  // B 버튼: 굵게 가능한 칸에 커서가 있을 때만 켜진다
  var boldReady = false;
  document.addEventListener("focusin", function (e) {
    var on = !!(editing && e.target.closest && e.target.closest('.ed[data-kind="md"]'));
    if (on !== boldReady) { boldReady = on; syncBold(); }
  });
  document.addEventListener("focusout", function () {
    setTimeout(function () {
      var a = document.activeElement;
      var on = !!(editing && a && a.closest && a.closest('.ed[data-kind="md"]'));
      if (on !== boldReady) { boldReady = on; syncBold(); }
    }, 0);
  });
  function syncBold() {
    var b = bar.querySelector('[data-act="bold"]');
    if (b) b.disabled = !boldReady;
  }

  // 편집 칸에서 Enter = 줄바꿈 대신 다음 칸으로
  document.addEventListener("keydown", function (e) {
    var el = e.target.closest && e.target.closest(".ed");
    if (!el || e.key !== "Enter" || e.isComposing) return;
    e.preventDefault();
    el.blur();
  });
  // 붙여넣기는 글자만
  document.addEventListener("paste", function (e) {
    var el = e.target.closest && e.target.closest(".ed");
    if (!el) return;
    e.preventDefault();
    var t = (e.clipboardData || window.clipboardData).getData("text").replace(/\s*\n\s*/g, " ");
    document.execCommand("insertText", false, t);
  });

  app.addEventListener("change", function (e) {
    var t = e.target;
    if (t.matches(".checks input[type=checkbox]") && !editing) {
      var s = store("tt-check") || {};
      s[t.getAttribute("data-id")] = t.checked;
      store("tt-check", s);
    }
    if (t.matches(".ed-select") && editing) {
      setPath(WORK, t.getAttribute("data-p"), t.value);
      markDirty();
      render(false);
    }
  });

  app.addEventListener("click", function (e) {
    var b = e.target.closest(".copy");
    if (b) {
      var v = b.getAttribute("data-copy");
      if (navigator.clipboard) navigator.clipboard.writeText(v).then(function () {
        b.textContent = "복사됨"; setTimeout(function () { b.textContent = "복사"; }, 1400);
      }, function () {});
      return;
    }
    if (!editing) return;
    var addBtn = e.target.closest(".ed-add");
    if (addBtn) {
      e.preventDefault();
      var p = addBtn.getAttribute("data-add");
      var arr = getPath(WORK, p);
      if (!Array.isArray(arr)) { arr = []; setPath(WORK, p, arr); }
      arr.push(TPL[addBtn.getAttribute("data-tpl")]());
      markDirty();
      render(false);
      var eds = app.querySelectorAll('.ed[data-p^="' + p + "." + (arr.length - 1) + '"]');
      if (eds.length) focusEnd(eds[eds.length - 1]);
      return;
    }
    var delBtn = e.target.closest(".ed-del");
    if (delBtn) {
      e.preventDefault();
      var dp = delBtn.getAttribute("data-del");
      var ks = dp.split("."), idx = Number(ks.pop());
      getPath(WORK, ks.join(".")).splice(idx, 1);
      // 실 지출: 항목을 다 지우면 그 원본(캡쳐 · 텍스트)도 함께 삭제
      var sm = dp.match(/^spend\.entries\.(\d+)\.items\.\d+$/);
      if (sm && !WORK.spend.entries[Number(sm[1])].items.length) WORK.spend.entries.splice(Number(sm[1]), 1);
      markDirty();
      render(false);
      toast("삭제했어요 · 저장 전이면 「취소」로 되돌릴 수 있어요");
    }
  });
  function focusEnd(el) {
    el.focus();
    try {
      var r = document.createRange(); r.selectNodeContents(el);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
    } catch (e) { /* ignore */ }
  }

  window.addEventListener("beforeunload", function (e) {
    if (editing && dirty) { e.preventDefault(); e.returnValue = ""; }
  });

  /* =========================================================
     편집 바 · 대화상자 · 서버 통신
     ========================================================= */
  var bar = document.createElement("div");
  bar.className = "edit-bar";
  document.body.appendChild(bar);

  function renderBar() {
    if (!editing) {
      bar.innerHTML = "";   // 편집 버튼은 페이지 맨 아래(footer)에 있다
      return;
    }
    bar.innerHTML = '<div class="bar-in"><span class="bar-state ' + (dirty ? "dirty" : "") + '">' +
      (dirty ? "저장 안 된 변경 있음" : "편집 중 · 글자를 눌러 수정") + "</span>" +
      '<button type="button" class="bold-btn" data-act="bold" title="굵게 (글자를 선택한 뒤)"' + (boldReady ? "" : " disabled") + '><b>B</b></button>' +
      '<button type="button" data-act="history">이력</button>' +
      '<button type="button" data-act="cancel">취소</button>' +
      '<button type="button" class="primary" data-act="save"' + (dirty ? "" : " disabled") + ">저장</button></div>";
  }

  document.getElementById("footEdit").addEventListener("click", function () { if (!editing) startEdit(); });

  // B 버튼을 눌러도 편집 칸의 선택이 풀리지 않게
  bar.addEventListener("pointerdown", function (e) {
    if (e.target.closest('[data-act="bold"]')) e.preventDefault();
  });
  bar.addEventListener("mousedown", function (e) {
    if (e.target.closest('[data-act="bold"]')) e.preventDefault();
  });

  bar.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-act]");
    if (!b) return;
    var act = b.getAttribute("data-act");
    if (act === "edit") startEdit();
    if (act === "cancel") cancelEdit();
    if (act === "save") save(false);
    if (act === "history") openHistory();
    if (act === "bold") {
      var a = document.activeElement;
      if (!a || !a.closest || !a.closest('.ed[data-kind="md"]')) return toast("굵게 할 글자를 먼저 선택해 주세요");
      try { document.execCommand("styleWithCSS", false, false); } catch (err) { /* 무시 */ }
      document.execCommand("bold", false, null);
      a.dispatchEvent(new Event("input", { bubbles: true }));
    }
  });

  function api(method, url, body) {
    return fetch(url, {
      method: method,
      headers: body ? { "Content-Type": "application/json" } : {},
      body: body ? JSON.stringify(body) : undefined,
      credentials: "same-origin",
      cache: "no-store"
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { j._status = r.status; return j; });
    });
  }

  function toast(msg) {
    var t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add("out"); }, 2200);
    setTimeout(function () { t.remove(); }, 2700);
  }

  // 간단한 대화상자: buttons = [{label, value, primary}]
  function dialog(title, bodyHtml, buttons) {
    return new Promise(function (resolve) {
      var wrap = document.createElement("div");
      wrap.className = "modal";
      wrap.innerHTML = '<div class="modal-box" role="dialog" aria-modal="true"><h3>' + esc(title) + "</h3>" +
        '<div class="modal-body">' + bodyHtml + '</div><div class="modal-btns">' +
        buttons.map(function (b, i) { return '<button type="button" data-i="' + i + '" class="' + (b.primary ? "primary" : "") + '">' + esc(b.label) + "</button>"; }).join("") +
        "</div></div>";
      document.body.appendChild(wrap);
      function close(v) { wrap.remove(); resolve(v); }
      wrap.addEventListener("click", function (e) {
        if (e.target === wrap) return close(null);
        var btn = e.target.closest("button[data-i]");
        if (btn) {
          var b = buttons[Number(btn.getAttribute("data-i"))];
          if (b.value === "__form") {
            var data = {};
            wrap.querySelectorAll("input[name], textarea[name]").forEach(function (i) { data[i.name] = i.value; });
            return close(data);
          }
          close(b.value);
        }
      });
      wrap.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && e.target.matches("input")) {
          e.preventDefault();
          var p = wrap.querySelector("button.primary"); if (p) p.click();
        }
      });
      var first = wrap.querySelector("input"); if (first) setTimeout(function () { first.focus(); }, 30);
      wrap.__resolve = close;
      dialog.last = wrap;
    });
  }

  function startEdit() {
    api("GET", "/api/edit").then(function (s) {
      if (s._status !== 200) return dialog("편집할 수 없어요", "<p>서버에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.</p>", [{ label: "닫기", value: null, primary: true }]);
      if (!s.storage) return dialog("저장소 연결이 필요해요", "<p>Vercel 프로젝트 → <b>Storage → Create → Blob</b>으로 저장소를 만들고 이 프로젝트에 연결한 뒤 다시 배포해 주세요.</p>", [{ label: "닫기", value: null, primary: true }]);
      if (!s.configured) return dialog("편집 비밀번호가 설정되지 않았어요", "<p>Vercel 프로젝트 → <b>Settings → Environment Variables</b>에 <code>EDIT_PASSWORD</code>를 추가하고 다시 배포해 주세요.</p>", [{ label: "닫기", value: null, primary: true }]);
      if (s.canEdit) return enterEdit();
      return askEditLogin();
    }).catch(function () {
      dialog("편집할 수 없어요", "<p>네트워크를 확인해 주세요.</p>", [{ label: "닫기", value: null, primary: true }]);
    });
  }

  function askEditLogin(errMsg) {
    var savedName = store("tt-name") || "";
    return dialog("편집 모드",
      (errMsg ? '<p class="modal-err">' + esc(errMsg) + "</p>" : "") +
      '<label class="field"><span>편집 비밀번호</span><input name="pw" type="password" autocomplete="off" inputmode="text"></label>' +
      '<label class="field"><span>이름 <em>(변경 이력에 표시)</em></span><input name="name" type="text" maxlength="20" value="' + esc(savedName) + '" placeholder="예: 승민"></label>',
      [{ label: "취소", value: null }, { label: "편집 시작", value: "__form", primary: true }]
    ).then(function (f) {
      if (!f) return;
      store("tt-name", f.name || "");
      return api("POST", "/api/edit", { pw: f.pw, name: f.name }).then(function (r) {
        if (r._status === 200) return enterEdit();
        return askEditLogin(r._status === 401 ? "비밀번호가 맞지 않아요" : "다시 시도해 주세요");
      });
    });
  }

  function enterEdit() {
    // 다른 사람이 그 사이 고쳤을 수 있으니 최신 내용으로 시작
    return loadLatest(true).then(function () {
      WORK = clone(DOC);
      if (!WORK.spend) WORK.spend = { rate: null, entries: [] };
      editing = true;
      dirty = false;
      render(false);
      toast("편집 모드 · 글자를 눌러 고치고 「저장」");
    });
  }

  function cancelEdit() {
    var go = dirty
      ? dialog("변경 내용을 버릴까요?", "<p>저장하지 않은 수정은 사라져요.</p>", [{ label: "계속 편집", value: false }, { label: "버리기", value: true, primary: true }])
      : Promise.resolve(true);
    go.then(function (ok) {
      if (!ok) return;
      editing = false; dirty = false; WORK = null;
      render(false);
    });
  }

  function save(force) {
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    var bad = app.querySelector(".ed-bad");
    if (bad) {
      bad.scrollIntoView({ block: "center" });
      return dialog("날짜 형식을 확인해 주세요", "<p>날짜는 <b>2026-12-25 17:30</b> 형식으로 입력해 주세요.</p>", [{ label: "확인", value: null, primary: true }]);
    }
    var body = { doc: WORK, base: VERSION, force: !!force };
    if (!VERSION) body.seed = DEFAULT;
    bar.querySelector(".primary") && (bar.querySelector(".primary").disabled = true);
    return api("PUT", "/api/data", body).then(function (r) {
      if (r._status === 200) {
        DOC = clone(WORK); VERSION = r.version;
        editing = false; dirty = false; WORK = null;
        render(false);
        toast("저장했어요");
        return;
      }
      renderBar();
      if (r._status === 409) {
        var who = (r.meta && r.meta.editor) || "다른 사람";
        var when = r.meta && r.meta.at ? new Date(r.meta.at).toLocaleString("ko-KR", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "";
        return dialog("먼저 저장된 내용이 있어요",
          "<p><b>" + esc(who) + "</b>님이 " + esc(when) + "에 먼저 저장했어요.</p><p>덮어쓰면 그 수정은 사라져요. 단, 변경 이력에는 남아서 나중에 되돌릴 수 있어요.</p>",
          [{ label: "계속 편집", value: "stay" }, { label: "최신 내용 불러오기", value: "reload" }, { label: "내 수정으로 덮어쓰기", value: "force", primary: true }]
        ).then(function (v) {
          if (v === "force") return save(true);
          if (v === "reload") { dirty = false; return enterEdit(); }
        });
      }
      if (r._status === 403) return askEditLogin("편집 로그인이 만료됐어요. 다시 입력해 주세요");
      return dialog("저장하지 못했어요", "<p>잠시 후 다시 시도해 주세요." + (r.detail ? "<br><small>" + esc(r.detail) + "</small>" : "") + "</p>", [{ label: "확인", value: null, primary: true }]);
    }).catch(function () {
      renderBar();
      dialog("저장하지 못했어요", "<p>네트워크를 확인하고 다시 저장해 주세요. 수정 내용은 화면에 그대로 있어요.</p>", [{ label: "확인", value: null, primary: true }]);
    });
  }

  function openHistory() {
    api("GET", "/api/history").then(function (r) {
      if (r._status !== 200) return dialog("이력을 불러오지 못했어요", "<p>잠시 후 다시 시도해 주세요.</p>", [{ label: "닫기", value: null, primary: true }]);
      if (!r.items.length) return dialog("변경 이력", "<p>아직 저장된 이력이 없어요. 처음 저장하면 원본(data.js)과 함께 기록돼요.</p>", [{ label: "닫기", value: null, primary: true }]);
      var rows = r.items.map(function (it, i) {
        var when = new Date(Number(it.id)).toLocaleString("ko-KR", { timeZone: "Asia/Seoul", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" });
        return '<li><div><b>' + esc(when) + "</b> · " + esc(it.editor || "") + (it.note ? '<br><small>' + esc(it.note) + "</small>" : "") + "</div>" +
          (i === 0 ? '<span class="cur">현재</span>' : '<button type="button" class="restore" data-id="' + esc(it.id) + '">되돌리기</button>') + "</li>";
      }).join("");
      var p = dialog("변경 이력", '<ul class="history">' + rows + "</ul>" +
        (dirty ? '<p class="modal-err">되돌리면 지금 저장 안 된 수정은 사라져요.</p>' : ""), [{ label: "닫기", value: null, primary: true }]);
      var modal = dialog.last;
      modal.addEventListener("click", function (e) {
        var btn = e.target.closest(".restore");
        if (!btn) return;
        btn.disabled = true; btn.textContent = "되돌리는 중…";
        api("POST", "/api/history", { restore: btn.getAttribute("data-id") }).then(function (res) {
          if (res._status !== 200) { btn.textContent = "실패"; return; }
          DOC = res.doc; VERSION = res.version; WORK = clone(DOC); dirty = false;
          modal.__resolve(null);
          render(false);
          toast("이전 버전으로 되돌렸어요");
        });
      });
      return p;
    });
  }

  /* =========================================================
     시작: 서버에 저장된 최신 내용 불러오기
     ========================================================= */
  /* ---------- 이미 저장된 내용에 코드 쪽 문구 변경 반영 ----------
     편집으로 바꾼 값은 건드리지 않고, 원래 문구 그대로인 곳만 바꾼다. */
  var PATCHES = [{ id: "2026-11-24-content", ops: [
    { p: "stays.0.name", from: "전망 좋은 모던 아파트", to: "Tromsø 시내에서 약간 떨어진 주택" },
    { p: "stay1.title", from: "전망 좋은 모던 아파트", to: "Tromsø 시내에서 약간 떨어진 주택" },
    { p: "stay1.facts.3.s", from: "1인 ₩745,885", to: "1인 ₩745,885 · 12/16 결제 예정" },
    { p: "cost.items.0.status", from: "", to: "due" },
    { p: "cost.items.0.due", from: undefined, to: "12/16" },
    { p: "cost.items.4.status", from: "tbd", to: "self" },
    { p: "checklist.6.text", from: "MOXY 예약 정보(예약번호·비용) 페이지에 추가", to: "MOXY 각자 개별 예약 확인" },
    { p: "stay3.facts.2", fromK: "추가 예정", to: { k: "예약", v: "개별 예약", s: "각자 예약 · 각자 결제" } },
    { p: "stay3.facts.3", fromK: "추가 예정", to: { k: "총 비용", v: "각자 결제", muted: true, s: "공동 비용 합계에서 제외" } },
    { p: "stay3.warn", fromTitle: "예약 확정", to: { title: "개별 예약", tone: "info", items: ["3번째 숙소는 **MOXY로 확정 · 각자 개별 예약**", "공항 바로 옆이라 12/30 렌터카 반납 후 이동, 1/1 출국이 편해요"] } },
    { p: "stay2.warn", fromTitle: "체크인 준비물", to: null, moveToSection: { h: "체크인 안내", list: ["파손 보증(가승인)용 **신용카드 지참** — Visa / Mastercard / Eurocard (퇴실 시 이상 없으면 해제)", "첫날 **22:00 전 도착** 및 리셉션 연락"] } },
    { addDeadline: { at: "2026-12-16T12:00:00+09:00", title: "Airbnb 숙박비 결제 예정", tab: "stay1", dateOnly: true } }
  ]}, { id: "2026-11-24-info", ops: [
    { p: "info.draft", from: true, to: false },
    { p: "info.title", from: "현지 정보", to: "추가 정보" },
    { p: "info.notice", from: undefined, to: "확인하면서 계속 업데이트 합니다" }
  ]}, { id: "2026-11-25-stay1-host", ops: [
    { p: "stay1.facts.0.s", from: "셀프 체크인 · 열쇠 보관함", to: "셀프 체크인 · 열쇠 보관함 · 15:00로 앞당기기 요청 중" },
    { p: "stay1.warn", fromTitle: "챙겨야 할 것", to: {"title": "알아 둘 것", "items": ["건조기 · 에어컨 없음", "일산화탄소 경보기 설치 여부 정보 없음 (화재경보기 · 구급상자는 있음)"]} },
    { addSection: { p: "stay1.sections", item: {"h": "호스트 확인 (11/25)", "list": ["수건 · 비누 · 휴지 · 차 · 커피 등 **기본 물품 모두 있음** — 숙소 페이지에 잘못 적혀 있었다고 호스트가 확인", "체크인 **15:00로 앞당기기 요청** — 해 보겠다고 함, 최종 확인은 날짜가 다가오면 호스트가 회신 (그즈음 다시 연락)"]} } },
    { p: "checklist.3", fromText: "Airbnb용 수건 · 세면도구 · 화장지 챙기기 (제공 안 됨)", to: {"id": "earlycheckin", "text": "Airbnb 15:00 조기 체크인 최종 확인 (날짜 다가오면 호스트 회신)"} },
    { editDayItem: { date: "2026-12-25", from: "**Airbnb 셀프 체크인** (열쇠 보관함) · Dramsvegen 167", to: "**Airbnb 셀프 체크인** (열쇠 보관함) · Dramsvegen 167 · 15:00로 앞당기기 요청 중" } }
  ]}, { id: "2026-11-25-daylight", ops: [
    { addDayItem: { date: "2026-12-28", after: "Airbnb 체크아웃", item: {"text": "☀️ 밝은 시간 약 09:30–14:00 · 경치를 보려면 **10시 전후 출발** (체크아웃을 앞당기는 것도 방법)"} } },
    { addDayItem: { date: "2026-12-29", item: {"text": "☀️ 밝은 시간 약 09:30–14:00 · 밝을 때 경치를 보려면 **10시 전후 출발**"} } }
  ]}, { id: "2026-11-25-shops", ops: [
    { p: "info.sections.0", fromH: "첫날 먹을거리", to: {"h": "첫날 먹을거리 · 연휴 마트", "list": ["아래 영업시간은 **2025년 공식 사이트 정보 기준** — 2026년 시간은 출발 전 다시 확인", "**12/25(금) 문 여는 마트는 사실상 Joker Storgatbakken 1곳** · Storgata 132 (시내 북쪽 끝) · 12/25·12/26 **10:00–23:00**", "숙소 옆 **Joker Dramsveien** (Dramsvegen 153) · 12/24 09:00–15:00 · **12/25 휴무** · 12/26(토) 10:00부터 다시 영업", "물·커피·샌드위치 정도는 공항→숙소 길목 **Circle K Breivika** (Terminalgata 24, 주유소 편의점) · 평소 24시간, 연휴 시간은 따로 안내 없음 (+47 77 67 58 80)", "**12/25(금) ~ 12/27(일) 마트 맥주 판매 불가** (공휴일·일요일) · 주류점(Vinmonopolet)도 휴무 → 현지 주류 구매는 **12/28(월)부터**, 필요하면 출국 전 면세점에서", "12/25 저녁은 문 연 식당이 적으니 미리 확인하거나, 첫 끼 간단한 먹을거리를 챙겨가는 걸 추천"], "maps": [{"label": "Joker Storgatbakken · 12/25 영업", "q": "Joker Storgatbakken, Storgata 132, 9008 Tromsø", "open": "https://maps.google.com/?cid=18336980429892421008"}, {"label": "Joker Dramsveien · 숙소 옆", "q": "Joker Dramsveien, Dramsvegen 153, 9010 Tromsø"}, {"label": "Circle K Breivika · 24시간", "q": "Circle K Breivika, Terminalgata 24, 9019 Tromsø", "open": "https://maps.google.com/?cid=11121943950085116745"}]} },
    { p: "info.warn.items.3", from: "공휴일에는 마트에서 맥주도 팔지 않아요 · 상점은 대부분 **12/28(월)**부터 정상 영업", to: "**12/25 ~ 12/27**(공휴일·일요일)에는 마트에서 맥주도 팔지 않아요 · 상점은 대부분 **12/28(월)**부터 정상 영업" }
  ]}, { id: "2026-11-26-stay1-box", ops: [
    { p: "stay1.warn", fromTitle: "알아 둘 것", to: {"title": "호스트 확인 (11/25)", "tone": "info", "items": ["수건 · 비누 · 휴지 · 차 · 커피 등 **기본 물품 모두 있음** — 숙소 페이지에 잘못 적혀 있었다고 호스트가 확인", "체크인 **15:00로 앞당기기 요청** — 해 보겠다고 함, 최종 확인은 날짜가 다가오면 호스트가 회신 (그즈음 다시 연락)"]} },
    { removeSection: { p: "stay1.sections", h: "호스트 확인 (11/25)" } }
  ]}, { id: "2026-11-26-host-msg", ops: [
    { addItems: { p: "stay1.warn", title: "호스트 확인 (11/25)", items: ["💬 **Asbjørn 답장 (원문)** — Hei, det skal vi prøve å få til! Vi kan avtale mer når det nærmer seg, da vi vet flere detaljer om når leiligheten blir klargjort for dere.", "💬 **번역** — 안녕하세요, 그렇게 되도록 해 볼게요! 날짜가 가까워져서 숙소를 언제 준비해 둘 수 있을지 더 자세히 알게 되면 그때 다시 이야기해요."] } }
  ]}, { id: "2026-11-26-breivikeidet", ops: [
    { addDayItem: { date: "2026-12-26", item: {"text": "🚗 드라이브 후보 (12/26 또는 12/27) — Breivikeidet 페리 선착장 왕복"} } },
    { addDayItem: { date: "2026-12-27", item: {"text": "🚗 드라이브 후보 (12/26 또는 12/27) — Breivikeidet 페리 선착장 왕복"} } },
    { addDayMap: { date: "2026-12-26", map: {"label": "드라이브 후보 · 숙소 → Breivikeidet 선착장 왕복", "stops": [{"name": "Dramsvegen 167 (숙소)", "at": "69.6715376,18.9654357"}, {"name": "Breivikeidet 페리 선착장", "at": "69.6699174,19.6500408"}, {"name": "Dramsvegen 167 (숙소)", "at": "69.6715376,18.9654357"}], "open": "https://www.google.com/maps/dir/Dramsvegen+167,+9010+Tromsø,+노르웨이/Breivikeidet+ferjekai,+Breivikeidveien,+9027+Ramfjordbotn,+노르웨이/Dramsvegen+167,+9010+Tromsø,+노르웨이/@69.6654682,18.6754026,9.6z/data=!4m20!4m19!1m5!1m1!1s0x45c4c442ec7852d3:0x9c383e720ebb8eb4!2m2!1d18.9654357!2d69.6715376!1m5!1m1!1s0x45c5207d619351b3:0x3d68ada88728004a!2m2!1d19.6500408!2d69.6699174!1m5!1m1!1s0x45c4c442ec7852d3:0x9c383e720ebb8eb4!2m2!1d18.9654357!2d69.6715376!3e0?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D", "openLabel": "구글맵에서 이 경로 열기"} } },
    { addDayMap: { date: "2026-12-27", map: {"label": "드라이브 후보 · 숙소 → Breivikeidet 선착장 왕복", "stops": [{"name": "Dramsvegen 167 (숙소)", "at": "69.6715376,18.9654357"}, {"name": "Breivikeidet 페리 선착장", "at": "69.6699174,19.6500408"}, {"name": "Dramsvegen 167 (숙소)", "at": "69.6715376,18.9654357"}], "open": "https://www.google.com/maps/dir/Dramsvegen+167,+9010+Tromsø,+노르웨이/Breivikeidet+ferjekai,+Breivikeidveien,+9027+Ramfjordbotn,+노르웨이/Dramsvegen+167,+9010+Tromsø,+노르웨이/@69.6654682,18.6754026,9.6z/data=!4m20!4m19!1m5!1m1!1s0x45c4c442ec7852d3:0x9c383e720ebb8eb4!2m2!1d18.9654357!2d69.6715376!1m5!1m1!1s0x45c5207d619351b3:0x3d68ada88728004a!2m2!1d19.6500408!2d69.6699174!1m5!1m1!1s0x45c4c442ec7852d3:0x9c383e720ebb8eb4!2m2!1d18.9654357!2d69.6715376!3e0?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D", "openLabel": "구글맵에서 이 경로 열기"} } }
  ]}, { id: "2026-11-26-drive-box", ops: [
    { removeDayStuff: { dates: ["2026-12-26", "2026-12-27"], itemText: "🚗 드라이브 후보 (12/26 또는 12/27) — Breivikeidet 페리 선착장 왕복", mapLabel: "드라이브 후보 · 숙소 → Breivikeidet 선착장 왕복" } }
  ]}, { id: "2026-11-26-stay1-img", ops: [
    { p: "stay1.images", from: undefined, to: [{"h": "호스트 안내", "src": "/assets/img/stay1-welcome.jpg", "alt": "호스트가 보낸 트롬쇠 안내 이미지 (버스 24번, 옷차림, 예약, 추천 장소, 약도)", "list": ["**버스 24번** 공항 ⇄ 숙소 ⇄ 시내 — 숙소가 노선 중간이라 공항·시내 오가기 가장 쉬움", "날씨가 빨리 바뀌니 **따뜻한 옷을 여러 겹**", "성수기엔 식당·일부 명소가 꽉 차요 — **2~5일 전 예약** 권장", "자연·오로라: Sydspissen · Prestvannet · Ersfjordbotn · Skulsvik / 문화: 북극 대성당(Ishavskatedralen) · 극지 박물관 · Polaria"]}] }
  ]}, { id: "2026-11-26-stay1-recs", ops: [
    { replaceListItem: { p: "stay1.images.0.list", from: "자연·오로라: Sydspissen · Prestvannet · Ersfjordbotn · Skulsvik / 문화: 북극 대성당(Ishavskatedralen) · 극지 박물관 · Polaria", to: ["**오로라·자연** Sydspissen — 트롬쇠 섬 남쪽 끝 바닷가, 시내 불빛에서 벗어나 섬 안에서 오로라 보기 좋은 곳", "**오로라·자연** Prestvannet — 섬 언덕 위 호수, 숙소에서 가까워 투어 없는 밤에 들르기 좋음", "**오로라·자연** Ersfjordbotn — 서쪽 섬 Kvaløya의 피오르 끝 마을 · 12/28 해안 드라이브 경로", "**오로라·자연** Skulsvik — 위치 확인 필요", "**문화** 북극 대성당 (Ishavskatedralen) — 다리 건너 삼각형 하얀 교회, 트롬쇠 대표 건물 · 12/27 시내 관광 후보", "**문화** 극지 박물관 (Polar Museum) — 북극 탐험·사냥의 역사", "**문화** Polaria — 북극 수족관 겸 체험관 · 물범, 얼음 조각이 쓰러진 듯한 건물"] } }
  ]}, { id: "2026-11-26-stay1-places", ops: [
    { recsToTable: { p: "stay1.images.0", remove: ["**오로라·자연** Sydspissen — 트롬쇠 섬 남쪽 끝 바닷가, 시내 불빛에서 벗어나 섬 안에서 오로라 보기 좋은 곳", "**오로라·자연** Prestvannet — 섬 언덕 위 호수, 숙소에서 가까워 투어 없는 밤에 들르기 좋음", "**오로라·자연** Ersfjordbotn — 서쪽 섬 Kvaløya의 피오르 끝 마을 · 12/28 해안 드라이브 경로", "**오로라·자연** Skulsvik — 위치 확인 필요", "**문화** 북극 대성당 (Ishavskatedralen) — 다리 건너 삼각형 하얀 교회, 트롬쇠 대표 건물 · 12/27 시내 관광 후보", "**문화** 극지 박물관 (Polar Museum) — 북극 탐험·사냥의 역사", "**문화** Polaria — 북극 수족관 겸 체험관 · 물범, 얼음 조각이 쓰러진 듯한 건물"], title: "현지 추천 장소", places: [{"cat": "오로라·자연", "name": "Sydspissen", "desc": "트롬쇠 섬 남쪽 끝 바닷가 · 시내 불빛에서 벗어나 섬 안에서 오로라 보기 좋은 곳"}, {"cat": "오로라·자연", "name": "Prestvannet", "desc": "섬 언덕 위 호수 · 숙소에서 가까워 투어 없는 밤에 들르기 좋음"}, {"cat": "오로라·자연", "name": "Ersfjordbotn", "desc": "서쪽 섬 Kvaløya의 피오르 끝 마을 · 12/28 해안 드라이브 경로"}, {"cat": "오로라·자연", "name": "Skulsvik", "desc": "위치 확인 필요"}, {"cat": "문화", "name": "북극 대성당", "sub": "Ishavskatedralen", "desc": "다리 건너 삼각형 하얀 교회, 트롬쇠 대표 건물 · 12/27 시내 관광 후보"}, {"cat": "문화", "name": "극지 박물관", "sub": "Polar Museum", "desc": "북극 탐험·사냥의 역사"}, {"cat": "문화", "name": "Polaria", "desc": "북극 수족관 겸 체험관 · 물범, 얼음 조각이 쓰러진 듯한 건물"}] } }
  ]}, { id: "2026-11-27-flight-prest-lauk", ops: [
    { setDayField: { date: "2026-12-24", key: "folds", value: [{"title": "✈️ 항공일정 (나승민) · Finnair", "warn": "**헬싱키 환승 1시간 30분** — 솅겐 입국심사까지 거쳐야 해서 빠듯해요. 내리면 바로 환승(Transfer) 안내를 따라 이동", "groups": [{"h": "출국 · 12/24 – 12/25 · 총 18시간 40분", "list": ["**AY042** 인천(ICN, T1) → 헬싱키(HEL) · 12/24(목) **23:00** → 12/25(금) **05:40** (13시간 40분)", "헬싱키 환승 **1시간 30분** (솅겐 입국심사)", "**AY541** 헬싱키(HEL) → 트롬쇠(TOS) · 12/25(금) **07:10** → **09:40** (3시간 30분) · 이코노미"]}, {"h": "귀국 · 1/1 – 1/2 · 총 18시간 0분", "list": ["**AY542** 트롬쇠(TOS) → 헬싱키(HEL) · 1/1(금) **10:25** → **14:40** (3시간 15분) · 이코노미", "헬싱키 환승 2시간 55분 (솅겐 출국심사)", "**AY041** 헬싱키(HEL) → 인천(ICN, T1) · 1/1(금) **17:35** → 1/2(토) **12:25** (11시간 50분)"]}]}] } },
    { addOption: { item: {"after": "2026-12-25", "title": "🚶 Prestvannet 호수 산책 · 트롬쇠 숙박 중 옵션 (12/25–28 · 12/30–1/1)", "tone": "info", "items": ["섬 중앙 언덕 위 호수 한 바퀴 **1.7km · 30~45분** · 난이도 쉬움 · 24시간 무료", "숙소 1(Dramsvegen 167)에서 차 **8분** · 도보 41분", "낮 **10:30 ~ 13:00** 설산·푸른 박명 산책 / 맑은 밤 **20:00 ~ 23:00** 가볍게 오로라 보기"], "maps": [{"label": "Prestvannet", "q": "Prestvannet, Langnesvegen 33, 9016 Tromsø", "open": "https://maps.google.com/?cid=135143847667223419"}], "folds": [{"title": "자세히 보기", "groups": [{"h": "코스 · 풍경", "list": ["대부분 평탄한 자갈·아스팔트 길 · 일부 구간은 경사가 있음", "자작나무 숲 사이로 본토 Tromsdalstinden 산 · Fjellheisen · 주변 섬 설산 조망", "섬 중앙 크로스컨트리 스키 트랙(Lysløypa Tromsøya) · 넓은 산책로와 연결"]}, {"h": "이동 · 주차", "list": ["시내 중심에서 도보 오르막 20~30분 · 버스 **28 · 40 · 42번**", "주차: Prestvannet parkering (Prestvannvegen 44 또는 Stalheimvegen 19) · Langnesvegen · 학생 기숙사 근처", "유료 구간은 **EasyPark** 또는 **Tromsø Parkering** 앱으로 결제"]}, {"h": "시간대 (12/25~27 기준)", "list": ["시민박명 09:31 ~ 13:57 · 가장 밝은 때 11:44 — 10:30~13:00이면 손전등 없이 설산·호수 감상·촬영", "투어 없는 맑은 밤에 차로 8분 올라가 오로라 — 섬 안에서도 주변 불빛이 적은 편"]}, {"h": "12월 주의사항", "list": ["다져진 눈·빙판이 많아 방한화 + **간이 아이젠** 권장", "산책로 일부만 조명 — 어두울 땐 **헤드랜턴 · 손전등** 필수", "스키 트랙·다른 산책로 갈림길이 많아요 — 한 바퀴만 돌 땐 계속 호수 쪽 길 유지", "**얼음 위 진입 금지** — 얼음이 고르지 않고 북쪽 배수구 쪽은 겨울 내내 얇을 수 있음 (시청 안전 표지 확인 전)", "현장에 카페·매점 없음 — 따뜻한 음료·간식 챙기기"]}]}]}, first: true } },
    { addDayItem: { date: "2026-12-28", after: "Kvaløya 해안 드라이브", item: {"text": "🛒 체크인 전 시내에서 **장보기** — 캐빈 주변에 식당·카페 없음"} } },
    { insertSections: { p: "stay2.sections", afterH: "체크인 안내", items: [{"h": "캐빈 구조 · 100㎡ 2층 목조 · 최대 6인", "list": ["**1층** 주방 · 거실 · 욕실(샤워·화장실) · 침실 1 (90cm 침대 1) · 현관 쪽 **장비 보관·건조실** — 눈 맞은 외투·방한화 말리기 좋음", "**2층** 침실 2 (90cm 침대 3개 방 + 2개 방) · 욕실 1 → 3명이 **방 하나씩** 사용 가능", "전통 통나무 단열 구조 + 에어컨·전기 난방 — 한겨울에도 따뜻함", "소유주(Hanna & Andreas Nilsen) 가족이 현장에 상주하는 작은 캐빈 단지 (총 6채) · 평점 4.8 / 후기 132건"]}, {"h": "준비할 것", "list": ["**12/28 체크인 전 트롬쇠 시내에서 장보기** — 걸어갈 수 있는 거리에 식당·카페가 전혀 없음", "**샴푸 · 바디워시 미제공** (손비누만) — 개인 세면도구 챙기기"]}, {"h": "숙소에서 즐길 거리", "list": ["**데크에서 오로라** — 전 객실 바다·피오르 전망, 도심 불빛이 없어 투어 없이 숙소에서 봤다는 후기가 많음", "**해변 프라이빗 사우나** — 투숙객 **1,995 NOK / 2시간** · 1~6인 단독 · 대형 목욕타월·가운·생수 포함", "💬 예열에 최소 2시간 걸려 **사전 예약 필수** — +47 77 65 60 80 · post@lauklines.no", "겨울 장비 대여 (스노슈즈 · 크로스컨트리 스키 · 킥슬레드 · 방한복) · 개썰매 · 순록썰매 · 빙어낚시 · 가이드 하이킹 예약 — 리셉션 문의", "캐빈 뒤편으로 바로 산책·하이킹 코스 연결"]}] } },
    { editChips: { p: "stay2.sections", h: "포함 사항", replace: { "수건": "수건 (1인 큰 것 1 + 작은 것 1)", "냉동고": "공용 대형 냉동고" }, add: ["무료 주차", "헤어드라이어", "화장지", "손비누", "공용 세탁기 · 건조기"] } },
    { appendList: { p: "stay2.sections", h: "이용 규칙", items: ["금연 · 반려동물 동반 불가 (알레르기 친화 객실)", "레이트 체크아웃은 가능할 때 유료로 문의"] } },
    { appendArr: { p: "stay2.refs", key: "href", items: [{"k": "캐빈 안내", "v": "Standard cabin", "href": "https://lauklines.no/en/general-information/standard-cabin/"}, {"k": "사우나", "v": "예약 안내", "href": "https://lauklines.no/en/activities/sauna/"}] } },
    { appendArr: { p: "stay2.contacts", items: ["+47 77 65 60 80"] } }
  ]}, { id: "2026-11-27-flight-ts", ops: [
    { foldReplace: { date: "2026-12-24", from: "**AY541** 헬싱키(HEL) → 트롬쇠(TOS) · 12/25(금) **07:10** → **09:40** (3시간 30분) · 이코노미", to: ["**AY541** 헬싱키(HEL) → 트롬쇠(TOS) · 12/25(금) **07:10** → **09:40** (3시간 30분)", "💬 로바니에미(핀란드) **기술 착륙 45분** 포함 — 08:40 착륙 · 09:25 출발 (같은 비행기, 보통 기내 대기)"] } },
    { foldReplace: { date: "2026-12-24", from: "**AY542** 트롬쇠(TOS) → 헬싱키(HEL) · 1/1(금) **10:25** → **14:40** (3시간 15분) · 이코노미", to: ["**AY542** 트롬쇠(TOS) → 헬싱키(HEL) · 1/1(금) **10:25** → **14:40** (3시간 15분)", "💬 로바니에미(핀란드) **기술 착륙 45분** 포함 — 12:30 착륙 · 13:15 출발 (같은 비행기, 보통 기내 대기)"] } },
    { optionEdit: { title: "🚶 Prestvannet 호수 산책 · 트롬쇠 숙박 중 옵션 (12/25–28 · 12/30–1/1)", set: { after: "end", title: "🚶 Prestvannet 호수 산책 · 트롬쇠 숙소에 있는 날 언제든 (12/25–28 · 12/30–1/1)" } } },
    { optionGroupRename: { title: "🚶 Prestvannet 호수 산책 · 트롬쇠 숙소에 있는 날 언제든 (12/25–28 · 12/30–1/1)", from: "시간대 (12/25~27 기준)", to: "시간대 (12월 말 기준)" } }
  ]}, { id: "2026-11-27-anytime", ops: [
    { optionEdit: { title: "🚗 드라이브 후보 · 12/26 또는 12/27", set: { title: "🚗 반나절 드라이브 · 트롬쇠 섬 숙박 중 (12/26 또는 12/27)", after: "end", folds: [{"title": "다른 코스 (시간이 남으면)", "groups": [{"h": "Kvaløya 쪽 — 캐빈(12/28–30)에서 가까움", "list": ["Tromvik · Rekvik · Kaldfjord · Hillesøy · Brensholmen · Kattfjordeidet"]}]}] } } },
    { optionEdit: { title: "🚶 Prestvannet 호수 산책 · 트롬쇠 숙소에 있는 날 언제든 (12/25–28 · 12/30–1/1)", set: { title: "🚶 가벼운 산책 · Prestvannet 호수 (트롬쇠 섬 숙박 중)" } } },
    { addOption: { item: {"after": "end", "title": "🏙 시내 관광 · 트롬쇠 섬 숙박 중", "tone": "info", "items": ["**Fjellheisen 케이블카 + 북극 대성당** — 다리 건너 같은 동네라 묶어 가기 좋음 · 전망은 밝은 시간(~14시)이나 블루아워", "날씨 궂은 날 실내: **Polar Museum** (약 1시간) · **Polaria** (1~2시간, 물범)", "저녁: **Mack Brewery · Ølhallen** · 항구 산책 (블루아워 사진)", "12/25·26 공휴일 · 12/27 일요일은 운영시간이 줄거나 휴무일 수 있어요 — 가기 전에 확인 (자세한 소개는 추천 탭)"]} } },
    { addOption: { item: {"after": "end", "title": "🌌 투어 없는 맑은 밤 · 직접 오로라 보기", "tone": "info", "items": ["**트롬쇠 섬 숙박 중** (12/25–28 · 12/30–31): Prestvannet (숙소 1에서 차 8분) · Sydspissen (섬 남쪽 끝 바닷가)", "**캐빈 숙박 중** (12/28–29): 숙소 데크에서 바로 — 도심 불빛이 없어 투어 없이 봤다는 후기가 많음", "오로라 예보보다 **맑은 하늘이 먼저** — 구름 없는 날, 북쪽 하늘이 트인 곳으로", "방한 완전무장 · 헤드랜턴 · 보조배터리 (추위에 휴대폰 배터리가 빨리 닳음)"]} } },
    { sortOptions: ["🏙 시내 관광 · 트롬쇠 섬 숙박 중", "🚗 반나절 드라이브 · 트롬쇠 섬 숙박 중 (12/26 또는 12/27)", "🌌 투어 없는 맑은 밤 · 직접 오로라 보기", "🚶 가벼운 산책 · Prestvannet 호수 (트롬쇠 섬 숙박 중)"] },
    { editDayItem: { date: "2026-12-26", from: "트롬쇠 시내 관광 · 경우에 따라 드라이브", to: "낮 자유 시간 — 아래 **숙박 중 언제든** 참고 (시내 관광 · 드라이브 · 산책)" } },
    { editDayItem: { date: "2026-12-27", from: "가벼운 시내 관광 — Fjellheisen 케이블카 · Arctic Cathedral · 항구 산책 · Mack Brewery", to: "오후 자유 시간 — 아래 **숙박 중 언제든** 참고" } }
  ]}, { id: "2026-11-27-anytime-dist", ops: [
    { optionEdit: { title: "🏙 시내 관광 · 트롬쇠 섬 숙박 중", set: { title: "🏙 시내 관광" } } },
    { optionEdit: { title: "🚗 반나절 드라이브 · 트롬쇠 섬 숙박 중 (12/26 또는 12/27)", set: { title: "🚗 반나절 드라이브 (12/26 또는 12/27 추천)" } } },
    { optionEdit: { title: "🚶 가벼운 산책 · Prestvannet 호수 (트롬쇠 섬 숙박 중)", set: { title: "🚶 가벼운 산책 · Prestvannet 호수" } } },
    { optionSet: { title: "🏙 시내 관광", key: "dist", value: [{"name": "Fjellheisen 케이블카", "at": [69.64096, 18.98724]}, {"name": "북극 대성당", "at": [69.6482, 18.9871]}, {"name": "Polar Museum", "at": [69.6522, 18.9633]}, {"name": "Polaria", "at": [69.6439, 18.9494]}, {"name": "Mack Brewery · Ølhallen", "at": [69.6463, 18.9548]}] } },
    { optionSet: { title: "🚗 반나절 드라이브 (12/26 또는 12/27 추천)", key: "dist", value: [{"name": "Breivikeidet 페리 선착장", "at": [69.6699174, 19.6500408]}] } },
    { optionSet: { title: "🌌 투어 없는 맑은 밤 · 직접 오로라 보기", key: "dist", value: [{"name": "Prestvannet", "at": [69.6594, 18.9359]}, {"name": "Sydspissen", "at": [69.6274, 18.9112]}] } },
    { optionSet: { title: "🚶 가벼운 산책 · Prestvannet 호수", key: "dist", value: [{"name": "Prestvannet", "at": [69.6594, 18.9359]}] } },
    { optionItemReplace: { from: "숙소 1(Dramsvegen 167)에서 차 **8분** · 도보 41분", to: "숙소 1에서 걸어가면 약 41분" } },
    { optionItemReplace: { from: "**트롬쇠 섬 숙박 중** (12/25–28 · 12/30–31): Prestvannet (숙소 1에서 차 8분) · Sydspissen (섬 남쪽 끝 바닷가)", to: "**트롬쇠 섬 숙박 중** (12/25–28 · 12/30–31): Prestvannet (섬 언덕 위 호수) · Sydspissen (섬 남쪽 끝 바닷가)" } },
    { editDayItem: { date: "2026-12-26", from: "낮 자유 시간 — 아래 **숙박 중 언제든** 참고 (시내 관광 · 드라이브 · 산책)", to: "낮 자유 시간 — 아래 **트롬쇠 섬에서 할 만한 것들** 참고 (시내 관광 · 드라이브 · 산책)" } },
    { editDayItem: { date: "2026-12-27", from: "오후 자유 시간 — 아래 **숙박 중 언제든** 참고", to: "오후 자유 시간 — 아래 **트롬쇠 섬에서 할 만한 것들** 참고", dropTab: true } },
    { sortOptions: ["🏙 시내 관광", "🚗 반나절 드라이브 (12/26 또는 12/27 추천)", "🌌 투어 없는 맑은 밤 · 직접 오로라 보기", "🚶 가벼운 산책 · Prestvannet 호수"] }
  ]}, { id: "2026-11-27-no-dist", ops: [
    { optionsCleanup: { dropKey: "dist", dropItem: "숙소 1에서 걸어가면 약 41분", dropFoldsTitlePrefix: "🚗", replace: { from: "투어 없는 맑은 밤에 차로 8분 올라가 오로라 — 섬 안에서도 주변 불빛이 적은 편", to: "투어 없는 맑은 밤에 가볍게 오로라 — 섬 안에서도 주변 불빛이 적은 편" } } }
  ]}, { id: "2026-11-27-cablecar-time", ops: [
    { optionItemSplice: { from: "**Fjellheisen 케이블카 + 북극 대성당** — 다리 건너 같은 동네라 묶어 가기 좋음 · 전망은 밝은 시간(~14시)이나 블루아워", to: ["**Fjellheisen 케이블카 + 북극 대성당** — 다리 건너 같은 동네라 묶어 가기 좋음", "💬 케이블카 추천 시간 **12:00 ~ 14:00** — 12~13시는 설산·피오르가 가장 선명 / 13~14시는 짙은 블루아워에 시내·다리 불빛까지"] } },
    { pickDesc: { name: "Fjellheisen 케이블카", from: "트롬쇠 최고의 전망. 낮 · 블루아워 모두 좋고 시내 전경을 한눈에.", to: "트롬쇠 최고의 전망. 추천 시간 12:00 ~ 14:00 — 12~13시 설산·피오르가 가장 선명, 13~14시 블루아워에 시내 불빛까지." } }
  ]}, { id: "2026-11-27-cablecar-fold", ops: [
    { optionSet: { title: "🏙 시내 관광", key: "folds", value: [{"title": "케이블카 · 대성당 자세히 보기", "groups": [{"h": "시간대 (12월 말 태양 고도)", "list": ["11:44 하루 중 가장 밝음 (약 -3°) — 11:30쯤 올라가도 충분", "12:00 약 -3.1° · 설산·피오르가 가장 선명", "13:00 약 -4.0° · 하늘이 짙은 파란색이 되는 블루아워 시작", "14:00 약 -6.2° · 박명 끝 — 이후엔 야경·오로라"]}, {"h": "이용 정보", "list": ["케이블카 매일 **09:00 ~ 00:00** 운행 · 정상까지 4~5분 (해발 421m)", "정상 카페 Fjellstua **09:00 ~ 23:30** — 커피 · 와플 · 따뜻한 식사", "공휴일(12/25·26) 운영시간은 출발 전 fjellheisen.no에서 확인"]}, {"h": "주차 · 가는 법", "list": ["공사 중이라 **승강장 앞 주차 불가** → 임시 무료 주차장 **Solstrandvegen 30** (도보 약 5분)", "버스 26번 · 시내에서 걸어서 약 45분"]}, {"h": "주의사항", "list": ["정상은 바람이 세고 추워요 — 방한복 · 장갑 · 모자", "흐리거나 눈이 오면 전망이 없고 강풍 땐 운행이 멈출 수 있어요 — 당일 날씨 보고 결정", "북극 대성당은 **12/24~26 · 12/31 · 1/1 관람 휴무**로 알려져 있어요 (오래된 정보일 수 있음 — 확인 필요)"]}]}] } }
  ]}, { id: "2026-11-28-moxy", ops: [
    { copyDefault: ["stay3.original", "stay3.facts", "stay3.sections"] }
  ]}, { id: "2026-11-28-moxy-taxi", ops: [
    { copyDefault: ["stay3.sections", "days.8.items"] },
    { appendArr: { p: "checklist", key: "id", items: [{ id: "taxi11", text: "**1/1 08:15 MOXY → 공항 택시 예약** (3명 + 캐리어) — 12/30 체크인 때 리셉션에 부탁" }] } }
  ]}, { id: "2026-11-28-nattmal", ops: [
    { addOption: { item: DEFAULT.options.filter(function (o) { return o.title.indexOf("Nattmålsfjellet") >= 0; })[0] } },
    { copyDefault: ["days.6.items"] }
  ]}, { id: "2026-11-29-flight-gregory", ops: [
    { appendArr: { p: "days.0.folds", key: "title", items: [DEFAULT.days[0].folds[1]] } }
  ]}, { id: "2026-11-29-nattmal-warn", ops: [
    { optionFromDefault: { title: "🥾 체크인 전 산책 · Nattmålsfjellet (297m)", keys: ["items", "folds"] } }
  ]}, { id: "2026-11-29-coast-road", ops: [
    { copyDefault: ["days.4.items", "days.4.folds"] }
  ]}, { id: "2026-11-29-xmas-box", ops: [
    { addOption: { first: true, item: DEFAULT.options.filter(function (o) { return o.title.indexOf("크리스마스 연휴") >= 0; })[0] } }
  ]}, { id: "2026-11-29-xmas-box-2", ops: [
    { optionFromDefault: { title: "🎄 크리스마스 연휴 (12/25–27) · 식사 · 장보기", keys: ["items"] } },
    { copyDefault: ["packing", "stay3.sections"] }
  ]}, { id: "2026-11-29-xmas-box-3", ops: [
    { optionFromDefault: { title: "🎄 크리스마스 연휴 (12/25–27) · 식사 · 장보기", keys: ["items"] } }
  ]}, { id: "2026-11-29-xmas-box-4", ops: [
    { optionFromDefault: { title: "🎄 크리스마스 연휴 (12/25–27) · 식사 · 장보기", keys: ["items", "folds"] } }
  ]}, { id: "2026-11-29-holiday-eat", ops: [
    { copyDefault: ["eat.holiday"] },
    { optionFromDefault: { title: "🎄 크리스마스 연휴 (12/25–27) · 식사 · 장보기", keys: ["folds"] } },
    { optionFromDefault: { title: "🥾 체크인 전 산책 · Nattmålsfjellet (297m)", keys: ["folds"] } }
  ]}, { id: "2026-11-29-holiday-eat-5", ops: [
    { copyDefault: ["eat.holiday"] }
  ]}, { id: "2026-11-29-moxy-coop-3", ops: [
    { copyDefault: ["stay3.sections"] }
  ]}, { id: "2026-11-29-airport-0800", ops: [
    { copyDefault: ["days.8.items", "stay3.sections"] },
    { listItemFromDefault: { p: "checklist", id: "taxi11" } }
  ]}, { id: "2026-11-29-linkify-1", ops: [
    { linkify: true }
  ]}, { id: "2026-11-29-parking-ev", ops: [
    { insertSections: { p: "info.sections", afterH: "겨울 운전 · 전기차", items: DEFAULT.info.sections.filter(function (x) { return /^(주차 · 시내|EasyPark 앱 쓰는 법|전기차 충전)/.test(x.h); }) } },
    { replaceStr: { contains: "쪽 충전소는 확인하지 못했어요", to: "Kvaløya 캐빈 충전 가능 여부는 캐빈에 문의 (post@lauklines.no) · 충전소는 아래 **전기차 충전** 참고" } },
    { linkify: true }
  ]}, { id: "2026-11-29-parking-fig", ops: [
    { sectionSet: { p: "info.sections", h: "주차 · 시내", key: "figure", value: { src: "/assets/img/parking-sign.svg", alt: "노르웨이 주차 표지판 읽는 법 예시", caption: "예시 그림 — 시간 · 요금은 장소마다 달라요" } } }
  ]}, { id: "2026-11-29-parking-signs-2", ops: [
    { sectionSet: { p: "info.sections", h: "주차 · 시내", key: "list", value: DEFAULT.info.sections.filter(function (x) { return x.h === "주차 · 시내"; })[0].list } }
  ]}, { id: "2026-11-29-stay1-area", ops: [
    { copyDefault: ["stay1.sections"] },
    { removePath: "stay1.images" },
    { addOption: { first: true, item: DEFAULT.options.filter(function (o) { return o.title.indexOf("숙소 호스트 추천") >= 0; })[0] } }
  ]}, { id: "2026-11-30-bus-taxi", ops: [
    { insertSections: { p: "info.sections", afterH: "전기차 충전 (Peugeot e-3008 · CCS2)", items: DEFAULT.info.sections.filter(function (x) { return x.h === "버스 (Svipper)" || x.h === "택시"; }) } }
  ]}, { id: "2026-11-27-eat-ai", ops: [
    { resetKey: "eat" }
  ]}, { id: "2026-12-18-aurora-routes", ops: [
    { insertSections: { p: "aurora.sections", afterH: "하차", items: DEFAULT.aurora.sections.filter(function (x) { return x.h === "흐린 날 관측 확률" || x.h === "오로라 헌팅 이동 경로 (편도)"; }) } },
    { insertSections: { p: "aurora.sections", afterH: "취소 · 환불", items: DEFAULT.aurora.sections.filter(function (x) { return x.h === "출발 전 취소 · 변경 판단"; }) } }
  ]}, { id: "2026-12-18-dec25-links", ops: [
    { copyDefault: ["days.1.folds"] }
  ].concat([["stay1", "마트 · 편의점"], ["info", "첫날 먹을거리 · 연휴 마트"]].reduce(function (ops, kh) {
    var src = (DEFAULT[kh[0]].sections || []).filter(function (x) { return x.h === kh[1]; })[0];
    if (src) ["list", "groups"].forEach(function (key) { if (src[key]) ops.push({ sectionSet: { p: kh[0] + ".sections", h: kh[1], key: key, value: src[key] } }); });
    return ops;
  }, [])) }, { id: "2026-12-18-coop-parking", ops: [
    { copyDefault: ["days.1.folds"] }
  ].concat([["stay1", "마트 · 편의점"], ["info", "첫날 먹을거리 · 연휴 마트"]].reduce(function (ops, kh) {
    var src = (DEFAULT[kh[0]].sections || []).filter(function (x) { return x.h === kh[1]; })[0];
    if (src) ["list", "groups"].forEach(function (key) { if (src[key]) ops.push({ sectionSet: { p: kh[0] + ".sections", h: kh[1], key: key, value: src[key] } }); });
    return ops;
  }, [])) }, { id: "2026-12-18-coop-prix", ops: [
    { copyDefault: ["days.1.folds", "info.warn", "eat.holiday"] },
    { optionFromDefault: { title: "🎄 크리스마스 연휴 (12/25–27) · 식사 · 장보기", keys: ["folds"] } }
  ].concat([["stay1", "마트 · 편의점"], ["info", "첫날 먹을거리 · 연휴 마트"]].reduce(function (ops, kh) {
    var src = (DEFAULT[kh[0]].sections || []).filter(function (x) { return x.h === kh[1]; })[0];
    if (src) ["list", "groups", "maps"].forEach(function (key) { if (src[key]) ops.push({ sectionSet: { p: kh[0] + ".sections", h: kh[1], key: key, value: src[key] } }); });
    return ops;
  }, [])) }, { id: "2026-12-18-dec25-summary", ops: [
    { copyDefault: ["days.1.folds"] }
  ]}, { id: "2026-12-18-checkin-15", ops: [
    { copyDefault: ["days.1.items", "stay1.facts", "stay1.warn"] },
    { replaceStr: { contains: "Airbnb 15:00 조기 체크인 최종 확인", to: "Airbnb 15:00 조기 체크인 — **확정 ✓** (12/18)" } },
    { optionFromDefault: { title: "🎄 크리스마스 연휴 (12/25–27) · 식사 · 장보기", keys: ["folds"] } }
  ]}, { id: "2026-12-18-holiday-official", ops: [
    { replaceStr: { contains: "12/31 새해 전야 오르간 콘서트로도 유명", to: "케이블카와 함께 묶기 좋음. 12/31 새해 전야 오르간 콘서트로도 유명 (2026년은 매진 ✓ · 12/31 11–16 개방)." } },
    { copyDefault: ["info.warn", "days.7.items", "selfaurora.sections"] },
    { optionFromDefault: { title: "🎄 크리스마스 연휴 (12/25–27) · 식사 · 장보기", keys: ["items", "folds"] } },
    { optionFromDefault: { title: "🏙 시내 관광", keys: ["items", "folds"] } }
  ].concat([["stay1", "마트 · 편의점"], ["stay3", "위치 · 이동"], ["stay3", "주변 · 12/31"], ["info", "첫날 먹을거리 · 연휴 마트"]].reduce(function (ops, kh) {
    var src = (DEFAULT[kh[0]].sections || []).filter(function (x) { return x.h === kh[1]; })[0];
    if (src) ["list", "groups", "maps"].forEach(function (key) { if (src[key]) ops.push({ sectionSet: { p: kh[0] + ".sections", h: kh[1], key: key, value: src[key] } }); });
    return ops;
  }, [])).concat([
    { copyDefault: ["eat.holiday"] },
    { sectionSet: { p: "car.sections", h: "영업소 운영시간", key: "list", value: DEFAULT.car.sections.filter(function (x) { return x.h === "영업소 운영시간"; })[0].list } },
    { sectionSet: { p: "info.sections", h: "12/31 새해맞이", key: "list", value: DEFAULT.info.sections.filter(function (x) { return x.h === "12/31 새해맞이"; })[0].list } },
    { sectionSet: { p: "info.sections", h: "버스 (Svipper)", key: "groups", value: DEFAULT.info.sections.filter(function (x) { return x.h === "버스 (Svipper)"; })[0].groups } },
    { appendArr: { p: "checklist", key: "id", items: DEFAULT.checklist.filter(function (x) { return x.id === "hertz1225"; }) } }
  ]) }, { id: "2026-12-18-section-groups", ops: [["stay1", "근처 식당 · 카페"], ["stay1", "마트 · 편의점"], ["stay3", "주변 · 12/31"], ["aurora", "오로라 헌팅 이동 경로 (편도)"], ["aurora", "연락 · 날씨 나쁠 때"], ["info", "첫날 먹을거리 · 연휴 마트"], ["info", "주차 · 시내"], ["info", "전기차 충전 (Peugeot e-3008 · CCS2)"], ["info", "버스 (Svipper)"], ["info", "택시"]].reduce(function (ops, kh) {
    var src = (DEFAULT[kh[0]].sections || []).filter(function (x) { return x.h === kh[1]; })[0];
    if (src) ["list", "groups"].forEach(function (key) { ops.push({ sectionSet: { p: kh[0] + ".sections", h: kh[1], key: key, value: src[key] } }); });
    return ops;
  }, []) }, { id: "2026-12-18-prestvannet-groups", ops: [
    { copyDefault: ["selfaurora.sections"] }
  ]}, { id: "2026-12-18-home-slim", ops: [
    { copyDefault: ["selfaurora.sections"] },
    { optionFromDefault: { title: "🌌 투어 없는 맑은 밤 · 직접 오로라 보기", keys: ["items"] } },
    { optionFromDefault: { title: "🚶 가벼운 산책 · Prestvannet 호수", keys: ["items", "maps", "folds"] } },
    { optionFromDefault: { title: "🏙 시내 관광", keys: ["items", "folds"] } }
  ]}, { id: "2026-12-18-winter-roads", ops: [
    { insertSections: { p: "info.sections", afterH: "겨울 운전 · 전기차", items: DEFAULT.info.sections.filter(function (x) { return x.cards; }) } },
    { copyDefault: ["days.4.folds"] }
  ]}, { id: "2026-12-18-selfaurora", ops: [
    { copyDefault: ["selfaurora"] },
    { optionFromDefault: { title: "🌌 투어 없는 맑은 밤 · 직접 오로라 보기", keys: ["items"] } }
  ]}, { id: "2026-12-18-aurora-contact", ops: [
    { insertSections: { p: "aurora.sections", afterH: "출발 전 취소 · 변경 판단", items: DEFAULT.aurora.sections.filter(function (x) { return x.h === "연락 · 날씨 나쁠 때"; }) } }
  ]}, { id: "2026-12-18-fjellheisen", ops: [
    { optionFromDefault: { title: "🏙 시내 관광", keys: ["items", "folds"] } }
  ]}, { id: "2026-12-18-aurora-huntmap-warn", ops: [
    { sectionSet: { p: "aurora.sections", h: "오로라 헌팅 이동 경로 (편도)", key: "huntMap", value: DEFAULT.aurora.sections.filter(function (x) { return x.huntMap; })[0].huntMap } }
  ]}, { id: "2026-12-18-aurora-huntmap", ops: [
    { sectionSet: { p: "aurora.sections", h: "오로라 헌팅 이동 경로 (편도)", key: "huntMap", value: DEFAULT.aurora.sections.filter(function (x) { return x.huntMap; })[0].huntMap } },
    { sectionSet: { p: "aurora.sections", h: "오로라 헌팅 이동 경로 (편도)", key: "maps", value: null } }
  ]}, { id: "2026-12-18-aurora-pickle-embed", ops: [
    { sectionSet: { p: "aurora.sections", h: "오로라 헌팅 이동 경로 (편도)", key: "list", value: DEFAULT.aurora.sections.filter(function (x) { return x.h === "오로라 헌팅 이동 경로 (편도)"; })[0].list } },
    { sectionSet: { p: "aurora.sections", h: "오로라 헌팅 이동 경로 (편도)", key: "embed", value: DEFAULT.aurora.sections.filter(function (x) { return x.h === "오로라 헌팅 이동 경로 (편도)"; })[0].embed } }
  ]}, { id: "2026-12-18-aurora-pickle", ops: [
    { sectionSet: { p: "aurora.sections", h: "오로라 헌팅 이동 경로 (편도)", key: "list", value: DEFAULT.aurora.sections.filter(function (x) { return x.h === "오로라 헌팅 이동 경로 (편도)"; })[0].list } }
  ]}, { id: "2026-12-24-final-check-b", ops: [
    { copyDefault: ["days.1.items", "days.1.folds", "eat.holiday", "car.facts"] },
    { listItemFromDefault: { p: "checklist", id: "flight" } },
    { listItemFromDefault: { p: "checklist", id: "hertz1225" } }
  ].concat(["영업소 운영시간", "유의사항"].map(function (h) {
    var src = (DEFAULT.car.sections || []).filter(function (x) { return x.h === h; })[0];
    return { sectionSet: { p: "car.sections", h: h, key: "list", value: src.list } };
  })) }, { id: "2026-12-24-car-ev", ops: [
    { insertSections: { p: "car.sections", afterH: "영업소 운영시간", items: DEFAULT.car.sections.filter(function (x) { return /^(12\/25 수령 동선|차량 앞 현장 체크|반납 · 배터리)/.test(x.h); }) } },
    { sectionSet: { p: "info.sections", h: "전기차 충전 (Peugeot e-3008 · CCS2)", key: "groups", value: DEFAULT.info.sections.filter(function (x) { return x.h === "전기차 충전 (Peugeot e-3008 · CCS2)"; })[0].groups } }
  ]}, { id: "2026-12-24-holiday-groups", ops: [
    { copyDefault: ["eat.holiday"] }
  ]}, { id: "2026-12-25-aurora-included", ops: [
    { sectionSet: { p: "aurora.sections", h: "포함 사항", key: "groups", value: DEFAULT.aurora.sections.filter(function (x) { return x.h === "포함 사항"; })[0].groups } },
    { sectionSet: { p: "aurora.sections", h: "하차", key: "list", value: DEFAULT.aurora.sections.filter(function (x) { return x.h === "하차"; })[0].list } },
    { insertSections: { p: "aurora.sections", afterH: "하차", items: DEFAULT.aurora.sections.filter(function (x) { return x.h === "옷차림 · 당일 준비"; }) } }
  ]}];
  function migrate(doc) {
    // 새로 생긴 큰 항목(예: 현지 정보)은 저장본에 없으면 기본값을 붙인다
    Object.keys(DEFAULT).forEach(function (k) { if (k !== "_patches" && !(k in doc)) doc[k] = clone(DEFAULT[k]); });
    doc._patches = doc._patches || [];
    PATCHES.forEach(function (patch) {
      if (doc._patches.indexOf(patch.id) >= 0) return;
      patch.ops.forEach(function (op) {
        try {
          if (op.linkify) { linkifyDoc(doc); return; }
          if (op.removePath) {
            var rk = op.removePath.split("."), last = rk.pop(), par = getPath(doc, rk.join("."));
            if (par && typeof par === "object") delete par[last];
            return;
          }
          if (op.sectionSet) {
            (getPath(doc, op.sectionSet.p) || []).forEach(function (x) { if (x && x.h === op.sectionSet.h) x[op.sectionSet.key] = clone(op.sectionSet.value); });
            return;
          }
          if (op.replaceStr) {
            (function walk(v) {
              var hit = function (x) { return typeof x === "string" && x.indexOf(op.replaceStr.contains) >= 0; };
              if (Array.isArray(v)) v.forEach(function (x, i) { if (hit(x)) v[i] = op.replaceStr.to; else walk(x); });
              else if (v && typeof v === "object") Object.keys(v).forEach(function (k) { if (hit(v[k])) v[k] = op.replaceStr.to; else walk(v[k]); });
            })(doc);
            return;
          }
          if (op.listItemFromDefault) {
            var lp = op.listItemFromDefault, cur = getPath(doc, lp.p), def = getPath(DEFAULT, lp.p);
            var di = def && def.filter(function (x) { return x.id === lp.id; })[0];
            (cur || []).forEach(function (x, k) { if (x && x.id === lp.id && di) cur[k] = clone(di); });
            return;
          }
          if (op.copyDefault) {
            op.copyDefault.forEach(function (path) {
              var ks = path.split("."), src = DEFAULT, dst = doc;
              for (var i = 0; i < ks.length - 1; i++) { src = src && src[ks[i]]; dst = dst && dst[ks[i]]; }
              if (src && dst && src[ks[ks.length - 1]] !== undefined) dst[ks[ks.length - 1]] = clone(src[ks[ks.length - 1]]);
            });
            return;
          }
          if (op.resetKey) { doc[op.resetKey] = clone(DEFAULT[op.resetKey]); return; }
          if (op.addDeadline) {
            if (!doc.deadlines.some(function (d) { return d.title === op.addDeadline.title; })) doc.deadlines.unshift(clone(op.addDeadline));
            return;
          }
          if (op.foldReplace) {
            var fr = op.foldReplace;
            (doc.days || []).forEach(function (x) {
              if (x.date !== fr.date) return;
              (x.folds || []).forEach(function (f) { (f.groups || []).forEach(function (g) {
                var k = (g.list || []).indexOf(fr.from);
                if (k >= 0) Array.prototype.splice.apply(g.list, [k, 1].concat(clone(fr.to)));
              }); });
            });
            return;
          }
          if (op.optionEdit) {
            var oe = op.optionEdit, os = doc.options || [];
            var dup = oe.set.title && os.some(function (o) { return o && o.title === oe.set.title; });
            for (var oi2 = os.length - 1; oi2 >= 0; oi2--) {
              if (!os[oi2] || os[oi2].title !== oe.title) continue;
              if (dup) os.splice(oi2, 1); // 같은 내용이 이미 새 제목으로 있으면 옛것은 지운다
              else Object.keys(oe.set).forEach(function (k) { os[oi2][k] = oe.set[k]; });
            }
            return;
          }
          if (op.optionsCleanup) {
            var oc = op.optionsCleanup;
            (doc.options || []).forEach(function (o) {
              if (!o) return;
              delete o[oc.dropKey];
              if (o.items) o.items = o.items.filter(function (t) { return t !== oc.dropItem; });
              if (o.title && o.title.indexOf(oc.dropFoldsTitlePrefix) === 0) delete o.folds;
              (o.folds || []).forEach(function (f) { (f.groups || []).forEach(function (g) {
                g.list = (g.list || []).map(function (t) { return t === oc.replace.from ? oc.replace.to : t; });
              }); });
            });
            return;
          }
          if (op.optionFromDefault) {
            var od = DEFAULT.options.filter(function (o) { return o.title === op.optionFromDefault.title; })[0];
            (doc.options || []).forEach(function (o) {
              if (o && od && o.title === od.title) op.optionFromDefault.keys.forEach(function (k) { o[k] = clone(od[k]); });
            });
            return;
          }
          if (op.optionSet) {
            (doc.options || []).forEach(function (o) { if (o && o.title === op.optionSet.title && o[op.optionSet.key] == null) o[op.optionSet.key] = clone(op.optionSet.value); });
            return;
          }
          if (op.optionItemSplice) {
            (doc.options || []).forEach(function (o) {
              var k = o && o.items ? o.items.indexOf(op.optionItemSplice.from) : -1;
              if (k >= 0) Array.prototype.splice.apply(o.items, [k, 1].concat(clone(op.optionItemSplice.to)));
            });
            return;
          }
          if (op.pickDesc) {
            ((doc.picks || {}).groups || []).forEach(function (g) { (g.items || []).forEach(function (it) {
              if (it.name === op.pickDesc.name && it.desc === op.pickDesc.from) it.desc = op.pickDesc.to;
            }); });
            return;
          }
          if (op.optionItemReplace) {
            (doc.options || []).forEach(function (o) { if (o && o.items) o.items = o.items.map(function (t) { return t === op.optionItemReplace.from ? op.optionItemReplace.to : t; }); });
            return;
          }
          if (op.sortOptions) {
            var ord = op.sortOptions;
            (doc.options || []).sort(function (a, b) {
              var ia = ord.indexOf(a && a.title), ib = ord.indexOf(b && b.title);
              return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
            });
            return;
          }
          if (op.optionGroupRename) {
            (doc.options || []).forEach(function (o) { if (o && o.title === op.optionGroupRename.title) (o.folds || []).forEach(function (f) { (f.groups || []).forEach(function (g) { if (g.h === op.optionGroupRename.from) g.h = op.optionGroupRename.to; }); }); });
            return;
          }
          if (op.setDayField) {
            var sd = (doc.days || []).filter(function (x) { return x.date === op.setDayField.date; })[0];
            if (sd && sd[op.setDayField.key] == null) sd[op.setDayField.key] = clone(op.setDayField.value);
            return;
          }
          if (op.addOption) {
            doc.options = doc.options || [];
            if (!doc.options.some(function (o) { return o && o.title === op.addOption.item.title; })) doc.options[op.addOption.first ? "unshift" : "push"](clone(op.addOption.item));
            return;
          }
          if (op.insertSections) {
            var isl = getPath(doc, op.insertSections.p);
            if (!isl) return;
            var at = isl.length;
            isl.forEach(function (x, k) { if (x && x.h === op.insertSections.afterH) at = k + 1; });
            op.insertSections.items.forEach(function (it) {
              if (!isl.some(function (x) { return x && x.h === it.h; })) isl.splice(at++, 0, clone(it));
            });
            return;
          }
          if (op.editChips) {
            var ecs = (getPath(doc, op.editChips.p) || []).filter(function (x) { return x && x.h === op.editChips.h && x.chips; })[0];
            if (!ecs) return;
            ecs.chips = ecs.chips.map(function (c) { return op.editChips.replace[c] || c; });
            op.editChips.add.forEach(function (c) { if (ecs.chips.indexOf(c) < 0) ecs.chips.push(c); });
            return;
          }
          if (op.appendList) {
            var als = (getPath(doc, op.appendList.p) || []).filter(function (x) { return x && x.h === op.appendList.h && x.list; })[0];
            if (als) op.appendList.items.forEach(function (t) { if (als.list.indexOf(t) < 0) als.list.push(t); });
            return;
          }
          if (op.appendArr) {
            var aa = getPath(doc, op.appendArr.p);
            if (!aa) return;
            op.appendArr.items.forEach(function (it) {
              var k = op.appendArr.key;
              if (!aa.some(function (x) { return k ? x && x[k] === it[k] : x === it; })) aa.push(clone(it));
            });
            return;
          }
          if (op.recsToTable) {
            var rt = op.recsToTable, g = getPath(doc, rt.p);
            if (!g || g.places) return;
            if (g.list) g.list = g.list.filter(function (t) { return rt.remove.indexOf(t) < 0; });
            g.placesTitle = rt.title; g.places = clone(rt.places);
            return;
          }
          if (op.replaceListItem) {
            var rli = op.replaceListItem, arr = getPath(doc, rli.p);
            if (!arr) return;
            var k = arr.indexOf(rli.from);
            if (k >= 0) Array.prototype.splice.apply(arr, [k, 1].concat(clone(rli.to)));
            return;
          }
          if (op.removeDayStuff) {
            var rs = op.removeDayStuff;
            (doc.days || []).forEach(function (x) {
              if (rs.dates.indexOf(x.date) < 0) return;
              if (x.items) x.items = x.items.filter(function (it) { return it.text !== rs.itemText; });
              if (x.maps) { x.maps = x.maps.filter(function (m) { return m && m.label !== rs.mapLabel; }); if (!x.maps.length) delete x.maps; }
            });
            return;
          }
          if (op.addDayMap) {
            var dm = (doc.days || []).filter(function (x) { return x.date === op.addDayMap.date; })[0];
            if (!dm) return;
            dm.maps = dm.maps || [];
            if (!dm.maps.some(function (m) { return m && m.label === op.addDayMap.map.label; })) dm.maps.push(clone(op.addDayMap.map));
            return;
          }
          if (op.addItems) {
            var box = getPath(doc, op.addItems.p);
            if (box && box.title === op.addItems.title && box.items) op.addItems.items.forEach(function (t) { if (box.items.indexOf(t) < 0) box.items.push(t); });
            return;
          }
          if (op.removeSection) {
            var rl = getPath(doc, op.removeSection.p);
            if (rl) for (var ri = rl.length - 1; ri >= 0; ri--) if (rl[ri] && rl[ri].h === op.removeSection.h) rl.splice(ri, 1);
            return;
          }
          if (op.addSection) {
            var list = getPath(doc, op.addSection.p);
            if (list && !list.some(function (x) { return x && x.h === op.addSection.item.h; })) list.unshift(clone(op.addSection.item));
            return;
          }
          if (op.editDayItem) {
            var ed = op.editDayItem;
            (doc.days || []).forEach(function (x) {
              if (x.date === ed.date) (x.items || []).forEach(function (it) { if (it.text === ed.from) { it.text = ed.to; if (ed.dropTab) delete it.tab; } });
            });
            return;
          }
          if (op.addDayItem) {
            var a = op.addDayItem;
            var day = (doc.days || []).filter(function (x) { return x.date === a.date; })[0];
            if (!day || !day.items || day.items.some(function (it) { return it.text === a.item.text; })) return;
            var idx = day.items.length;
            if (a.after) day.items.forEach(function (it, i) { if (it.text === a.after) idx = i + 1; });
            day.items.splice(idx, 0, clone(a.item));
            return;
          }
          var cur = getPath(doc, op.p);
          var match = ("from" in op && cur === op.from) ||
            (op.fromK && cur && cur.v === op.fromK) ||
            (op.fromTitle && cur && cur.title === op.fromTitle) ||
            (op.fromH && cur && cur.h === op.fromH) ||
            (op.fromText && cur && cur.text === op.fromText);
          if (!match) return;
          setPath(doc, op.p, op.to == null ? undefined : clone(op.to));
          if (op.moveToSection && doc.stay2 && doc.stay2.sections) doc.stay2.sections.unshift(clone(op.moveToSection));
        } catch (e) { /* 구조가 바뀐 곳은 건너뜀 */ }
      });
      doc._patches.push(patch.id);
    });
    return doc;
  }
  DEFAULT._patches = PATCHES.map(function (x) { return x.id; });
  DOC._patches = DEFAULT._patches.slice();

  var BUILD = null, NEW_BUILD = false;
  function loadLatest(fresh) {
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 4000);
    return fetch("/api/data" + (fresh ? "?fresh=1" : ""), { cache: "no-store", credentials: "same-origin", signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) {
        var off = !!r.headers.get("x-tt-offline");
        setOffline(off);
        var bld = r.headers.get("x-tt-build");
        if (bld && !off) { if (BUILD && BUILD !== bld) NEW_BUILD = true; BUILD = BUILD || bld; }
        return r.ok ? r.json() : null;
      })
      .then(function (j) {
        if (j && j.doc) { DOC = migrate(j.doc); VERSION = j.version; }
        else if (j && j.storage && !j.doc) { VERSION = null; }
      })
      .catch(function () { setOffline(!navigator.onLine); /* 서버 없으면 data.js 그대로 */ })
      .then(function () { clearTimeout(timer); });
  }

  /* ---------- 홈 화면에 추가 (하단 버튼) ----------
     안드로이드: 브라우저가 "설치 가능" 신호를 주면 휴대폰 설치 창
     아이폰·아이패드: 순서 안내 · 카카오톡 등 앱 안 브라우저: 인터넷 앱으로 열기 안내 */
  var UA = navigator.userAgent || "";
  var ENV = {
    kakao: /KAKAOTALK/i.test(UA),
    inApp: /KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|FB_IAB|Line\/|DaumApps|BAND\/|everytimeApp|; wv\)/i.test(UA),
    ios: /iPhone|iPad|iPod/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1),
    android: /Android/i.test(UA),
    standalone: (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true
  };
  var installEvt = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); installEvt = e; });
  window.addEventListener("appinstalled", function () { toast("홈 화면에 추가됐어요"); });
  var a2hsBtn = document.getElementById("footA2hs");
  if (ENV.standalone) a2hsBtn.hidden = true;

  var IC_DOTS = '<svg width="28" height="28" viewBox="0 0 24 24" fill="#2f6fde"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>';
  var IC_SHARE = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2f6fde" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
  var IC_ADD = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#15171c" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
  var IC_VDOTS = '<svg width="28" height="28" viewBox="0 0 24 24" fill="#15171c"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
  function step(n, html, icon) {
    return '<div class="a2-step"><span class="a2-no">' + n + '</span><span class="a2-txt">' + html + '</span><span class="a2-ic">' + icon + "</span></div>";
  }
  var SWITCH = '<p class="a2-switch">다른 휴대폰 안내 보기: <button type="button" data-a2="ios">아이폰</button> · <button type="button" data-a2="android">안드로이드</button></p>';
  function a2Content(kind) {
    if (kind === "printpwa") {
      return "<h3>홈 화면 앱에서는 인쇄가 안 돼요</h3><p class=\"a2-sub\">Safari에서 열어 맨 아래 <b>🖨️ PDF·인쇄</b>를 눌러 주세요</p>" +
        '<a class="a2-big" href="x-safari-https://' + location.host + '/#home">Safari에서 열기</a>' +
        '<p class="a2-small">Safari에서는 비밀번호를 한 번 다시 넣어야 해요. 버튼이 안 되면 Safari를 열고 <b>' + esc(location.host) + "</b> 를 입력해 주세요.</p>";
    }
    if (kind === "printapp") {
      var url2 = "kakaotalk://web/openExternal?url=" + encodeURIComponent(location.origin + "/");
      return "<h3>" + (ENV.kakao ? "카카오톡" : "이 앱") + "에서는 PDF 저장이 안 돼요</h3><p class=\"a2-sub\">인터넷 앱으로 열어서 다시 눌러 주세요</p>" +
        (ENV.kakao ? '<a class="a2-big" href="' + url2 + '">인터넷 앱으로 열기</a>' : "") +
        '<p class="a2-small">' + (ENV.kakao ? "버튼이 안 되면: " : "") + "오른쪽 위 <b>⋮</b> (또는 아래 <b>⋯</b>) → <b>다른 브라우저로 열기</b>. 열린 뒤 맨 아래 <b>🖨️ PDF·인쇄</b>를 누르면 돼요.</p>";
    }
    if (kind === "inapp") {
      var url = "kakaotalk://web/openExternal?url=" + encodeURIComponent(location.origin + "/");
      return "<h3>" + (ENV.kakao ? "카카오톡" : "이 앱") + "에서는 추가할 수 없어요</h3><p class=\"a2-sub\">먼저 인터넷 앱으로 열어 주세요</p>" +
        (ENV.kakao ? '<a class="a2-big" href="' + url + '">인터넷 앱으로 열기</a><p class="a2-note">아이폰은 Safari, 안드로이드는 평소 쓰는 인터넷 앱(Chrome·삼성 인터넷)으로 열려요</p>' : "") +
        '<p class="a2-small">' + (ENV.kakao ? "버튼이 안 되면: " : "") + "오른쪽 위 <b>⋮</b> (또는 아래 <b>⋯</b>) → <b>다른 브라우저로 열기</b>를 눌러 주세요. 열린 뒤 맨 아래 <b>📲 홈 화면에 추가</b>를 다시 누르면 돼요.</p>";
    }
    if (kind === "android") {
      return "<h3>홈 화면에 추가하는 방법</h3><p class=\"a2-sub\">안드로이드 (Chrome · 삼성 인터넷)</p>" +
        step(1, "오른쪽 위(삼성 인터넷은 아래) <b>⋮ 또는 ≡ 메뉴</b>를 눌러요", IC_VDOTS) +
        step(2, "<b>홈 화면에 추가</b> 또는 <b>앱 설치</b>를 눌러요", IC_ADD) +
        step(3, "<b>추가(설치)</b>를 누르면 끝!<br>홈 화면에 오로라 아이콘이 생겨요", IC_ADD) + SWITCH;
    }
    return "<h3>홈 화면에 추가하는 방법</h3><p class=\"a2-sub\">아이폰 · 아이패드 (Safari)</p>" +
      step(1, "화면 아래쪽(또는 위쪽)의 <b>⋯ 버튼</b>이나 <b>공유 버튼</b>을 눌러요", IC_DOTS) +
      step(2, "<b>공유</b>를 누르고, 목록을 내려 <b>홈 화면에 추가</b>를 눌러요", IC_SHARE) +
      step(3, "오른쪽 위 <b>추가</b>를 누르면 끝!<br>홈 화면에 오로라 아이콘이 생겨요", IC_ADD) + SWITCH;
  }
  function openA2Sheet(kind) {
    var old = document.querySelector(".a2-wrap"); if (old) old.remove();
    var wrap = document.createElement("div");
    wrap.className = "a2-wrap";
    wrap.innerHTML = '<div class="a2-bg"></div><div class="a2-sheet" role="dialog" aria-modal="true"><div class="a2-grab"></div>' +
      a2Content(kind) + '<button type="button" class="a2-close">' + (kind === "inapp" || kind === "printapp" || kind === "printpwa" ? "닫기" : "알겠어요") + "</button></div>";
    document.body.appendChild(wrap);
    wrap.addEventListener("click", function (e) {
      if (e.target.classList.contains("a2-bg") || e.target.classList.contains("a2-close")) return wrap.remove();
      var sw = e.target.closest("[data-a2]");
      if (sw) openA2Sheet(sw.getAttribute("data-a2"));
    });
  }
  a2hsBtn.addEventListener("click", function () {
    if (ENV.inApp) return openA2Sheet("inapp");
    if (installEvt) {
      var evt = installEvt; installEvt = null;
      evt.prompt();
      if (evt.userChoice) evt.userChoice.then(function (c) { if (c.outcome !== "accepted") installEvt = null; });
      return;
    }
    openA2Sheet(ENV.ios ? "ios" : "android");
  });

  /* ---------- PDF·인쇄 (하단 버튼) ----------
     모든 탭(지도 탭 제외)을 한 문서로 이어 붙여 인쇄 창을 연다.
     아이폰: 인쇄 창 → 공유 → 파일에 저장 / 안드로이드·PC: 프린터에서 "PDF로 저장"
     브라우저 메뉴로 직접 인쇄해도(beforeprint) 같은 문서가 나온다 */
  var printDoc = document.getElementById("printDoc");
  function buildPrint() {
    var now = new Date();
    var stamp = now.getFullYear() + ". " + (now.getMonth() + 1) + ". " + now.getDate() + " 기준";
    var period = (document.getElementById("heroMeta") || {}).textContent || "";
    var html = '<header class="p-cover"><h1>Tromsø, Norway <span>69° N</span></h1><p>' + esc(period) +
      ' · ' + esc(stamp) + " · 최신 내용은 사이트에서 확인</p></header>";
    var wasEditing = editing; editing = false; // 편집 칸 표시 없이
    FLAT.forEach(function (t) {
      if (t.id === "map") return;
      var body = "";
      try { body = VIEWS[t.id](); } catch (e) { body = "<p>(이 부분은 불러오지 못했어요)</p>"; }
      html += '<section class="p-sec"><p class="p-tab">' + esc(t.label) + '</p><div class="view view-' + t.id + '">' + body + "</div></section>";
    });
    editing = wasEditing;
    printDoc.innerHTML = html;
    printDoc.querySelectorAll("details").forEach(function (d) { d.open = true; });
    printDoc.querySelectorAll("iframe, .leaflet-container, .back, .ed-add, .ed-del").forEach(function (el) { el.remove(); });
    printDoc.querySelectorAll("[id]").forEach(function (el) { el.removeAttribute("id"); });
    // 인쇄본에는 사진을 넣지 않는다 (쪽수 절약 + 사진을 기다리지 않고 바로 인쇄 창)
    printDoc.querySelectorAll(".pick-imgs, img").forEach(function (el) { el.remove(); });
  }
  window.addEventListener("beforeprint", buildPrint);
  document.getElementById("footPrint").addEventListener("click", function () {
    if (editing) return toast("편집을 저장하거나 취소한 뒤에 눌러 주세요");
    if (ENV.inApp || typeof window.print !== "function") return openA2Sheet("printapp");
    if (ENV.ios && ENV.standalone) return openA2Sheet("printpwa"); // 아이폰 홈 화면 앱은 인쇄 기능이 막혀 있다
    // Safari 는 누른 그 순간에 바로 부른 인쇄만 허용한다 → 기다리지 않고 곧바로
    buildPrint();
    window.print();
  });

  /* ---------- 진단 창: 맨 아래 "Tromsø 2026" 을 5번 연속 누르면 ---------- */
  var APP_VERSION = "2026-12-25.r1";
  var brandTaps = [];
  document.getElementById("footBrand").addEventListener("click", function () {
    var now = Date.now();
    brandTaps = brandTaps.filter(function (t) { return now - t < 3000; });
    brandTaps.push(now);
    if (brandTaps.length >= 5) { brandTaps = []; showDiag(); }
  });
  function showDiag() {
    var hi = getComputedStyle(document.querySelector(".hero-inner"));
    var info = {
      "버전": APP_VERSION,
      "상단 시안": HV ? HV.toUpperCase() : "현재",
      "상단 효과": "스크립트" + (LITE ? " (흐림 없음)" : " (흐린 사본 겹치기)"),
      "현재 제목 상태": "선명 " + hi.opacity + " / 흐림 사본 " + (H.ghost ? getComputedStyle(H.ghost).opacity : "-"),
      "화면 폭×높이": innerWidth + "×" + innerHeight + " (dpr " + (window.devicePixelRatio || 1) + ")",
      "폭 700 이하": matchMedia("(max-width: 700px)").matches,
      "홈 화면 앱": ENV.standalone,
      "움직임 줄이기 설정": matchMedia("(prefers-reduced-motion: reduce)").matches,
      "앱 안 브라우저 판정": ENV.inApp,
      "아이폰/아이패드 판정": ENV.ios,
      "접히는 거리": collapseY + "px",
      "오프라인 도우미": navigator.serviceWorker && navigator.serviceWorker.controller ? "작동 중" : "없음",
      "브라우저 정보": UA
    };
    var text = Object.keys(info).map(function (k) { return k + ": " + info[k]; }).join("\n");
    dialog("진단 정보", '<pre class="diag">' + esc(text) + "</pre><p class=\"note\">이 화면을 캡처해서 보내 주세요</p>",
      [{ label: "복사", value: "copy" }, { label: "닫기", value: null, primary: true }]).then(function (v) {
      if (v === "copy" && navigator.clipboard) navigator.clipboard.writeText(text).then(function () { toast("복사했어요"); }, function () {});
    });
  }

  /* ---------- 오프라인 지원 ---------- */
  function setOffline(on) {
    var el = document.getElementById("offlineBar");
    if (el) el.hidden = !on;
  }
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("/sw.js").catch(function () {}); });
  }

  /* ---------- 오프라인 준비 (비행기 · 통신 안 될 때) ----------
     인터넷이 될 때 화면 · 내용 · 사진을 모두 이 기기에 저장하고 하단에 시각을 보여준다 */
  function offlineUrls() {
    var urls = ["/", "/assets/style.css", "/assets/app.js", "/assets/data.js", "/api/data", "/apple-touch-icon.png", "/manifest.webmanifest"];
    (function walk(v) {
      if (typeof v === "string") { if (/^\/assets\/[^"' ]+\.(jpe?g|png|webp|gif|svg)$/i.test(v) && urls.indexOf(v) < 0) urls.push(v); }
      else if (v && typeof v === "object") Object.keys(v).forEach(function (k) { walk(v[k]); });
    })(D());
    return urls;
  }
  function paintOffline(state) {
    var el = document.getElementById("footOffline");
    if (!el) return;
    var s = store("tt-offline");
    if (state === "busy") { el.textContent = "✈️ 오프라인용 저장 중…"; el.hidden = false; return; }
    if (!s) { el.hidden = true; return; }
    var d = new Date(s.at);
    el.textContent = "✈️ 오프라인 준비 " + (s.ok >= s.total ? "완료" : "일부만 (" + s.ok + "/" + s.total + ")") + " · " +
      (d.getMonth() + 1) + "/" + d.getDate() + " " + pad2(d.getHours()) + ":" + pad2(d.getMinutes()) + " 저장";
    el.hidden = false;
  }
  var prepBusy = false;
  function prepOffline(force) {
    var sw = navigator.serviceWorker;
    if (!sw || !window.MessageChannel || !navigator.onLine || prepBusy || editing) return;
    var s = store("tt-offline");
    var sig = (BUILD || "") + "|" + (VERSION || "");
    if (!force && s && s.sig === sig && s.ok >= s.total && Date.now() - s.at < 6 * 3600e3) return;
    sw.ready.then(function (reg) {
      var target = sw.controller || reg.active;
      if (!target) return;
      prepBusy = true;
      paintOffline("busy");
      var ch = new MessageChannel(), urls = offlineUrls();
      var timer = setTimeout(function () { prepBusy = false; paintOffline(); }, 60000);
      ch.port1.onmessage = function (e) {
        clearTimeout(timer);
        prepBusy = false;
        var r = e.data || {};
        if (r.ok > 0) store("tt-offline", { at: Date.now(), ok: r.ok, total: r.total, sig: sig });
        paintOffline();
      };
      target.postMessage({ type: "prep", urls: urls }, [ch.port2]);
    });
  }
  paintOffline();
  window.addEventListener("load", function () { setTimeout(prepOffline, 2500); });
  window.addEventListener("online", function () { if (!editing) loadLatest().then(function () { render(false); prepOffline(); }); });
  window.addEventListener("offline", function () { setOffline(true); });
  // 로그아웃하면 이 기기에 저장해 둔 여행 내용도 지운다
  document.getElementById("logout").addEventListener("click", function (e) {
    if (!window.caches) return;
    e.preventDefault();
    var href = this.getAttribute("href");
    caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); })
      .catch(function () {}).then(function () { location.href = href; });
  });

  // 저장된 최신 내용을 받아서 그린다 (서버가 느리면 최대 4초 뒤 data.js 로)
  app.innerHTML = '<p class="loading">불러오는 중…</p>';
  loadLatest().then(function () { render(false); });
  loadWx();

  /* ---------- 다시 열 때 최신으로 ----------
     아이폰 홈 화면 앱은 껐다 켜도 멈춰 있던 화면을 그대로 보여 준다.
     화면에 다시 나타날 때마다 최신 내용을 받고, 새 배포가 있으면 한 번 새로고침한다. 편집 중엔 하지 않음 */
  var lastSync = Date.now();
  function resync() {
    if (editing || document.visibilityState === "hidden") return;
    if (Date.now() - lastSync < 10000) return;
    lastSync = Date.now();
    loadWx();
    var before = VERSION;
    loadLatest().then(function () {
      if (editing) return;
      if (NEW_BUILD) { location.reload(); return; }
      if (VERSION !== before) render(false);
    });
  }
  document.addEventListener("visibilitychange", resync);
  window.addEventListener("pageshow", function (e) { if (e.persisted) resync(); });
  window.addEventListener("focus", resync);
})();
